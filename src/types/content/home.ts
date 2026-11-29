/** Shared primitives for localized homepage content (extraction fills values in Phase 3+). */

export interface ContentLink {
  id: string;
  label: string;
  href: string;
}

export interface ContentImage {
  id: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface HomeMeta {
  title: string;
  description: string;
}

export interface ContactPhone {
  id: string;
  countryCode?: string;
  number?: string;
  label?: string;
  tel: string;
  flagSrc: string;
  flagAlt: string;
}

export interface HomeContactBar {
  phones: ContactPhone[];
  actions: ContentLink[];
}

export interface RichLink extends ContentLink {
  description?: string;
}

export interface NavOffice {
  id: string;
  label: string;
  tel: string;
  display: string;
  flagSrc: string;
  flagAlt: string;
}

export interface MegaAboutPanel {
  type: "about";
  sidebar: RichLink[];
  promoTitle: string;
  promoBody: string;
  emailLabel: string;
  email: string;
  offices: NavOffice[];
  bannerHref: string;
  bannerImage: string;
}

export interface MegaGridPanel {
  type: "grid";
  introTitle: string;
  introBody: string;
  links: RichLink[];
  bannerHref: string;
  bannerImage: string;
}

export interface MegaTabPanel {
  id: string;
  label: string;
  /** Short line under sidebar title (Hire Resources mega). */
  sidebarDescription?: string;
  title: string;
  description: string;
  href: string;
  links: ContentLink[];
}

export interface MegaTabsPanel {
  type: "tabs";
  tabs: MegaTabPanel[];
  bannerHref: string;
  bannerImage: string;
}

export interface MegaSimplePanel {
  type: "simple";
  links: ContentLink[];
}

export type MegaPanel =
  | MegaAboutPanel
  | MegaGridPanel
  | MegaTabsPanel
  | MegaSimplePanel;

export interface NavItem {
  id: string;
  label: string;
  href?: string;
  mega?: MegaPanel;
  children?: NavItem[];
}

export interface SocialIcon extends ContentImage {
  href: string;
}

export interface HomeNavigation {
  logo: ContentImage;
  homeHref: string;
  items: NavItem[];
  contactLink: ContentLink;
  primaryCta: ContentLink;
  mobilePhones: ContactPhone[];
  mobileSocial: SocialIcon[];
}

export type HeroSlideTheme =
  | "metaverse"
  | "mobile-app"
  | "web"
  | "blockchain"
  | "ai";

export interface HeroRankLine {
  before: string;
  emphasis: string;
  after: string;
}

export interface HeroSlide {
  id: string;
  theme: HeroSlideTheme;
  titleAccent: string;
  titleSuffix: string;
  rankLine: HeroRankLine;
  cta: ContentLink;
  image: ContentImage;
}

export interface HomeHero {
  headline: string;
  rotatingCategories: string[];
  categorySubline: string;
  cta: ContentLink;
  ctaArrowSrc: string;
  partnersLabel: string;
  partners: ContentImage[];
  video: { poster: string; mp4: string; webm: string };
  videoPhaseDurationMs: number;
  slides: HeroSlide[];
  slider: {
    autoplayDelayMs: number;
    loop: boolean;
  };
}

export interface ClientLogosSliderConfig {
  loop: boolean;
  autoplayDelayMs: number;
  spaceBetween: number;
  slidesPerView: {
    default: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}

export interface HomeClientLogos {
  slider: ClientLogosSliderConfig;
  items: ContentImage[];
}

export interface HomeAboutIntro {
  heading: string;
  paragraph: {
    beforeCompany: string;
    companyName: string;
    afterCompany: string;
  };
  cta: ContentLink;
  ctaArrowSrc: string;
}

export interface HomeAboutStatItem {
  id: string;
  value: string;
  label: string;
  icon: ContentImage;
}

/** Phase 8 — hire card (`about-counter`) content. */
export interface HomeHireDevelopers {
  eyebrow: string;
  heading: string;
  body: string;
  cta: ContentLink;
  ctaArrowSrc: string;
}

/** @deprecated Use {@link HomeHireDevelopers} */
export type HomeAboutHireBlock = HomeHireDevelopers;

export interface HomeAboutStats {
  stats: HomeAboutStatItem[];
  banner: ContentImage | null;
  image: ContentImage | null;
}

export interface HomeServiceTab {
  id: string;
  themeClass: string;
  titlePrimary: string;
  titleSecondary: string;
  icon: ContentImage;
  tabBackgroundSrc: string;
  panelTitle: string;
  panelHref: string;
  body: string;
  linkColumns: ContentLink[][];
}

export interface HomeServicesSection {
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  panelBackgroundSrc: string;
  tabs: HomeServiceTab[];
}

export interface HomeDeliverProductTool {
  id: string;
  name: string;
  tag: string;
  logoSrc: string;
  scorePercent: number;
}

export interface HomeDeliverProductCategory {
  id: string;
  number: string;
  title: string;
  cornerNumber: string;
  tools: HomeDeliverProductTool[];
}

export interface HomeDeliverProducts {
  heading: string;
  subheading: string;
  categories: HomeDeliverProductCategory[];
  awsBanner: (ContentImage & { srcWebp?: string }) | null;
}

export type HomeAwardTile =
  | {
      id: string;
      kind: "featured";
      title: string;
      body: string;
    }
  | {
      id: string;
      kind: "badge";
      image: ContentImage;
    };

export interface HomeAwards {
  heading: string;
  body: string;
  backgroundSrc: string;
  tiles: HomeAwardTile[];
  /** Unused on homepage (AWS banner lives under deliver products). */
  awsBanner: ContentImage | null;
}

export interface HomeDigitalTransform {
  heading: string;
  body: string;
  backgroundSrc: string;
  prevArrowSrc: string;
  nextArrowSrc: string;
  nextCtaLabel: string;
  slides: Array<{ id: string; title: string; body: string; image: ContentImage }>;
}

export interface HomeProcessStep {
  id: string;
  number: string;
  title: string;
  body: string;
  themeClass: string;
  slideBackgroundSrc: string;
}

export interface HomeProcess {
  heading: string;
  body: string;
  prevArrowSrc: string;
  nextArrowSrc: string;
  steps: HomeProcessStep[];
}

export interface HomePartnershipModelCard {
  id: string;
  title: string;
  body: string;
  href: string;
  stripeClass: string;
}

export interface HomePartnershipModels {
  heading: string;
  body: string;
  exploreIconSrc: string;
  dotsPatternSrc: string;
  cards: HomePartnershipModelCard[];
}

export interface HomeIndustries {
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  slides: Array<{
    id: string;
    title: string;
    body: string;
    href: string;
    image: ContentImage;
  }>;
}

export interface HomeCaseStudyItem {
  id: string;
  title: string;
  body: string;
  href: string;
  /** Reference `c-white` vs `c-black` overlay copy on bright slides */
  textVariant: "light" | "dark";
  logo: ContentImage;
  technologies: ContentImage[];
  image: ContentImage;
  imageMobile: ContentImage;
}

export interface HomeCaseStudies {
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  prevArrowSrc: string;
  nextArrowSrc: string;
  nextCtaLabel: string;
  items: HomeCaseStudyItem[];
}

export interface HomeWhoWeWorkWith {
  heading: string;
  body: string;
  backgroundSrc: string;
  contactCard: {
    eyebrow: string;
    title: string;
    body: string;
    cta: ContentLink | null;
    ctaArrowSrc: string;
  };
  segments: Array<{ id: string; number: string; title: string; body: string }>;
}

export interface HomeTestimonialItem {
  id: string;
  projectName: string;
  quote: string;
  ratingLabel: string;
  authorName: string;
  authorRole: string;
  location: string;
  flagSrc: string;
  avatarSrc: string;
}

export interface HomeTestimonials {
  heading: string;
  body: string;
  ratingImageSrc: string;
  locationLabel: string;
  items: HomeTestimonialItem[];
}

export interface HomeMediaCoverage {
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  logos: ContentImage[];
}

export interface HomePresenceStatItem {
  id: string;
  value: string;
  label: string;
  iconSrc: string;
  iconAlt: string;
}

export interface HomePresenceStats {
  heading: string;
  body: string;
  backgroundSrc: string;
  stats: HomePresenceStatItem[];
}

export interface HomeBlogPostItem {
  id: string;
  title: string;
  href: string;
  image: ContentImage;
  category: string;
  publishedAt: string;
  excerpt: string;
  readTime: string;
  views: string;
}

export interface HomeBlogPosts {
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  items: HomeBlogPostItem[];
}

export interface HomeResearchPostItem {
  id: string;
  title: string;
  href: string;
  image: ContentImage;
  category: string;
  excerpt: string;
  author: string;
  readTime: string;
}

export interface HomeResearchPosts {
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  items: HomeResearchPostItem[];
}

export interface HomePodcastItem {
  id: string;
  category: string;
  title: string;
  body: string;
  href: string;
  image: ContentImage;
  audioSrc: string;
}

export interface HomePodcasts {
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  playBtnSrc: string;
  backgroundSrc: string;
  items: HomePodcastItem[];
}

export interface HomeCta {
  eyebrow: string;
  heading: string;
  body: string;
  cta: ContentLink | null;
  ctaArrowSrc: string;
  backgroundSrc: string;
}

export interface FooterOffice {
  id: string;
  title: string;
  address: string;
  phone: string;
  tel: string;
  mapImage: ContentImage;
}

export interface HomeFooter {
  logo: ContentImage;
  tagline: string;
  socialHeading: string;
  socialBody: string;
  socialLinks: SocialIcon[];
  linkColumns: Array<{ id: string; title: string; links: ContentLink[] }>;
  offices: FooterOffice[];
  quickLinks: { id: string; title: string; links: ContentLink[] };
  newsletter: {
    heading: string;
    body: string;
    placeholder: string;
    submitLabel: string;
    emailRequired: string;
    emailInvalid: string;
  };
  copyright: {
    year: number;
    brand: ContentLink;
    rightsSuffix: string;
  };
}

export interface HomePageContent {
  meta: HomeMeta;
  contactBar: HomeContactBar;
  navigation: HomeNavigation;
  hero: HomeHero;
  clientLogos: HomeClientLogos;
  aboutIntro: HomeAboutIntro;
  aboutStats: HomeAboutStats;
  hireDevelopers: HomeHireDevelopers;
  servicesSection: HomeServicesSection;
  deliverProducts: HomeDeliverProducts;
  awards: HomeAwards;
  digitalTransform: HomeDigitalTransform;
  process: HomeProcess;
  partnershipModels: HomePartnershipModels;
  industries: HomeIndustries;
  caseStudies: HomeCaseStudies;
  whoWeWorkWith: HomeWhoWeWorkWith;
  testimonials: HomeTestimonials;
  mediaCoverage: HomeMediaCoverage;
  presenceStats: HomePresenceStats;
  blogPosts: HomeBlogPosts;
  researchPosts: HomeResearchPosts;
  podcasts: HomePodcasts;
  cta: HomeCta;
  footer: HomeFooter;
}