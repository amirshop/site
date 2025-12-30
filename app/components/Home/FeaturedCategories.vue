<script setup lang="ts">
const { fetchRootCategories } = useCategories()

const categories = ref<Awaited<ReturnType<typeof fetchRootCategories>>>([])

onMounted(async () => {
  categories.value = await fetchRootCategories()
})

// Fallback categories if API fails
const fallbackCategories = [
  { id: '1', name: 'موبایل', slug: 'mobile', icon: 'i-lucide-smartphone' },
  { id: '2', name: 'لپ‌تاپ', slug: 'laptop', icon: 'i-lucide-laptop' },
  { id: '3', name: 'لوازم جانبی', slug: 'accessories', icon: 'i-lucide-headphones' },
  { id: '4', name: 'پوشاک', slug: 'clothing', icon: 'i-lucide-shirt' },
  { id: '5', name: 'خانه و آشپزخانه', slug: 'home', icon: 'i-lucide-home' },
  { id: '6', name: 'ورزشی', slug: 'sports', icon: 'i-lucide-dumbbell' }
]

const displayCategories = computed(() => {
  return categories.value.length > 0
    ? categories.value.slice(0, 6)
    : fallbackCategories
})

const getCategoryIcon = (cat: (typeof displayCategories.value)[0]) => {
  if ('icon' in cat && cat.icon) return cat.icon
  return 'i-lucide-folder'
}
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
    <NuxtLink
      v-for="category in displayCategories"
      :key="category.id"
      :to="`/categories/${category.slug}`"
      class="group flex flex-col items-center gap-3 p-6 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors"
    >
      <div
        class="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
      >
        <UIcon
          :name="getCategoryIcon(category)"
          class="w-8 h-8 text-primary"
        />
      </div>
      <span class="font-medium text-center">{{ category.name }}</span>
    </NuxtLink>
  </div>
</template>

