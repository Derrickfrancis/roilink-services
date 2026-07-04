// Small, shared building blocks used across the marketing sections.
import logo from '../../assets/logo.png'

export function Eyebrow({ children }) {
  return <span className="eyebrow">{children}</span>
}

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-paper-text dark:text-ink-text sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-paper-muted dark:text-ink-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}

export function Button({ children, variant = 'primary', className = '', as = 'button', ...props }) {
  const Tag = as
  const base = variant === 'primary' ? 'btn-primary' : 'btn-secondary'
  const typeProp = Tag === 'button' && !props.type ? { type: 'button' } : {}

  return (
    <Tag className={`${base} ${className}`} {...typeProp} {...props}>
      {children}
    </Tag>
  )
}

/**
 * Photograph with a consistent lead-green duotone treatment layered on top,
 * so every image on the site reads as part of the same brand regardless of
 * its original subject or color balance.
 */
export function DuotoneImage({ src, alt = '', className = '', imgClassName = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-lead-900/75 via-lead-800/20 to-transparent mix-blend-multiply dark:from-ink dark:via-ink/40" />
      <div className="absolute inset-0 bg-lead-700/15 dark:bg-ink/50" />
    </div>
  )
}

export function LogoMark({ className = '' }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-md dark:bg-paper dark:px-2 dark:py-1">
      <img src={logo} alt="RoiLink Services Limited" className={`object-contain ${className}`} />
    </span>
  )
}
