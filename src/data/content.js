import * as fr from './content.fr.js'
import * as en from './content.en.js'

const dictionaries = { fr, en }

export function getContent(lang, isDataAnalyst = false) {
  const base = dictionaries[lang] ?? dictionaries.fr
  if (!isDataAnalyst) return base
  const english = lang === 'en'
  const cv = base.cvOptions.find((option) => option.key === 'finance')
  const sbc = base.webProjects.find((project) => project.title.startsWith('SBC Call Data Integration'))
  const ordered = [...base.dataProjects].sort((a, b) => {
    const rank = (p) => p.title === 'DataLendo-RH' ? 0 : p.stack.includes('Power BI') ? 1 : 2
    return rank(a) - rank(b)
  })
  return {
    ...base,
    profile: {
      ...base.profile,
      primaryTitle: 'Data Analyst | SQL, Excel & Power BI',
      titles: english
        ? ['Data Analysis', 'Data Reconciliation', 'Dashboard Development']
        : ['Analyse de données', 'Réconciliation de données', 'Tableaux de bord'],
      tagline: english
        ? 'I analyze telecom and financial data, reconcile records across three mobile operators, and build dashboards that help teams investigate discrepancies and monitor performance.'
        : 'J’analyse les données télécoms et financières, rapproche les données de trois opérateurs mobiles et construis des tableaux de bord pour examiner les écarts et suivre la performance.',
      cvUrl: cv.url,
      summary: english
        ? 'Data Analyst with 14 years of experience in telecommunications and digital financial services. My work combines SQL reporting, cross-operator data reconciliation and Power BI dashboards for operational and executive decisions. At Millicom Tigo, I developed revenue reporting and anomaly detection systems. At NP Holding, I work with Lumitel, Econet and Onatel data, including Oracle voice CDR tables with over 1.3 billion rows. Selected projects below also demonstrate SQL analysis, Python, R and humanitarian reporting.'
        : 'Data Analyst avec 14 ans d’expérience dans les télécommunications et les services financiers digitaux. Je combine reporting SQL, réconciliation multi-opérateurs et tableaux de bord Power BI pour éclairer les décisions opérationnelles et de direction. Chez Millicom Tigo, j’ai développé le reporting des revenus et la détection d’anomalies. Chez NP Holding, je travaille sur les données de Lumitel, Econet et Onatel, dont des tables Oracle de plus de 1,3 milliard de CDR voix. Les projets ci-dessous illustrent aussi l’analyse SQL, Python, R et le reporting humanitaire.',
    },
    cvOptions: [cv, ...base.cvOptions.filter((option) => option !== cv)],
    skills: [...base.skills].sort((a, b) => Number(b.items.includes('Power BI')) - Number(a.items.includes('Power BI'))),
    dataProjects: [
      ...(sbc ? [{ ...sbc, stack: 'Oracle / SQL / React', url: null }] : []),
      ...ordered,
    ],
    webProjects: base.webProjects.filter((project) => project !== sbc),
  }
}
