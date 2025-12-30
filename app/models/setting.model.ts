export interface Setting {
  id: string

  // Theme Colors
  primaryColor: string
  secondaryColor: string
  accentColor: string

  // Site Information
  siteName: string
  siteSlogan?: string
  siteDescription?: string
  siteKeywords?: string

  // Site Assets
  siteLogo?: string
  siteLogoDark?: string
  siteFavicon?: string

  // Contact Information
  siteEmail?: string
  sitePhone?: string
  siteMobile?: string
  siteAddress?: string
  siteCity?: string
  siteProvince?: string
  sitePostalCode?: string

  // Social Media
  socialInstagram?: string
  socialTelegram?: string
  socialWhatsapp?: string
  socialTwitter?: string
  socialLinkedin?: string
  socialYoutube?: string

  // Footer
  footerAbout?: string
  siteCopyright?: string

  // SEO & Analytics
  googleAnalyticsId?: string
  googleTagManagerId?: string
  metaPixelId?: string

  // E-commerce Settings
  currency: string
  currencyCode: string
  taxRate: number
  shippingCost: number
  freeShippingThreshold: number

  // Store Status
  isStoreOpen: boolean
  storeClosedMessage?: string

  // Working Hours
  workingHours?: string

  // Map Coordinates
  mapLatitude?: number
  mapLongitude?: number

  // Header Settings
  headerStyle: string
  headerSticky: boolean
  headerShowSearch: boolean
  headerShowCart: boolean
  headerShowCategories: boolean
  headerTopBarText?: string
  headerTopBarBgColor?: string
  headerTopBarEnabled: boolean

  // Footer Settings
  footerStyle: string
  footerShowNewsletter: boolean
  footerNewsletterTitle?: string
  footerNewsletterDescription?: string
  footerShowSocial: boolean
  footerShowContact: boolean
  footerTrustBadges?: string
  footerBgColor?: string
  footerTextColor?: string

  createdAt: string | Date
  updatedAt: string | Date
}

