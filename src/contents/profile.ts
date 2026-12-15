// Single source of truth for the portfolio content.
// Edit this file to update text, links, numbers and lists across the site.

export const profile = {
  name: 'Iqbal Hossain',
  shortName: 'Iqbal',
  role: 'Front-End Engineer II',
  company: 'Roxnor',
  location: 'Dhaka, Bangladesh',
  motto: 'Learn by doing, lead by showing.',
  headline: 'Front-End Engineer · React, TypeScript, Next.js',
  // What I am looking for next. Shown in the hero, the "for product teams" section, contact and the CV.
  openTo: ['SaaS', 'PaaS', 'Fintech & banking'],
  targetRoles: ['Front-End Engineer', 'React / Next.js Engineer', 'UI Engineer (design systems)'],
  // Leave empty to hide the email button; set e.g. 'hello@example.com' to show it.
  email: '',
  // Leave empty to keep your phone number off the public site; shown on the CV page when set.
  phone: '',
  resume: '/resume',
  resumePdf: '/resume/iqbal.pdf',
  links: {
    github: 'https://github.com/iqbal-web',
    githubWork: 'https://github.com/iqbal-xs',
    wordpress: 'https://profiles.wordpress.org/iqbal1hossain/',
    linkedin: 'https://www.linkedin.com/in/iqbal1hossain/',
    x: 'https://x.com/iqbalgazi2021',
  },
};

export const heroStats = [
  { value: '6+', label: 'years shipping production front ends' },
  { value: '~2M', label: 'sites running UI I helped build (ElementsKit)' },
  { value: '4', label: 'WordPress Core releases with my credit' },
];

// How my work maps to product teams (SaaS, PaaS, fintech). Every point is backed by shipped work.
export const fit = [
  {
    title: 'Dashboards & admin UIs',
    text: 'Redesigned the admin dashboards of ElementsKit, GutenKit and PopupKit as modern UIs used by millions of site owners.',
    maps: 'SaaS consoles, back-office and banking operations tools',
  },
  {
    title: 'Component libraries',
    text: 'Built blocks, widgets and modules for GutenKit, ElementsKit and ShopEngine: reusable, configurable components with strict backwards compatibility.',
    maps: 'Design systems and shared UI kits',
  },
  {
    title: 'Complex forms & flows',
    text: 'Multi-step popups with targeting rules in PopupKit, form building in MetForm, and WooCommerce cart, order and stock flows.',
    maps: 'Onboarding, KYC, checkout and payment flows',
  },
  {
    title: 'APIs & event integrations',
    text: 'ZapBridge sends store events as JSON to any webhook in real time; I also built a Shopify (Remix) app that forwards events, and REST-driven React apps.',
    maps: 'Event-driven systems, partner and payment integrations',
  },
  {
    title: 'Accessibility & quality',
    text: 'WordPress Accessibility Contributor. Comfortable with PHPUnit, PHPCS, Playwright and CI/CD to keep releases safe.',
    maps: 'WCAG compliance and regulated, high-trust products',
  },
  {
    title: 'Scale & ownership',
    text: 'Front-end work for a plugin that grew from 700K to nearly 2M active installs, shipped in Agile sprints with a distributed team.',
    maps: 'High-traffic products with real users and real money',
  },
];

export const services = [
  {
    title: 'Product UIs & dashboards',
    text: 'Data-heavy dashboards, settings panels and SPAs in React and Next.js, talking to REST APIs.',
    tags: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Component systems',
    text: 'Reusable, configurable UI components with clear APIs, the same thinking behind block libraries and design systems.',
    tags: ['JavaScript', 'HTML / CSS / SASS', 'Webpack'],
  },
  {
    title: 'Quality & delivery',
    text: 'Unit and end-to-end tests, coding standards and CI pipelines, so releases ship safely to millions of users.',
    tags: ['Playwright', 'PHPUnit / PHPCS', 'CI/CD'],
  },
  {
    title: 'WordPress & Gutenberg',
    text: 'Six years of plugins, blocks and full-site-editing themes, plus contributions to WordPress Core.',
    tags: ['Gutenberg / FSE', 'PHP', 'WP-CLI'],
  },
];

export type SkillGroup = 'Frontend' | 'Backend' | 'Tooling & QA' | 'WordPress';

export const skills: { name: string; group: SkillGroup }[] = [
  { name: 'JavaScript', group: 'Frontend' },
  { name: 'TypeScript', group: 'Frontend' },
  { name: 'React', group: 'Frontend' },
  { name: 'Next.js', group: 'Frontend' },
  { name: 'HTML / CSS / SASS', group: 'Frontend' },
  { name: 'Tailwind CSS', group: 'Frontend' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'REST APIs', group: 'Backend' },
  { name: 'PHP', group: 'Backend' },
  { name: 'MySQL', group: 'Backend' },
  { name: 'Playwright', group: 'Tooling & QA' },
  { name: 'PHPUnit / PHPCS', group: 'Tooling & QA' },
  { name: 'CI/CD', group: 'Tooling & QA' },
  { name: 'Git / GitHub Actions', group: 'Tooling & QA' },
  { name: 'Webpack', group: 'Tooling & QA' },
  { name: 'NPM / Composer', group: 'Tooling & QA' },
  { name: 'WordPress', group: 'WordPress' },
  { name: 'Gutenberg / FSE', group: 'WordPress' },
  { name: 'Plugin Development', group: 'WordPress' },
  { name: 'Theme Development', group: 'WordPress' },
  { name: 'WP-CLI', group: 'WordPress' },
];

export const jobs = [
  {
    company: 'Roxnor',
    title: 'Front-End Engineer II',
    period: 'May 2022 to now',
    type: 'Full-time',
    points: [
      'Redesigned the admin dashboards of ElementsKit, GutenKit and PopupKit with a modern, consistent UI.',
      'Core front-end engineer on ElementsKit; helped scale it from about 700K to nearly 2M active installations through new features, bug fixes and performance work.',
      'Helped launch GutenKit, a Gutenberg block library that passed 10,000 active installs in its first year.',
      'Built modules and widgets for ShopEngine, the WooCommerce builder (90,000+ active installs), and features for PopupKit and MetForm.',
      'Worked in Agile sprints: planning, estimation and on-time delivery of milestones; gave internal product talks.',
    ],
  },
  {
    company: 'Theme Pure',
    title: 'Front-End Developer',
    period: 'Aug 2021 to Apr 2022',
    type: 'Full-time',
    points: [
      'Turned PSD designs into pixel-perfect, responsive HTML across devices.',
      'Bug fixing and thorough testing to keep WordPress themes fast and easy to use.',
    ],
  },
  {
    company: 'Nested IT Solution',
    title: 'Front-End Developer',
    period: 'Aug 2020 to Jan 2021',
    type: 'Full-time',
    points: [
      'Built HTML templates for Template Monster and managed website design with the wider team.',
    ],
  },
];

// Products I work on at my job (banners load from WordPress.org).
export const products = [
  {
    title: 'ElementsKit',
    tagline: 'All-in-one addons for Elementor',
    stat: '~2M active installs',
    text: '90+ widgets, 20+ modules and 1,000+ templates for Elementor. I work on widgets, modules and editor performance.',
    href: 'https://wordpress.org/plugins/elementskit-lite/',
    image: 'https://ps.w.org/elementskit-lite/assets/banner-1544x500.jpg',
    dashboard: true,
  },
  {
    title: 'ShopEngine',
    tagline: 'WooCommerce builder for Elementor & Gutenberg',
    stat: '90,000+ active installs',
    text: 'Product templates, sliders, cart, quick view, wishlist and filters for WooCommerce stores. Core team member.',
    href: 'https://wordpress.org/plugins/shopengine/',
    image: 'https://ps.w.org/shopengine/assets/banner-1544x500.png',
  },
  {
    title: 'GutenKit',
    tagline: 'Page builder blocks for Gutenberg',
    stat: '70,000+ active installs',
    text: 'A block library and page builder that works inside the block editor. Core team from day one.',
    href: 'https://wordpress.org/plugins/gutenkit-blocks-addon/',
    image: 'https://ps.w.org/gutenkit-blocks-addon/assets/banner-1544x500.jpg',
    dashboard: true,
  },
  {
    title: 'PopupKit',
    tagline: 'Popup builder for WordPress',
    stat: '60,000+ active installs',
    text: 'Build popups with blocks, then target them by audience and timing to grow leads and sales.',
    href: 'https://wordpress.org/plugins/popup-builder-block/',
    image: 'https://ps.w.org/popup-builder-block/assets/banner-1544x500.jpg',
    dashboard: true,
  },
  {
    title: 'MetForm',
    tagline: 'Form builder for Elementor',
    stat: '500,000+ active installs',
    text: 'A drag-and-drop form builder for contact forms, surveys and quizzes inside Elementor.',
    href: 'https://wordpress.org/plugins/metform/',
    image: 'https://ps.w.org/metform/assets/banner-1544x500.jpg',
  },
];

// My WooCommerce Marketplace extension.
export const marketplace = {
  name: 'ZapBridge',
  full: 'Zapier Integration for WooCommerce',
  href: 'https://woocommerce.com/products/zapbridge/',
  icon: '/images/zapbridge-icon.png',
  cover: '/images/zapbridge-cover.jpg',
  text: 'A lightweight webhook extension that sends WooCommerce store events to Zapier or any webhook URL in real time.',
  features: ['Order created & status changed', 'Added to cart & wishlist', 'Customer registered', 'Clean JSON payloads'],
};

// My own plugins and theme on WordPress.org.
export const plugins = [
  {
    name: 'Quick Copy',
    full: 'Duplicate & Clone Posts & Pages',
    slug: 'duplicator-post-page',
    icon: 'https://ps.w.org/duplicator-post-page/assets/icon-256x256.png',
    text: 'Duplicate any post or page in one click, with its metadata and taxonomies.',
    installs: '1,000+',
    rating: '5.0',
    role: 'Developer',
    featured: true,
  },
  {
    name: 'Smart Heading',
    full: 'Heading blocks for Gutenberg',
    slug: 'smart-heading',
    icon: 'https://ps.w.org/smart-heading/assets/icon-256x256.gif',
    text: 'Combine a title and a description into one heading block in the editor.',
    role: 'Developer',
  },
  {
    name: 'Back In Stock Notify',
    full: 'WooCommerce stock alerts',
    slug: 'back-in-stock-notify',
    icon: 'https://ps.w.org/back-in-stock-notify/assets/icon-256x256.png',
    text: 'Collect emails on sold-out products and tell customers when stock returns.',
    role: 'Developer',
  },
  {
    name: 'Order Monitor',
    full: 'Min/max order limits for WooCommerce',
    slug: 'order-monitor',
    icon: 'https://ps.w.org/order-monitor/assets/icon-256x256.png',
    text: 'Limit orders or cart additions within a time window and cap the total.',
    role: 'Developer',
  },
  {
    name: 'Progress Tracker & Price Suggestion',
    full: 'For WooCommerce',
    slug: 'progress-track-suggest-price-for-woocommerce',
    icon: 'https://ps.w.org/progress-track-suggest-price-for-woocommerce/assets/icon-256x256.png',
    text: 'Show a stock progress bar and let customers suggest a price.',
    role: 'Developer',
  },
  {
    name: 'Simple Page Views',
    full: 'With analytics',
    slug: 'simple-page-views-with-analytics',
    icon: 'https://ps.w.org/simple-page-views-with-analytics/assets/icon-256x256.png',
    text: 'Count page views, devices, browsers and countries, shown with a shortcode.',
    role: 'Developer',
  },
  {
    name: 'Popup Magic Notification',
    full: 'Lightweight popups',
    slug: 'popup-magic-notification',
    icon: 'https://ps.w.org/popup-magic-notification/assets/icon-256x256.png',
    text: 'Small, customisable popup notifications.',
    role: 'Developer',
  },
  {
    name: 'Pointwise Summary',
    full: 'AI-powered TL;DR',
    slug: 'pointwise-summary',
    icon: 'https://ps.w.org/pointwise-summary/assets/icon-128x128.png',
    text: 'AI summaries of posts with social sharing.',
    role: 'Contributor',
  },
  {
    name: 'Presence API',
    full: 'WordPress.org feature plugin',
    slug: 'presence-api',
    icon: 'https://ps.w.org/presence-api/assets/icon-256x256.png',
    text: 'System-wide presence and awareness for WordPress.',
    installs: '30+',
    role: 'Contributor',
  },
];

export const theme = {
  name: 'Guten Bizz',
  slug: 'guten-bizz',
  icon: 'https://ts.w.org/wp-content/themes/guten-bizz/screenshot.png',
  text: 'A block theme for full-site editing, built only with core blocks, for blogs, business and portfolio sites.',
};

export const coreReleases = ['6.9', '7.0', '7.1', '7.2'];

export const teams = ['Core', 'Accessibility', 'Polyglots', 'Community', 'Photos', 'AI'];

// WordPress.org profile badges, with the same colours and icons as profiles.wordpress.org.
// icon: a Dashicons class name, or 'mask-…' for the two badges WordPress.org draws with its own SVG.
export const badgeGroups = [
  {
    name: 'Code',
    color: '#cd0000',
    badges: [
      { name: 'Core AI Contributor', icon: 'mask-core-ai', color: 'rgb(122, 0, 223)', year: '25' },
      { name: 'Core Contributor', icon: 'dashicons-editor-code', color: 'rgb(205, 0, 0)', year: '25' },
      { name: 'Hosting Contributor', icon: 'dashicons-cloud', color: 'rgb(83, 88, 166)', year: '25' },
      { name: 'Pattern Author', icon: 'dashicons-layout', color: 'rgb(146, 75, 179)', year: '23' },
      { name: 'Plugin Developer', icon: 'dashicons-admin-plugins', color: 'rgb(240, 103, 35)' },
      { name: 'Theme Developer', icon: 'dashicons-admin-appearance', color: 'rgb(78, 50, 136)' },
    ],
  },
  {
    name: 'Content',
    color: '#138a64',
    badges: [{ name: 'Photo Contributor', icon: 'dashicons-camera', color: 'rgb(203, 0, 240)', year: '23' }],
  },
  {
    name: 'Community',
    color: '#a96a00',
    badges: [
      { name: 'WordCamp Speaker', icon: 'dashicons-megaphone', color: 'rgb(247, 173, 67)', year: '26' },
      { name: 'WordCamp Volunteer', icon: 'dashicons-hammer', color: 'rgb(247, 173, 67)', year: '25' },
    ],
  },
  {
    name: 'Practice',
    color: '#008080',
    badges: [
      { name: 'Accessibility Contributor', icon: 'dashicons-universal-access', color: 'rgb(17, 121, 157)', year: '25' },
      { name: 'Credits Mentor', icon: 'mask-credits-mentor', color: 'rgb(174, 71, 242)', year: '26' },
    ],
  },
  {
    name: 'Polyglots',
    color: '#c8409e',
    badges: [
      { name: 'Translation Contributor', icon: 'dashicons-translation', color: 'rgb(195, 34, 131)', year: '23' },
      { name: 'Translation Editor', icon: 'dashicons-translation', color: 'rgb(195, 34, 131)', year: '25' },
    ],
  },
];

export const timeline = [
  { year: '2020', text: 'Started using WordPress and got my first front-end job.' },
  { year: '2021', text: 'Built my first WordPress site on 5.8 and joined WordPress.org.' },
  { year: '2022', text: 'Went full-time on WordPress products at Roxnor.' },
  { year: '2023', text: 'First contribution: Bengali translations. Then patterns and photos.' },
  { year: '2025', text: 'WordCamp Dhaka volunteer and Contributor Day. Became a Translation Editor.' },
  { year: '2026', text: 'Guest speaker at WordPress Campus Connect, Dhaka. Core credits in 6.9, 7.0, 7.1 and 7.2.' },
];
