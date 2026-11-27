import { ExternalLink, Github } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function Projects() {
  const { t, content, lang, isDataAnalyst } = useLanguage()
  const { dataProjects, webProjects } = content

  const dataBlock = (
    <>
      <Reveal>
        <p className="section-eyebrow">{t('projects.eyebrow')}</p>
        <h2 className="section-title">{isDataAnalyst ? (lang === 'en' ? 'Selected Analytics Projects' : 'Sélection de projets analytiques') : t('projects.dataTitle')}</h2>
        <p className="section-subtitle">{isDataAnalyst ? (lang === 'en' ? 'Professional delivery and training projects — SQL analysis, data reconciliation and dashboards.' : 'Réalisations professionnelles et projets de formation — analyse SQL, réconciliation et tableaux de bord.') : t('projects.dataSubtitle')}</p>
      </Reveal>

      <div className="grid grid-3">
        {dataProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 70}>
            <article className="card project-card">
              <div className="project-card-top">
                <span className="tag tag-accent">{p.stack}</span>
                {p.url && <ExternalLink size={16} />}
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.url ? (
                <a className="project-cta" href={p.url} target="_blank" rel="noreferrer">{p.cta}<span className="sr-only"> — {p.title}</span></a>
              ) : (
                <span className="project-cta">{lang === 'en' ? 'Professional project · Internal platform' : 'Projet professionnel · Plateforme interne'}</span>
              )}
            </article>
          </Reveal>
        ))}
      </div>

    </>
  )

  const webBlock = (
    <>
      <Reveal delay={100} className="projects-web-heading">
        <h2 className="section-title">{t('projects.webTitle')}</h2>
        <p className="section-subtitle">{t('projects.webSubtitle')}</p>
      </Reveal>

      <div className="web-projects">
        {webProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 60}>
            <div className="card web-project-card">
              <div className="web-project-header">
                <div>
                  <h3>{p.title}</h3>
                  <p className="web-project-role">
                    {p.role} · <span>{p.period}</span>
                  </p>
                </div>
                {p.url && p.url.includes('github.com') ? (
                  <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-small btn-ghost">
                    {t('projects.code')} <Github size={14} />
                  </a>
                ) : (
                  p.url && (
                    <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-small btn-ghost">
                      {t('projects.visit')} <ExternalLink size={14} />
                    </a>
                  )
                )}
              </div>
              <p className="web-project-desc">{p.description}</p>
              <ul className="tag-list">
                {p.tags.map((tag) => (
                  <li key={tag} className="tag tag-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  )

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        {content.webFirst ? <>{webBlock}{dataBlock}</> : <>{dataBlock}{webBlock}</>}
      </div>
    </section>
  )
}
