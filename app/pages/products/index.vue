<template>
  <UPage>
    <UPageHero title="محصولات" description="لیست تمامی محصولات فروشگاه" />

    <UPageSection>
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Sidebar Filters -->
        <aside class="lg:col-span-1">
          <UCard>
            <template #header>
              <div class="flex items-center justify-between">
                <h3 class="font-bold">فیلترها</h3>
                <UButton
                  v-if="hasActiveFilters"
                  variant="ghost"
                  size="xs"
                  @click="clearFilters"
                >
                  پاک کردن
                </UButton>
              </div>
            </template>

            <div class="space-y-6">
              <!-- Search -->
              <div>
                <label class="text-sm font-medium mb-2 block">جستجو</label>
                <UInput
                  v-model="filters.search"
                  placeholder="نام محصول..."
                  icon="i-lucide-search"
                />
              </div>

              <!-- Price Range -->
              <div>
                <label class="text-sm font-medium mb-2 block">محدوده قیمت</label>
                <div class="flex gap-2">
                  <UInput
                    v-model.number="filters.minPrice"
                    type="number"
                    placeholder="از"
                    class="flex-1"
                  />
                  <UInput
                    v-model.number="filters.maxPrice"
                    type="number"
                    placeholder="تا"
                    class="flex-1"
                  />
                </div>
              </div>

              <!-- Categories -->
              <div>
                <label class="text-sm font-medium mb-2 block">دسته‌بندی</label>
                <div class="space-y-2 max-h-48 overflow-y-auto">
                  <UCheckbox
                    v-for="category in categories"
                    :key="category.id"
                    v-model="filters.categories"
                    :label="category.name"
                    :value="category.id"
                  />
                </div>
              </div>

              <!-- Only Available -->
              <UCheckbox
                v-model="filters.inStock"
                label="فقط موجود"
              />

              <!-- Has Discount -->
              <UCheckbox
                v-model="filters.hasDiscount"
                label="فقط تخفیف‌دار"
              />
            </div>
          </UCard>
        </aside>

        <!-- Products Grid -->
        <div class="lg:col-span-3">
          <!-- Sort Bar -->
          <div
            class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6"
          >
            <p class="text-muted text-sm">
              {{ filteredProducts.length }} محصول یافت شد
            </p>
            <USelect
              v-model="sortBy"
              :items="sortOptions"
              class="w-48"
            />
          </div>

          <!-- Products -->
          <div
            v-if="filteredProducts.length > 0"
            class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            <NuxtLink
              v-for="product in paginatedProducts"
              :key="product.id"
              :to="`/products/${product.slug}`"
              class="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <!-- Image -->
              <div class="relative aspect-square overflow-hidden">
                <NuxtImg
                  :src="product.image || '/placeholder.jpg'"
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
                  {{
                    Math.round(
                      ((product.price - product.discountPrice) / product.price) * 100
                    )
                  }}٪ تخفیف
                </UBadge>
                <!-- Out of Stock Badge -->
                <div
                  v-if="product.stock === 0"
                  class="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <span class="text-white font-bold">ناموجود</span>
                </div>
              </div>

              <!-- Info -->
              <div class="p-4">
                <h3
                  class="font-medium text-gray-900 dark:text-white line-clamp-2 mb-2 min-h-[3rem]"
                >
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
                    v-if="product.stock > 0"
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

          <!-- Empty State -->
          <div
            v-else
            class="text-center py-16"
          >
            <UIcon name="i-lucide-package-x" class="w-16 h-16 text-muted mx-auto mb-4" />
            <h3 class="text-xl font-medium mb-2">محصولی یافت نشد</h3>
            <p class="text-muted mb-4">
              فیلترهای خود را تغییر دهید یا همه محصولات را مشاهده کنید
            </p>
            <UButton @click="clearFilters">پاک کردن فیلترها</UButton>
          </div>

          <!-- Pagination -->
          <div
            v-if="totalPages > 1"
            class="flex justify-center mt-8"
          >
            <UPagination
              v-model:page="currentPage"
              :total="filteredProducts.length"
              :items-per-page="itemsPerPage"
            />
          </div>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
import type { Product } from '~/models/product.model'

definePageMeta({
  layout: 'landing'
})

useSeoMeta({
  title: 'محصولات'
})

const { ecommerce } = useSettings()
const { fetchCategories } = useCategories()

// Sample products
const products = ref<Product[]>([
  {
    id: '1',
    name: 'گوشی موبایل سامسونگ Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    description: 'گوشی موبایل سامسونگ با امکانات پیشرفته',
    price: 65000000,
    discountPrice: 60000000,
    stock: 15,
    isActive: true,
    image: 'https://picsum.photos/seed/p1/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    name: 'لپ‌تاپ اپل MacBook Pro M3',
    slug: 'apple-macbook-pro-m3',
    description: 'لپ‌تاپ حرفه‌ای برای کارهای سنگین',
    price: 120000000,
    stock: 5,
    isActive: true,
    image: 'https://picsum.photos/seed/p2/400/400',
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
    image: 'https://picsum.photos/seed/p3/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '4',
    name: 'ساعت هوشمند اپل Watch Series 9',
    slug: 'apple-watch-series-9',
    description: 'ساعت هوشمند با قابلیت‌های سلامتی پیشرفته',
    price: 18000000,
    stock: 0,
    isActive: true,
    image: 'https://picsum.photos/seed/p4/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '5',
    name: 'تبلت سامسونگ Galaxy Tab S9',
    slug: 'samsung-galaxy-tab-s9',
    description: 'تبلت قدرتمند برای کار و سرگرمی',
    price: 32000000,
    discountPrice: 28000000,
    stock: 8,
    isActive: true,
    image: 'https://picsum.photos/seed/p5/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '6',
    name: 'کیبورد مکانیکی لاجیتک G Pro',
    slug: 'logitech-g-pro-keyboard',
    description: 'کیبورد گیمینگ حرفه‌ای',
    price: 5500000,
    stock: 30,
    isActive: true,
    image: 'https://picsum.photos/seed/p6/400/400',
    createdAt: new Date(),
    updatedAt: new Date()
  }
])

// Categories
const categories = ref<{ id: string; name: string }[]>([])

onMounted(async () => {
  const cats = await fetchCategories()
  if (cats.length > 0) {
    categories.value = cats.map((c) => ({ id: c.id, name: c.name }))
  } else {
    // Fallback
    categories.value = [
      { id: '1', name: 'موبایل' },
      { id: '2', name: 'لپ‌تاپ' },
      { id: '3', name: 'تبلت' },
      { id: '4', name: 'لوازم جانبی' }
    ]
  }
})

// Filters
const filters = ref({
  search: '',
  minPrice: null as number | null,
  maxPrice: null as number | null,
  categories: [] as string[],
  inStock: false,
  hasDiscount: false
})

const hasActiveFilters = computed(() => {
  return (
    filters.value.search ||
    filters.value.minPrice ||
    filters.value.maxPrice ||
    filters.value.categories.length > 0 ||
    filters.value.inStock ||
    filters.value.hasDiscount
  )
})

const clearFilters = () => {
  filters.value = {
    search: '',
    minPrice: null,
    maxPrice: null,
    categories: [],
    inStock: false,
    hasDiscount: false
  }
}

// Sort
const sortBy = ref('newest')
const sortOptions = [
  { value: 'newest', label: 'جدیدترین' },
  { value: 'price-asc', label: 'ارزان‌ترین' },
  { value: 'price-desc', label: 'گران‌ترین' },
  { value: 'popular', label: 'محبوب‌ترین' }
]

// Filtered products
const filteredProducts = computed(() => {
  let result = [...products.value]

  // Search filter
  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter((p) => p.name.toLowerCase().includes(search))
  }

  // Price filters
  if (filters.value.minPrice) {
    result = result.filter(
      (p) => (p.discountPrice || p.price) >= filters.value.minPrice!
    )
  }
  if (filters.value.maxPrice) {
    result = result.filter(
      (p) => (p.discountPrice || p.price) <= filters.value.maxPrice!
    )
  }

  // Stock filter
  if (filters.value.inStock) {
    result = result.filter((p) => p.stock > 0)
  }

  // Discount filter
  if (filters.value.hasDiscount) {
    result = result.filter((p) => p.discountPrice)
  }

  // Sort
  switch (sortBy.value) {
    case 'price-asc':
      result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price))
      break
    case 'price-desc':
      result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price))
      break
    case 'newest':
    default:
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
  }

  return result
})

// Pagination
const currentPage = ref(1)
const itemsPerPage = 9

const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / itemsPerPage)
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredProducts.value.slice(start, start + itemsPerPage)
})

// Reset page when filters change
watch(filters, () => {
  currentPage.value = 1
}, { deep: true })

// Format price
const formatPrice = (price: number) => {
  return (
    new Intl.NumberFormat('fa-IR').format(price) +
    ' ' +
    ecommerce.value.currency
  )
}
</script>
