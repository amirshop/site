<script setup lang="ts">
const { footerNavItems } = useMenus()
const { siteName, siteSlogan, contact, social, footer, workingHours } =
  useSettings()

// Fallback quick links
const fallbackLinks = [
  { label: 'صفحه اصلی', to: '/' },
  { label: 'محصولات', to: '/products' },
  { label: 'تماس با ما', to: '/contact-us' }
]

const quickLinks = computed(() => {
  if (footerNavItems.value.length > 0) {
    return footerNavItems.value
  }
  return fallbackLinks
})

const socialLinks = computed(() => {
  const links = []

  if (social.value.instagram) {
    links.push({
      icon: 'i-simple-icons-instagram',
      label: 'Instagram',
      to: social.value.instagram,
      ariaLabel: 'اینستاگرام'
    })
  }

  if (social.value.telegram) {
    links.push({
      icon: 'i-simple-icons-telegram',
      label: 'Telegram',
      to: social.value.telegram,
      ariaLabel: 'تلگرام'
    })
  }

  if (social.value.whatsapp) {
    links.push({
      icon: 'i-simple-icons-whatsapp',
      label: 'WhatsApp',
      to: social.value.whatsapp,
      ariaLabel: 'واتساپ'
    })
  }

  if (social.value.twitter) {
    links.push({
      icon: 'i-simple-icons-x',
      label: 'Twitter',
      to: social.value.twitter,
      ariaLabel: 'توییتر'
    })
  }

  if (social.value.youtube) {
    links.push({
      icon: 'i-simple-icons-youtube',
      label: 'YouTube',
      to: social.value.youtube,
      ariaLabel: 'یوتیوب'
    })
  }

  if (social.value.linkedin) {
    links.push({
      icon: 'i-simple-icons-linkedin',
      label: 'LinkedIn',
      to: social.value.linkedin,
      ariaLabel: 'لینکدین'
    })
  }

  return links
})

const contactInfo = computed(() => ({
  phone: contact.value.phone || contact.value.mobile,
  email: contact.value.email,
  address: [
    contact.value.address,
    contact.value.city,
    contact.value.province
  ]
    .filter(Boolean)
    .join('، ')
}))
</script>

<template>
  <UFooter class="border-t border-gray-200 pb-0" :ui="{ bottom: 'py-2 lg:py-2' }">
    <template #left>
      <div class="space-y-6">
        <!-- Logo & Description -->
        <div>
          <AppLogo class="h-6 w-auto mb-3" />
          <p class="text-sm text-muted max-w-xs">
            {{ footer.about || siteSlogan || siteName }}
          </p>
        </div>

        <div class="space-y-4">
          <!-- Quick Links -->
          <div>
            <h3 class="font-semibold text-sm mb-3">لینک‌های سریع</h3>
            <UNavigationMenu
              :items="quickLinks"
              variant="link"
              class="flex-col items-start gap-2"
            />
          </div>

          <!-- Contact Info -->
          <div
            v-if="footer.showContact"
            class="flex flex-col gap-2 text-sm"
          >
            <a
              v-if="contactInfo.phone"
              :href="`tel:${contactInfo.phone}`"
              class="text-muted hover:text-primary transition-colors flex items-center gap-2"
            >
              <UIcon name="i-lucide-phone" class="w-4 h-4" />
              {{ contactInfo.phone }}
            </a>
            <a
              v-if="contactInfo.email"
              :href="`mailto:${contactInfo.email}`"
              class="text-muted hover:text-primary transition-colors flex items-center gap-2"
            >
              <UIcon name="i-lucide-mail" class="w-4 h-4" />
              {{ contactInfo.email }}
            </a>
            <div v-if="contactInfo.address" class="text-muted flex items-start gap-2">
              <UIcon name="i-lucide-map-pin" class="w-4 h-4 mt-0.5 shrink-0" />
              <span>{{ contactInfo.address }}</span>
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #right>
      <div class="space-y-6">
        <!-- Social Links -->
        <div v-if="footer.showSocial && socialLinks.length > 0">
          <h3 class="font-semibold text-sm mb-3">دنبال کنید</h3>
          <div class="flex gap-2">
            <UButton
              v-for="item in socialLinks"
              :key="item.label"
              :icon="item.icon"
              color="neutral"
              variant="ghost"
              :to="item.to"
              :aria-label="item.ariaLabel"
              size="sm"
              target="_blank"
            />
          </div>
        </div>

        <!-- Working Hours -->
        <div v-if="workingHours" class="text-sm text-muted">
          <h3 class="font-semibold text-sm mb-3 text-foreground">ساعت کاری</h3>
          <p class="whitespace-pre-line">{{ workingHours }}</p>
        </div>

        <!-- Newsletter -->
        <div v-if="footer.showNewsletter" class="max-w-sm">
          <h3 class="font-semibold text-sm mb-2 text-foreground">
            {{ footer.newsletterTitle || 'عضویت در خبرنامه' }}
          </h3>
          <p v-if="footer.newsletterDescription" class="text-sm text-muted mb-3">
            {{ footer.newsletterDescription }}
          </p>
          <div class="flex gap-2">
            <UInput
              placeholder="ایمیل خود را وارد کنید"
              type="email"
              class="flex-1"
            />
            <UButton color="primary">عضویت</UButton>
          </div>
        </div>
      </div>
    </template>

    <template #bottom>
      <UContainer class="border-t border-gray-200 pt-2">
        <div
          class="w-full flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p class="text-muted text-sm">
            {{ footer.copyright || `تمامی حقوق محفوظ است. ${new Date().getFullYear()}` }}
          </p>
          <div class="flex gap-4 text-sm text-muted">
            <a href="/terms" class="hover:text-primary transition-colors">
              قوانین و مقررات
            </a>
            <a href="/privacy" class="hover:text-primary transition-colors">
              حریم خصوصی
            </a>
          </div>
        </div>
      </UContainer>
    </template>
  </UFooter>
</template>
