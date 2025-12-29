<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: 'صفحه اصلی',
    icon: 'i-lucide-home',
    to: '/'
  },
  {
    label: 'محصولات',
    icon: 'i-lucide-calendar-check',
    to: '/products'
  },

  {
    label: 'تماس با ما',
    icon: 'i-lucide-phone',
    to: '/contact-us'
  }
]);
</script>
<template>
  <UHeader>
    <template #title>
      <AppLogo class="h-8 w-auto fill-primary" />
      <span class="text-xl font-semibold text-primary hidden md:block">
        فروشگاه آنلاین
      </span>
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <UColorModeButton class="cursor-pointer" />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>
