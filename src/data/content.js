import * as fr from './content.fr.js'
import * as en from './content.en.js'

const dictionaries = { fr, en }

export function getContent(lang, view = null) {
  const base = dictionaries[lang] ?? dictionaries.fr
  if (view === 'it-project-manager' || view === 'software-lead') return getFocusContent(base, lang, view)
  if (view !== 'data-analyst') return base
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

// Dedicated views for Mobile Money IT leadership roles (IT project management / software lead).
const focusViews = {
  'it-project-manager': {
    cvKey: 'it-project',
    primaryTitle: {
      fr: 'Lead IT Project Manager — Mobile Money / Services Financiers Digitaux',
      en: 'Lead IT Project Manager — Mobile Money / Digital Financial Services',
    },
    titles: {
      fr: ['Pilotage de projets SI certifié PMP', 'Architecture de solutions & intégration de services', "Appels d'offres (RFP) & management d'équipe"],
      en: ['PMP-certified IT project management', 'Solution architecture & service integration', 'Requests for proposal (RFP) & team leadership'],
    },
    tagline: {
      fr: "14 ans dans les télécoms et le Mobile Money. Je pilote de bout en bout les projets techniques qui soutiennent les services financiers digitaux : appels d'offres et choix des fournisseurs, architecture, intégration dans le SI, sécurité, recette et reporting à la direction.",
      en: '14 years in telecoms and Mobile Money. I lead the technical projects behind digital financial services end to end: requests for proposal and vendor selection, architecture, integration into the information system, security, acceptance testing and executive reporting.',
    },
    summary: {
      fr: "Chef de projet IT certifié PMP et titulaire d'un Master MIAGE, avec 14 ans d'expérience dans les télécommunications et le Mobile Money (Millicom Tigo, Lumitel, Econet, Onatel). Chez NP Holding (Burundi), je manage une équipe pluridisciplinaire de 6 personnes (IN, VAS, Revenue Assurance, développeurs) et je pilote des plateformes critiques couvrant trois opérateurs : ITS-RAFM (Revenue Assurance & Fraud Management), système KYC multi-opérateurs et intégration des CDR voix sur plus de 1,3 milliard de lignes Oracle. J'appuie l'administrateur dans la sélection des fournisseurs de solutions et je rédige des appels d'offres (RFP) pour DBS Africa, dont je dirige l'équipe de consultants. Ma double compétence gestion de projet SI / ingénierie logicielle me permet de garantir la cohérence du SI, l'intégration des exigences de sécurité et la qualité jusqu'à la recette utilisateur (UAT).",
      en: "PMP-certified IT project manager with a Master's degree in Computer Science Applied to Business Management (MIAGE) and 14 years of experience in telecommunications and Mobile Money (Millicom Tigo, Lumitel, Econet, Onatel). At NP Holding (Burundi), I manage a cross-functional team of 6 (IN, VAS, Revenue Assurance, developers) and lead business-critical platforms covering three operators: ITS-RAFM (Revenue Assurance & Fraud Management), a multi-operator KYC system and the integration of voice CDRs across more than 1.3 billion Oracle rows. I support the company administrator in selecting solution vendors and write requests for proposal (RFP) for DBS Africa, where I lead the consulting team. My dual IT project management / software engineering profile lets me guarantee information system consistency, built-in security and quality through user acceptance testing (UAT).",
    },
    skillOrder: ['PMP', 'Wallet', 'React', 'PostgreSQL', 'Power BI', 'Réconciliation de données', 'Data reconciliation'],
    projectOrder: ['ITS-RAFM', 'KYC Management System', 'SBC Call Data Integration', 'Eden Datawize', 'EduManage Africa', 'DBS Africa'],
    cta: { fr: 'Télécharger le CV Lead IT Project', en: 'Download Lead IT Project resume' },
  },
  'software-lead': {
    cvKey: 'software-lead',
    primaryTitle: {
      fr: 'Lead Software Engineer — Mobile Money, API & Canaux Digitaux',
      en: 'Lead Software Engineer — Mobile Money, APIs & Digital Channels',
    },
    titles: {
      fr: ["Conception d'API & plateformes core", 'Développement full-stack & mobile', 'Agile Scrum, intégration continue & leadership technique'],
      en: ['API & core platform design', 'Full-stack & mobile development', 'Agile Scrum, continuous integration & technical leadership'],
    },
    tagline: {
      fr: "Je conçois, développe et intègre les plateformes logicielles des services financiers digitaux : API, paiements Mobile Money, canaux web et mobiles — et j'encadre les équipes qui les livrent.",
      en: 'I design, build and integrate the software platforms behind digital financial services: APIs, Mobile Money payments, web and mobile channels — and I lead the teams that deliver them.',
    },
    summary: {
      fr: "Lead développeur full-stack et chef de projet certifié PMP, titulaire d'un Master MIAGE, avec 14 ans d'expérience dans les télécoms et le Mobile Money. Chez NP Holding (Burundi), j'encadre une équipe de 6 personnes (développeurs, IN, VAS, Revenue Assurance) et je conçois des plateformes utilisées par Lumitel, Econet et Onatel : ITS-RAFM (React, Node.js, SQL Server, Oracle), système KYC multi-opérateurs et API d'intégration des CDR voix sur plus de 1,3 milliard de lignes, avec un affichage ramené à moins d'une seconde. J'ai aussi construit un moteur de paiement multi-prestataires (MTN MoMo, GIMACPAY, Paypack, PayPal), une plateforme SaaS multi-tenant avec paiement Mobile Money et trois applications Android natives. Je travaille en Agile Scrum, avec intégration et tests continus sur tous les projets que je développe ou encadre, et sécurité intégrée dès la conception.",
      en: "Full-stack lead developer and PMP-certified project manager with a Master's degree in Computer Science Applied to Business Management (MIAGE) and 14 years of experience in telecoms and Mobile Money. At NP Holding (Burundi), I lead a team of 6 (developers, IN, VAS, Revenue Assurance) and design platforms used by Lumitel, Econet and Onatel: ITS-RAFM (React, Node.js, SQL Server, Oracle), a multi-operator KYC system and a voice CDR integration API over more than 1.3 billion rows, with display time cut to under one second. I have also built a multi-provider payment engine (MTN MoMo, GIMACPAY, Paypack, PayPal), a multi-tenant SaaS platform with Mobile Money payment and three native Android apps. I work in Agile Scrum, with continuous integration and continuous testing on every project I build or supervise, and security by design.",
    },
    skillOrder: ['React', 'PostgreSQL', 'Wallet', 'PMP', 'Power BI', 'Réconciliation de données', 'Data reconciliation'],
    projectOrder: ['ITS-RAFM', 'SBC Call Data Integration', 'KYC Management System', 'Eden Datawize', 'EduManage Africa', 'CityMove'],
    cta: { fr: 'Télécharger le CV Lead Software', en: 'Download Lead Software resume' },
  },
}

function getFocusContent(base, lang, view) {
  const cfg = focusViews[view]
  const l = lang === 'en' ? 'en' : 'fr'
  const cv = base.cvOptions.find((option) => option.key === cfg.cvKey)
  const skillRank = (group) => {
    const i = cfg.skillOrder.findIndex((item) => group.items.includes(item))
    return i === -1 ? cfg.skillOrder.length : i
  }
  const projectRank = (project) => {
    const i = cfg.projectOrder.findIndex((prefix) => project.title.startsWith(prefix))
    return i === -1 ? cfg.projectOrder.length : i
  }
  return {
    ...base,
    webFirst: true,
    focusCta: cfg.cta[l],
    profile: {
      ...base.profile,
      primaryTitle: cfg.primaryTitle[l],
      titles: cfg.titles[l],
      tagline: cfg.tagline[l],
      summary: cfg.summary[l],
      cvUrl: cv.url,
    },
    cvOptions: [cv, ...base.cvOptions.filter((option) => option !== cv)],
    highlights: [...base.highlights].sort((a, b) => Number(b.icon === (view === 'software-lead' ? 'code' : 'users')) - Number(a.icon === (view === 'software-lead' ? 'code' : 'users'))),
    skills: [...base.skills].sort((a, b) => skillRank(a) - skillRank(b)),
    webProjects: [...base.webProjects].sort((a, b) => projectRank(a) - projectRank(b)),
  }
}
