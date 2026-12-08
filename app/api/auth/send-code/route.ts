import { NextResponse } from 'next/server'
import {
  createResetToken,
  isDisposableEmail,
  isValidEmail,
  normalizeEmail,
  rateLimit,
  resetEmailHtml,
  resetLinkFor,
  sendAuthEmail,
  signupCodeFor,
  signupEmailHtml,
  type AuthEmailPurpose,
} from '@/lib/auth-email'
import { blobConfigured, loadGuildStore, type StoredAccount } from '@/lib/turx-store'

function clientKey(request: Request, key: string) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return `${forwarded || 'local'}:${key}`
}

function maskEmail(email: string): string {
  const [local, domain] = email.split('@')
  if (!local || !domain) return email
  if (local.length <= 2) return `${local[0] || '*'}***@${domain}`
  return `${local.slice(0, 2)}***${local.slice(-1)}@${domain}`
}

function findAccountForReset(users: StoredAccount[], rawInput: string): StoredAccount | null {
  const key = rawInput.trim().toLowerCase()
  if (!key) return null

  // 1. Exact email match
  const byEmail = users.find((u) => u.email.trim().toLowerCase() === key)
  if (byEmail) return byEmail

  // 2. Exact username or nickname match
  const byUser = users.find((u) => {
    if (u.username.trim().toLowerCase() === key) return true
    const nick = typeof u.profile?.nickname === 'string' ? u.profile.nickname.trim().toLowerCase() : ''
    return Boolean(nick && nick === key)
  })
  if (byUser) return byUser

  // 3. Character firstName or "firstName lastName" match
  const byChar = users.find((u) => {
    const chars = Array.isArray(u.characters)
      ? (u.characters as Array<{ firstName?: string; lastName?: string }>)
      : []
    return chars.some((c) => {
      const fn = (c.firstName || '').trim().toLowerCase()
      const ln = (c.lastName || '').trim().toLowerCase()
      const full = `${fn} ${ln}`.trim()
      return (fn && fn === key) || (full && full === key)
    })
  })
  return byChar || null
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string
      identifier?: string
      purpose?: AuthEmailPurpose
    }
    const rawInput = (body.identifier || body.email || '').trim()
    const purpose = body.purpose

    if (purpose !== 'signup' && purpose !== 'reset') {
      return NextResponse.json({ error: 'Geçersiz istek.' }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY || !process.env.AUTH_SECRET) {
      return NextResponse.json(
        { error: 'E-posta gönderimi henüz yapılandırılmadı. RESEND_API_KEY ve AUTH_SECRET gerekli.' },
        { status: 503 },
      )
    }

    if (purpose === 'signup') {
      const email = normalizeEmail(rawInput)
      if (!isValidEmail(email)) {
        return NextResponse.json({ error: 'Geçerli bir e-posta adresi gir.' }, { status: 400 })
      }
      if (isDisposableEmail(email)) {
        return NextResponse.json({ error: 'Geçici / uydurma e-posta adresleri kabul edilmez.' }, { status: 400 })
      }
      if (!rateLimit(clientKey(request, `signup:${email}`))) {
        return NextResponse.json({ error: 'Çok fazla deneme. Birkaç dakika sonra tekrar dene.' }, { status: 429 })
      }
      const code = signupCodeFor(email)
      await sendAuthEmail({
        to: email,
        subject: 'TURX kayıt onay kodu',
        html: signupEmailHtml(code),
      })
      return NextResponse.json({ ok: true })
    }

    // purpose === 'reset': support email, username, or character name lookup against registered accounts
    if (!rawInput) {
      return NextResponse.json({ error: 'E-posta adresi, kullanıcı adı veya karakter adını gir.' }, { status: 400 })
    }

    let targetEmail = normalizeEmail(rawInput)
    if (blobConfigured()) {
      const store = await loadGuildStore(true)
      const matched = findAccountForReset(store.users, rawInput)
      if (!matched) {
        return NextResponse.json(
          {
            error:
              'Bu e-posta, kullanıcı adı veya karakter adıyla kayıtlı bir TURX hesabı bulunamadı. Kayıt olduğun e-postayı kontrol et veya "Google (Gmail) ile Devam Et" seçeneğini dene.',
          },
          { status: 404 },
        )
      }
      targetEmail = normalizeEmail(matched.email)
    }

    if (!isValidEmail(targetEmail)) {
      return NextResponse.json(
        { error: 'Hesapta geçerli bir e-posta adresi kayıtlı değil. Lütfen Guild Master ile iletişime geç.' },
        { status: 400 },
      )
    }
    if (isDisposableEmail(targetEmail)) {
      return NextResponse.json({ error: 'Geçici / uydurma e-posta adresleri kabul edilmez.' }, { status: 400 })
    }
    if (!rateLimit(clientKey(request, `reset:${targetEmail}`))) {
      return NextResponse.json({ error: 'Çok fazla deneme. Birkaç dakika sonra tekrar dene.' }, { status: 429 })
    }

    const token = createResetToken(targetEmail)
    const link = resetLinkFor(request, token)
    await sendAuthEmail({
      to: targetEmail,
      subject: 'TURX şifre sıfırlama',
      html: resetEmailHtml(link),
    })
    return NextResponse.json({ ok: true, maskedEmail: maskEmail(targetEmail) })
  } catch (err) {
    console.error('auth send-code', err)
    const message = err instanceof Error ? err.message : 'E-posta gönderilemedi.'
    if (message.includes('missing')) {
      return NextResponse.json({ error: 'E-posta gönderimi yapılandırılmadı.' }, { status: 503 })
    }
    return NextResponse.json({ error: 'E-posta gönderilemedi. Adresi kontrol edip tekrar dene.' }, { status: 500 })
  }
}
