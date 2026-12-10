export const profile = {
  name: 'Mutaka Rodney',
  location: 'Kampala, Uganda',
  title: 'Software Engineer & Applied AI Specialist',
  cvPath: '/Mutaka_Rodney_CV.pdf',
  contactEmail: 'mutakarodney2@gmail.com',
  whatsapp: '256700207433',
  social: {
    github: 'https://github.com/mutakarodneyjr2',
    linkedin: 'https://www.linkedin.com/in/mutaka-rodney-5415ba1b6',
  },
};

export const aboutParagraphs = [
  'I am a software engineer and applied AI specialist based in Kampala, Uganda. My philosophy is simple: Build it, break it, and secure it.',
  "As lead developer of the Budini Alumni Platform, I engineered a full-stack ecosystem (Django REST backend + React Native mobile app) from the ground up. But writing the code was only half the battle. To ensure the platform was resilient against real-world threats, I transitioned into an authorized White Hat Penetration Tester, conducting a rigorous API security audit against my own live production environment. I executed targeted attacks for BOLA, BFLA, and Mass Assignment vulnerabilities, ultimately proving the system's defenses were robust.",
  'My expertise lies at the intersection of Full-Stack Development and Offensive Security. I specialize in API vulnerability testing (OWASP Top 10), JWT lifecycle exploitation, and AI Red Teaming—probing enterprise LLM chatbots for Prompt Injection and Guardrail bypasses.',
  'Whether I am writing Django serializers, intercepting mobile traffic, or deploying payloads from a Linux environment, my goal is the same: to build software that is secure by design, not by accident. I am currently open to software engineering internships, security research roles, and high-impact freelance projects.',
] as const;

export const clientProjects = [
  {
    title: 'Mnyama Sports World',
    description: 'A football storefront with a Google Sheets catalogue, a shopping bag and WhatsApp ordering.',
    href: 'https://mnyama-sports-world.pages.dev/',
    linkLabel: 'Visit website',
    image: '/media/mnyama-storefront.webp',
  },
  {
    title: 'ISHA Hair & Beauty',
    description: 'A hair-care showcase for a Jinja brand, with product photos and direct WhatsApp ordering.',
    href: 'https://isha-hair-beauty-preview.pages.dev/',
    linkLabel: 'Visit client preview',
    image: '/media/isha-storefront.webp',
  },
] as const;

export const budini = {
  title: 'Budini Alumni Platform',
  description: 'A mobile app for verified alumni to reconnect, find events and discover opportunities.',
  status: 'In development',
  stack: 'React Native, Expo, Django REST, PostgreSQL',
};

export const budiniScreens = [
  { title: 'Community feed', image: '/media/budini/home.webp', alt: 'Budini community feed showing an event and its RSVP button' },
  { title: 'Sign in', image: '/media/budini/signin.webp', alt: 'Budini sign-in screen with email, Google sign-in and visitor access' },
  { title: 'People directory', image: '/media/budini/people.webp', alt: 'Alumni directory with connection, mentor and business tabs' },
  { title: 'Member profile', image: '/media/budini/profile.webp', alt: 'Verified member profile with posts, contributions and welfare requests' },
  { title: 'Alumni businesses', image: '/media/budini/businesses.webp', alt: 'Alumni business listings with a WhatsApp contact action' },
  { title: 'Opportunity actions', image: '/media/budini/opportunity.webp', alt: 'Opportunity post menu with apply, save, share and report actions' },
  { title: 'List a business', image: '/media/budini/business-form.webp', alt: 'Form for adding a business name, category, description and photo' },
  { title: 'Account settings', image: '/media/budini/settings.webp', alt: 'Settings for account security, privacy, notifications and administration' },
  { title: 'Email verification', image: '/media/budini/email-verification.webp', alt: 'Email verification screen with code entry and resend options' },
  { title: 'Launch screen', image: '/media/budini/launch.webp', alt: 'Budini Secondary School crest on the app launch screen' },
] as const;

export const artworkGroups = [
  {
    title: 'Corporate campaigns',
    works: [
      { title: 'Uganda Independence Day', client: 'Stat Solutions', image: '/media/stat-independence.webp', width: 1186, height: 1326 },
      { title: 'Customer Service Month', client: 'Stat Solutions', image: '/media/stat-customer.webp', width: 1122, height: 1402 },
      { title: 'Staff birthday poster', client: 'Stat Solutions', image: '/media/stat-staff-birthday.webp', width: 1120, height: 1400 },
    ],
  },
  {
    title: 'Portraits & occasions',
    works: [
      { title: 'Birthday portrait for Julian', client: 'Private commission', image: '/media/birthday-julian.webp', width: 1254, height: 1254 },
      { title: 'Birthday portrait for Dansan', client: 'Private commission', image: '/media/birthday-dansan.webp', width: 1254, height: 1254 },
      { title: 'Juremy Wills birthday poster', client: 'Portrait design', image: '/media/birthday-juremy.webp', width: 1120, height: 1400 },
      { title: 'Rodney birthday poster', client: 'Personal work', image: '/media/birthday-rodney.webp', width: 1050, height: 1400 },
    ],
  },
  {
    title: 'Commercial advertising',
    works: [
      { title: 'Car hire & tours', client: 'Yesu Akyusa Ventures', image: '/media/yesu-tours.webp', width: 1122, height: 1402 },
      { title: 'Services promotion', client: 'Yesu Akyusa Ventures', image: '/media/yesu-services.webp', width: 1122, height: 1402 },
    ],
  },
] as const;

export const motionPieces = [
  {
    title: 'Digital reach',
    description: 'How a website takes a business beyond its local market.',
    duration: '0:56',
    poster: '/media/digital-reach-cover.webp',
    src: '/media/digital-reach.mp4',
  },
  {
    title: 'Be found',
    description: 'A short explainer about helping customers find your business online.',
    duration: '0:55',
    poster: '/media/visibility-search-cover.webp',
    src: '/media/visibility-search.mp4',
  },
  {
    title: 'From views to value',
    description: 'How social media attention can turn into customer enquiries.',
    duration: '1:08',
    poster: '/media/social-conversion-cover.webp',
    src: '/media/social-conversion.mp4',
  },
] as const;
