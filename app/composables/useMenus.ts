import type { Menu } from '~/models/menu.model'

const headerMenus = ref<Menu[]>([])
const footerMenus = ref<Menu[]>([])
const mobileMenus = ref<Menu[]>([])
const isLoading = ref(false)

export const useMenus = () => {
  const { get } = useApi()

  const fetchMenusByLocation = async (location: string): Promise<Menu[]> => {
    try {
      const data = await get<Menu[]>(`/menus/location/${location}`)
      return data
    } catch (e) {
      console.error(`Failed to fetch ${location} menus:`, e)
      return []
    }
  }

  const fetchHeaderMenus = async () => {
    if (headerMenus.value.length > 0) return headerMenus.value
    isLoading.value = true
    headerMenus.value = await fetchMenusByLocation('header')
    isLoading.value = false
    return headerMenus.value
  }

  const fetchFooterMenus = async () => {
    if (footerMenus.value.length > 0) return footerMenus.value
    footerMenus.value = await fetchMenusByLocation('footer')
    return footerMenus.value
  }

  const fetchMobileMenus = async () => {
    if (mobileMenus.value.length > 0) return mobileMenus.value
    mobileMenus.value = await fetchMenusByLocation('mobile')
    return mobileMenus.value
  }

  const fetchAllMenus = async () => {
    isLoading.value = true
    await Promise.all([
      fetchHeaderMenus(),
      fetchFooterMenus(),
      fetchMobileMenus()
    ])
    isLoading.value = false
  }

  // Transform menu to Nuxt UI NavigationMenuItem format
  const toNavigationItems = (menus: Menu[]) => {
    return menus.map((menu) => ({
      label: menu.title,
      icon: menu.icon ? `i-lucide-${menu.icon}` : undefined,
      to: menu.linkType === 'external' ? undefined : menu.link,
      href: menu.linkType === 'external' ? menu.link : undefined,
      target: menu.openInNewTab ? '_blank' : undefined,
      children: menu.children?.length
        ? toNavigationItems(menu.children)
        : undefined
    }))
  }

  const headerNavItems = computed(() => toNavigationItems(headerMenus.value))
  const footerNavItems = computed(() => toNavigationItems(footerMenus.value))
  const mobileNavItems = computed(() => toNavigationItems(mobileMenus.value))

  return {
    headerMenus,
    footerMenus,
    mobileMenus,
    isLoading,
    fetchHeaderMenus,
    fetchFooterMenus,
    fetchMobileMenus,
    fetchAllMenus,
    headerNavItems,
    footerNavItems,
    mobileNavItems,
    toNavigationItems
  }
}

