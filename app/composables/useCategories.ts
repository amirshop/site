import type { Category } from '~/models/category.model'

const categories = ref<Category[]>([])
const isLoading = ref(false)

export const useCategories = () => {
  const { get } = useApi()

  const fetchCategories = async (): Promise<Category[]> => {
    if (categories.value.length > 0) return categories.value

    isLoading.value = true
    try {
      const data = await get<Category[]>('/categories')
      categories.value = data
      return data
    } catch (e) {
      console.error('Failed to fetch categories:', e)
      return []
    } finally {
      isLoading.value = false
    }
  }

  const fetchRootCategories = async (): Promise<Category[]> => {
    isLoading.value = true
    try {
      const data = await get<Category[]>('/categories/roots')
      return data
    } catch (e) {
      console.error('Failed to fetch root categories:', e)
      return []
    } finally {
      isLoading.value = false
    }
  }

  const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
    try {
      const data = await get<Category>(`/categories/slug/${slug}`)
      return data
    } catch (e) {
      console.error(`Failed to fetch category ${slug}:`, e)
      return null
    }
  }

  // Transform to navigation items for mega menu
  const toNavigationItems = (cats: Category[]) => {
    return cats.map((cat) => ({
      label: cat.name,
      to: `/categories/${cat.slug}`,
      icon: cat.image ? undefined : 'i-lucide-folder',
      children: cat.children?.length ? toNavigationItems(cat.children) : undefined
    }))
  }

  const categoryNavItems = computed(() => toNavigationItems(categories.value))

  return {
    categories,
    isLoading,
    fetchCategories,
    fetchRootCategories,
    getCategoryBySlug,
    categoryNavItems,
    toNavigationItems
  }
}

