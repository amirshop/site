<script setup lang="ts">
import type { Product } from '~/models/product.model'

interface Props {
  title?: string
  products?: Product[]
}

const props = withDefaults(defineProps<Props>(), {
  title: 'محصولات ویژه'
})

const { ecommerce } = useSettings()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('fa-IR').format(price) + ' ' + ecommerce.value.currency
}

// Sample products if none provided
const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'گوشی موبایل سامسونگ Galaxy S24',
    slug: 'samsung-galaxy-s24',
    description: 'گوشی موبایل سامسونگ با امکانات پیشرفته',
    price: 45000000,
    discountPrice: 42000000,
    stock: 15,
    isActive: true,
    image: 'https://picsum.photos/seed/prod1/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    name: 'لپ‌تاپ ایسوس ZenBook 14',
    slug: 'asus-zenbook-14',
    description: 'لپ‌تاپ سبک و قدرتمند برای کار و سرگرمی',
    price: 38000000,
    stock: 8,
    isActive: true,
    image: 'https://picsum.photos/seed/prod2/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    name: 'هدفون بی‌سیم سونی WH-1000XM5',
    slug: 'sony-wh-1000xm5',
    description: 'هدفون با قابلیت حذف نویز فوق‌العاده',
    price: 12500000,
    discountPrice: 11000000,
    stock: 20,
    isActive: true,
    image: 'https://picsum.photos/seed/prod3/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '4',
    name: 'ساعت هوشمند اپل Watch Series 9',
    slug: 'apple-watch-series-9',
    description: 'ساعت هوشمند با قابلیت‌های سلامتی پیشرفته',
    price: 18000000,
    stock: 12,
    isActive: true,
    image: 'https://picsum.photos/seed/prod4/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

const displayProducts = computed(() => props.products || sampleProducts)
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">{{ title }}</h2>
      <UButton variant="ghost" to="/products" trailing-icon="i-lucide-arrow-left">
        مشاهده همه
      </UButton>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <NuxtLink
        v-for="product in displayProducts"
        :key="product.id"
        :to="`/products/${product.slug}`"
        class="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
      >
        <!-- Image -->
        <div class="relative aspect-square overflow-hidden">
          <NuxtImg
            :src="product.image"
            :alt="product.name"
            class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <!-- Discount Badge -->
          <UBadge
            v-if="product.discountPrice"
            color="error"
            class="absolute top-3 right-3"
          >
            {{ Math.round(((product.price - product.discountPrice) / product.price) * 100) }}٪ تخفیف
          </UBadge>
        </div>

        <!-- Info -->
        <div class="p-4">
          <h3 class="font-medium text-gray-900 dark:text-white line-clamp-2 mb-2 min-h-[3rem]">
            {{ product.name }}
          </h3>

          <div class="flex items-center justify-between">
            <div>
              <div
                v-if="product.discountPrice"
                class="text-sm text-gray-400 line-through"
              >
                {{ formatPrice(product.price) }}
              </div>
              <div class="text-lg font-bold text-primary">
                {{ formatPrice(product.discountPrice || product.price) }}
              </div>
            </div>

            <UButton
              icon="i-lucide-shopping-cart"
              color="primary"
              variant="soft"
              size="sm"
              aria-label="افزودن به سبد خرید"
              @click.prevent
            />
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

