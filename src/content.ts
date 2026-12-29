export const profile = {
  shortName: "Amani Samuel",
  fullName: "ISHIMWE AMANI SAMUEL",
  brandTitle: "Product Designer & Software Engineer",
  location: {
    city: "Kigali",
    country: "Rwanda",
    timezone: "CAT (UTC+2)"
  },
  portraitUrl: "/about_profile_photo_placeholder.png",
  email: "amani.samuel10@gmail.com"
} as const;

export const studios = [
  {
    name: "Lintel",
    category: "Product Development Studio",
    tagline: "We build MVPs for clients and launch our own products, including SaaS applications.",
    role: "Founder & Product Engineer",
    websiteUrl: null
  },
  {
    name: "Rapix",
    category: "Independent AI Product Studio",
    tagline: "We build focused AI apps that make everyday tasks simpler.",
    role: "Founder & Product Engineer",
    websiteUrl: "https://rapix-web.pages.dev/"
  }
] as const;

export const socials = [
  {
    name: "X",
    url: "https://x.com/AmaniIshimwe"
  },
  {
    name: "GitHub",
    url: "https://github.com/Amani-Ishimwe"
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/amani-ishimwe-409825331/"
  },
  {
    name: "Peerlist",
    url: "https://peerlist.io/amaniishimwe36"
  }
] as const;

export const feed = [
  {
    type: "Screens",
    title: "Menya Bot AI System",
    image: "/MENYA.png",
    alt: "Systematic Chat Primitives for Fast Engineering Handoff",
    body: "A comprehensive design token architecture defining semantic color layers, typography scales, and modular React Native primitives for multi-agent conversational AI."
  },
  {
    type: "Notes",
    title: "Write down the decision",
    preview: "A short explanation can save the next engineer a long search.",
    body: "When documenting a feature, I start with the constraint that shaped it. A pull request shows what changed. A sentence about why the team chose that approach helps someone decide when to revisit it."
  },
  {
    type: "Products",
    title: "Backlos AI",
    preview: "Structured applicant feedback engine for cohorts, hiring, and grants.",
    body: "A feedback engine that helps hackathon organizers, hiring teams, grant programs, and other application-based organizations provide structured, meaningful feedback to applicants."
  },
  {
    type: "Screens",
    title: "Africa CyberSecurity Consortium",
    image: "/ACC.png",
    alt: "Pan-African Institutional Brand & Visual Language",
    body: "A comprehensive brand identity and typography system built to convey institutional trust, cyber resilience, and cross-border leadership across Africa."
  },
  {
    type: "Notes",
    title: "Handoff starts with states",
    preview: "An empty inbox and a failed request can look exactly alike.",
    body: "I put loading, empty and error states beside the main screen during design review. Seeing them together makes it easier to agree on what the interface should say and when to offer a retry."
  },
  {
    type: "Products",
    title: "Leads",
    preview: "Inquiry organization, sales pipeline tracking, and follow-up discipline.",
    body: "A platform that helps service businesses organize customer inquiries, track sales pipelines, manage follow-ups, and prevent potential opportunities from being forgotten."
  },
  {
    type: "Products",
    title: "Sage",
    preview: "Structured topic proposals, voting, and searchable conversation archives.",
    body: "A structured discussion platform where people can propose topics, vote, discuss ideas, and easily revisit important conversations instead of losing them in endless chat messages."
  },
  {
    type: "Products",
    title: "Sift",
    preview: "Intelligent inbox cleanup and automated low-priority email archiving.",
    body: "An AI-powered email assistant that helps clean up inboxes by identifying low-priority messages and organizing or archiving what no longer matters."
  },
  {
    type: "Products",
    title: "Kiln",
    preview: "Stack-agnostic visual content management for any existing website.",
    body: "A visual content management platform designed to make existing websites easier to manage, regardless of the technology stack used to build them."
  }
] as const;
