import { useState } from 'react'
import { Phone, Mail, Copy, Check, Landmark } from 'lucide-react'

// To format 11 digits for display
const formatPhone = (n) => `${n.slice(0, 4)} ${n.slice(4, 7)} ${n.slice(7)}`

// Local number to dialable format
const toDialable = (n) => `+234${n.slice(1)}`

// Tappable row for call or email
function ContactLink({ href, icon: Icon, label, children }) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-amber-50"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-amber-400">
        <Icon size={16} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-widest text-slate-500">
          {label}
        </span>
        <span className="block break-all font-medium text-slate-900">{children}</span>
      </span>
    </a>
  )
}

// Copies text, shows brief confirmation
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy account number"
      className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        copied
          ? 'bg-green-600 text-white'
          : 'bg-slate-900 text-white hover:bg-amber-500 hover:text-slate-900'
      }`}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

export default function ContactDetails({ exec }) {
  const { phones, email, account } = exec

  return (
    <section className="mt-6 border-t border-slate-200 pt-5">
      <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">
        Contact Details
      </h3>

      <div className="mt-3 space-y-1">
        {phones.map((phone) => (
          <ContactLink
            key={phone}
            href={`tel:${toDialable(phone)}`}
            icon={Phone}
            label="Phone"
          >
            {formatPhone(phone)}
          </ContactLink>
        ))}
        <ContactLink href={`mailto:${email}`} icon={Mail} label="Email">
          {email}
        </ContactLink>
      </div>

      {account && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-700">
            <Landmark size={16} />
            Account Details
          </div>

          <p className="mt-3 text-xs text-slate-500">Bank / Mobile Money</p>
          <p className="font-semibold text-slate-900">{account.bank}</p>

          <p className="mt-3 text-xs text-slate-500">Account Number</p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-2xl font-bold tracking-wider text-slate-900">
              {account.number}
            </span>
            <CopyButton text={account.number} />
          </div>
        </div>
      )}
    </section>
  )
}