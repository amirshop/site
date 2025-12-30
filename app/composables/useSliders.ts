import type { Slider } from '~/models/slider.model'

const slidersCache = ref<Record<string, Slider[]>>({})
const isLoading = ref(false)

export const useSliders = () => {
  const { get } = useApi()

  const fetchSlidersByPosition = async (position: string): Promise<Slider[]> => {
    if (slidersCache.value[position]) {
      return slidersCache.value[position]
    }

    isLoading.value = true
    try {
      const data = await get<Slider[]>(`/sliders/position/${position}`)
      slidersCache.value[position] = data
      return data
    } catch (e) {
      console.error(`Failed to fetch sliders for position ${position}:`, e)
      return []
    } finally {
      isLoading.value = false
    }
  }

  const getHomeHeroSliders = () => fetchSlidersByPosition('home-hero')
  const getHomeBannerSliders = () => fetchSlidersByPosition('home-banner')
  const getCategorySliders = () => fetchSlidersByPosition('category')

  const homeHeroSliders = computed(() => slidersCache.value['home-hero'] || [])
  const homeBannerSliders = computed(() => slidersCache.value['home-banner'] || [])

  return {
    isLoading,
    fetchSlidersByPosition,
    getHomeHeroSliders,
    getHomeBannerSliders,
    getCategorySliders,
    homeHeroSliders,
    homeBannerSliders
  }
}

