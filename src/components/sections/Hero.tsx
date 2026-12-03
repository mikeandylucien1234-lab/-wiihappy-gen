import { Link } from '@tanstack/react-router'
import { useLocale } from '@/i18n/LocaleContext'

function VideoHero() {
  const { t } = useLocale()

  return (
    <div className="relative h-screen min-h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        src="/videos/hero-background.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#061A4A]/60 via-transparent to-[#061A4A]/55" />

      <Link
        to="/"
        hash="hero-intro"
        aria-label={t.hero.scrollCta}
        className="absolute bottom-7 left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 animate-bounce items-center justify-center rounded-full text-white"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </Link>
    </div>
  )
}

function HeroIntro() {
  const { t } = useLocale()

  return (
    <div id="hero-intro" className="mx-auto max-w-[720px] px-6 pb-2 pt-12 text-center">
      <div className="mb-[14px] text-eyebrow text-primary">{t.hero.eyebrow}</div>
      <h1 className="mb-[18px] text-hero text-ink">
        {t.hero.titleLine1}
        <br />
        {t.hero.titleLine2}
        <br />
        {t.hero.titleLine3}
        <br />
        <span className="bg-gradient-primary bg-clip-text text-transparent">{t.hero.titleHighlight}</span>
      </h1>
      <p className="text-body-lg text-slate">{t.hero.paragraph}</p>
    </div>
  )
}

export function Hero() {
  return (
    <section id="hero">
      <VideoHero />
      <HeroIntro />
    </section>
  )
}
