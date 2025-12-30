<template>
  <UPage>
    <!-- Hero Slider -->
    <section class="mb-12">
      <UContainer>
        <HomeHeroSlider :sliders="heroSliders" />
      </UContainer>
    </section>

    <!-- Featured Categories -->
    <UPageSection
      title="دسته‌بندی‌ها"
      description="از میان دسته‌بندی‌های متنوع ما انتخاب کنید"
    >
      <HomeFeaturedCategories />
    </UPageSection>

    <USeparator class="my-8" />

    <!-- Featured Products -->
    <UPageSection>
      <HomeFeaturedProducts title="محصولات پرفروش" />
    </UPageSection>

    <USeparator class="my-8" />

    <!-- Banner Slider -->
    <section v-if="bannerSliders.length > 0" class="my-12">
      <UContainer>
        <h2 class="text-2xl font-bold mb-6">پیشنهادات ویژه</h2>
        <HomeBannerSlider :sliders="bannerSliders" />
      </UContainer>
    </section>

    <!-- Features Section -->
    <UPageSection
      title="چرا فروشگاه ما؟"
      description="ما بهترین خدمات را به شما ارائه می‌دهیم"
      :features="features"
    />

    <USeparator class="my-8" />

    <!-- New Products -->
    <UPageSection>
      <HomeFeaturedProducts title="جدیدترین محصولات" />
    </UPageSection>

    <!-- Store Closed Banner -->
    <div
      v-if="!ecommerce.isStoreOpen"
      class="fixed bottom-0 left-0 right-0 bg-warning text-warning-foreground py-4 text-center z-50"
    >
      <UContainer>
        <p class="font-medium">
          {{ ecommerce.storeClosedMessage || 'فروشگاه در حال حاضر بسته است' }}
        </p>
      </UContainer>
    </div>
  </UPage>
</template>

<script setup lang="ts">
import type { Slider } from '~/models/slider.model'

definePageMeta({
  layout: 'landing'
})

const { getHomeHeroSliders, getHomeBannerSliders } = useSliders()
const { ecommerce, siteName, siteDescription } = useSettings()

// SEO
useSeoMeta({
  title: siteName.value,
  description: siteDescription.value
})

// Fetch sliders
const heroSliders = ref<Slider[]>([])
const bannerSliders = ref<Slider[]>([])

onMounted(async () => {
  const [hero, banner] = await Promise.all([
    getHomeHeroSliders(),
    getHomeBannerSliders()
  ])
  heroSliders.value = hero
  bannerSliders.value = banner
})

// Fallback sliders for demo
if (heroSliders.value.length === 0) {
  heroSliders.value = [
    {
      id: '1',
      title: 'جشنواره تابستانه',
      subtitle: 'تا ۵۰٪ تخفیف',
      description: 'بهترین محصولات با بهترین قیمت‌ها را از دست ندهید',
      image: 'https://picsum.photos/seed/hero1/1920/800',
      position: 'home-hero',
      buttonText: 'مشاهده محصولات',
      link: '/products',
      textAlign: 'right',
      textColor: '#ffffff',
      sortOrder: 1,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      title: 'محصولات جدید',
      subtitle: 'تازه‌ترین‌ها',
      description: 'جدیدترین محصولات بازار را اینجا پیدا کنید',
      image: 'https://picsum.photos/seed/hero2/1920/800',
      position: 'home-hero',
      buttonText: 'همین الان خرید کنید',
      link: '/products?sort=newest',
      textAlign: 'center',
      textColor: '#ffffff',
      sortOrder: 2,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
}

// Features
const features = [
  {
    icon: 'i-lucide-truck',
    title: 'ارسال سریع',
    description: 'ارسال به سراسر کشور در کمترین زمان ممکن'
  },
  {
    icon: 'i-lucide-shield-check',
    title: 'ضمانت اصالت',
    description: 'تمامی محصولات دارای ضمانت اصالت کالا هستند'
  },
  {
    icon: 'i-lucide-credit-card',
    title: 'پرداخت امن',
    description: 'پرداخت آنلاین امن با درگاه‌های معتبر بانکی'
  },
  {
    icon: 'i-lucide-headphones',
    title: 'پشتیبانی ۲۴/۷',
    description: 'پشتیبانی شبانه‌روزی برای پاسخگویی به سوالات شما'
  }
]
</script>
