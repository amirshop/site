<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { headerNavItems } = useMenus()
const { siteName, header } = useSettings()

// Fallback static menu items if API fails
const fallbackItems: NavigationMenuItem[] = [
  {
    label: 'صفحه اصلی',
    icon: 'i-lucide-home',
    to: '/'
  },
  {
    label: 'محصولات',
    icon: 'i-lucide-shopping-bag',
    to: '/products'
  },
  {
    label: 'تماس با ما',
    icon: 'i-lucide-phone',
    to: '/contact-us'
  }
]

const menuItems = computed<NavigationMenuItem[]>(() => {
  if (headerNavItems.value.length > 0) {
    return headerNavItems.value as NavigationMenuItem[]
  }
  return fallbackItems
})

const cartCount = ref(0) // TODO: Connect to cart store
</script>

<template>
  <div>
    <!-- Top Bar -->
    <div
      v-if="header.topBarEnabled && header.topBarText"
      class="bg-primary text-primary-foreground text-center py-2 text-sm"
      :style="header.topBarBgColor ? { backgroundColor: header.topBarBgColor } : {}"
    >
      {{ header.topBarText }}
    </div>

    <UHeader :class="{ 'sticky top-0 z-50': header.sticky }">
      <template #title>
        <AppLogo class="h-8 w-auto fill-primary" />
        <span class="text-xl font-semibold text-primary hidden md:block">
          {{ siteName }}
        </span>
      </template>

      <UNavigationMenu :items="menuItems" />

      <template #right>
        <div class="flex items-center gap-2">
          <!-- Search Button -->
          <UButton
            v-if="header.showSearch"
            icon="i-lucide-search"
            color="neutral"
            variant="ghost"
            class="cursor-pointer"
            aria-label="جستجو"
          />

          <!-- Cart Button -->
          <UButton
            v-if="header.showCart"
            icon="i-lucide-shopping-cart"
            color="neutral"
            variant="ghost"
            class="cursor-pointer relative"
            to="/cart"
            aria-label="سبد خرید"
          >
            <template #trailing>
              <UBadge
                v-if="cartCount > 0"
                :label="cartCount.toString()"
                color="error"
                size="xs"
                class="absolute -top-1 -right-1"
              />
            </template>
          </UButton>

          <!-- Color Mode Toggle -->
          <UColorModeButton class="cursor-pointer" />
        </div>
      </template>

      <template #body>
        <UNavigationMenu
          :items="menuItems"
          orientation="vertical"
          class="-mx-2.5"
        />
      </template>
    </UHeader>
  </div>
</template>
