import type { Setting } from '~/models/setting.model'

const settingsState = ref<Setting | null>(null)
const isLoading = ref(false)
const error = ref<Error | null>(null)

export const useSettings = () => {
  const { get } = useApi()

  const fetchSettings = async () => {
    if (settingsState.value) return settingsState.value

    isLoading.value = true
    error.value = null

    try {
      const data = await get<Setting>('/settings/public')
      settingsState.value = data
      return data
    } catch (e) {
      error.value = e as Error
      console.error('Failed to fetch settings:', e)
      return null
    } finally {
      isLoading.value = false
    }
  }

  const settings = computed(() => settingsState.value)

  // Convenience getters
  const siteName = computed(() => settings.value?.siteName || 'فروشگاه آنلاین')
  const siteLogo = computed(() => settings.value?.siteLogo)
  const siteLogoDark = computed(() => settings.value?.siteLogoDark)
  const siteSlogan = computed(() => settings.value?.siteSlogan)
  const siteDescription = computed(() => settings.value?.siteDescription)

  const contact = computed(() => ({
    email: settings.value?.siteEmail,
    phone: settings.value?.sitePhone,
    mobile: settings.value?.siteMobile,
    address: settings.value?.siteAddress,
    city: settings.value?.siteCity,
    province: settings.value?.siteProvince,
    postalCode: settings.value?.sitePostalCode
  }))

  const social = computed(() => ({
    instagram: settings.value?.socialInstagram,
    telegram: settings.value?.socialTelegram,
    whatsapp: settings.value?.socialWhatsapp,
    twitter: settings.value?.socialTwitter,
    linkedin: settings.value?.socialLinkedin,
    youtube: settings.value?.socialYoutube
  }))

  const header = computed(() => ({
    style: settings.value?.headerStyle || 'default',
    sticky: settings.value?.headerSticky ?? true,
    showSearch: settings.value?.headerShowSearch ?? true,
    showCart: settings.value?.headerShowCart ?? true,
    showCategories: settings.value?.headerShowCategories ?? true,
    topBarEnabled: settings.value?.headerTopBarEnabled ?? false,
    topBarText: settings.value?.headerTopBarText,
    topBarBgColor: settings.value?.headerTopBarBgColor
  }))

  const footer = computed(() => ({
    style: settings.value?.footerStyle || 'default',
    showNewsletter: settings.value?.footerShowNewsletter ?? true,
    newsletterTitle: settings.value?.footerNewsletterTitle,
    newsletterDescription: settings.value?.footerNewsletterDescription,
    showSocial: settings.value?.footerShowSocial ?? true,
    showContact: settings.value?.footerShowContact ?? true,
    about: settings.value?.footerAbout,
    copyright: settings.value?.siteCopyright
  }))

  const ecommerce = computed(() => ({
    currency: settings.value?.currency || 'تومان',
    currencyCode: settings.value?.currencyCode || 'IRR',
    taxRate: settings.value?.taxRate || 0,
    shippingCost: settings.value?.shippingCost || 0,
    freeShippingThreshold: settings.value?.freeShippingThreshold || 0,
    isStoreOpen: settings.value?.isStoreOpen ?? true,
    storeClosedMessage: settings.value?.storeClosedMessage
  }))

  const workingHours = computed(() => settings.value?.workingHours)

  return {
    settings,
    isLoading,
    error,
    fetchSettings,
    siteName,
    siteLogo,
    siteLogoDark,
    siteSlogan,
    siteDescription,
    contact,
    social,
    header,
    footer,
    ecommerce,
    workingHours
  }
}

