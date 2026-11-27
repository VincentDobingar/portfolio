import { useState } from 'react'
import { ArrowRight, Download, MapPin, Github, Linkedin } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Hero() {
  const { t, content, lang, isDataAnalyst, view } = useLanguage()
  const { profile, cvOptions } = content
  const [imgError, setImgError] = useState(false)
  const nameParts = profile.name.split(' ')
  const initials = `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`

  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-text">
          <nav className="profile-switch" aria-label={lang === 'en' ? 'Portfolio focus' : 'Profil du portfolio'}>
            <a href={`?view=revenue-assurance&lang=${lang}`} aria-current={!view ? 'page' : undefined}>Revenue Assurance</a>
            <a href="?view=data-analyst&lang=en" aria-current={isDataAnalyst ? 'page' : undefined}>Data Analyst · EN</a>
            <a href={`?view=it-project-manager&lang=${lang}`} aria-current={view === 'it-project-manager' ? 'page' : undefined}>Lead IT Project · MFS</a>
            <a href={`?view=software-lead&lang=${lang}`} aria-current={view === 'software-lead' ? 'page' : undefined}>Lead Software · API</a>
          </nav>
          <p className="eyebrow">{t('hero.eyebrow')}</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.primaryTitle}</p>
          <p className="hero-titles">{profile.titles.join(' · ')}</p>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-meta">
            <span>
              <MapPin size={16} /> {profile.location}
            </span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              {isDataAnalyst ? (lang === 'en' ? 'View analytics projects' : 'Voir les projets analytiques') : t('hero.ctaProjects')} <ArrowRight size={16} />
            </a>
            {isDataAnalyst || content.focusCta ? (
              <a href={profile.cvUrl} download className="btn btn-ghost">
                <Download size={16} /> {content.focusCta ?? (lang === 'en' ? 'Download Data Analyst CV' : 'Télécharger le CV Data Analyst')}
              </a>
            ) : (
              <a href="#contact" className="btn btn-ghost">{t('hero.ctaContact')}</a>
            )}
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
              {t('hero.github')}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
              {t('hero.linkedin')}
            </a>
            {cvOptions?.map((cv) => (
              <a key={cv.key} href={cv.url} download title={cv.description}>
                <Download size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                {cv.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-photo-wrap">
          {imgError ? (
            <div className="hero-photo-placeholder">{initials}</div>
          ) : (
            <img
              src={profile.photoUrl}
              alt={profile.name}
              onError={() => setImgError(true)}
            />
          )}
        </div>
      </div>
    </section>
  )
}
