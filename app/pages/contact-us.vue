<template>
  <UPage>
    <UPageHero
      title="تماس با ما"
      description="سوالی دارید؟ ما اینجا هستیم تا به شما کمک کنیم"
    />

    <UPageSection>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Contact Form -->
        <div>
          <UCard>
            <template #header>
              <h3 class="text-xl font-bold">ارسال پیام</h3>
              <p class="text-muted text-sm mt-1">
                فرم زیر را پر کنید، در اسرع وقت با شما تماس می‌گیریم
              </p>
            </template>

            <form class="space-y-4" @submit.prevent="handleSubmit">
              <UFormField label="نام و نام خانوادگی" required>
                <UInput v-model="form.name" placeholder="نام خود را وارد کنید" />
              </UFormField>

              <UFormField label="ایمیل" required>
                <UInput
                  v-model="form.email"
                  type="email"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </UFormField>

              <UFormField label="شماره تماس">
                <UInput
                  v-model="form.phone"
                  type="tel"
                  placeholder="09121234567"
                  dir="ltr"
                />
              </UFormField>

              <UFormField label="موضوع" required>
                <USelect
                  v-model="form.subject"
                  :items="subjectOptions"
                  placeholder="موضوع پیام را انتخاب کنید"
                />
              </UFormField>

              <UFormField label="پیام" required>
                <UTextarea
                  v-model="form.message"
                  placeholder="پیام خود را بنویسید..."
                  :rows="5"
                />
              </UFormField>

              <UButton type="submit" block size="lg" :loading="isSubmitting">
                ارسال پیام
              </UButton>
            </form>
          </UCard>
        </div>

        <!-- Contact Info -->
        <div class="space-y-6">
          <!-- Info Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <UCard v-if="contact.phone">
              <div class="flex items-center gap-4">
                <div class="p-3 bg-primary/10 rounded-lg">
                  <UIcon name="i-lucide-phone" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p class="text-sm text-muted">تلفن</p>
                  <a
                    :href="`tel:${contact.phone}`"
                    class="font-medium hover:text-primary"
                    dir="ltr"
                  >
                    {{ contact.phone }}
                  </a>
                </div>
              </div>
            </UCard>

            <UCard v-if="contact.mobile">
              <div class="flex items-center gap-4">
                <div class="p-3 bg-primary/10 rounded-lg">
                  <UIcon name="i-lucide-smartphone" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p class="text-sm text-muted">موبایل</p>
                  <a
                    :href="`tel:${contact.mobile}`"
                    class="font-medium hover:text-primary"
                    dir="ltr"
                  >
                    {{ contact.mobile }}
                  </a>
                </div>
              </div>
            </UCard>

            <UCard v-if="contact.email">
              <div class="flex items-center gap-4">
                <div class="p-3 bg-primary/10 rounded-lg">
                  <UIcon name="i-lucide-mail" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p class="text-sm text-muted">ایمیل</p>
                  <a
                    :href="`mailto:${contact.email}`"
                    class="font-medium hover:text-primary"
                    dir="ltr"
                  >
                    {{ contact.email }}
                  </a>
                </div>
              </div>
            </UCard>

            <UCard v-if="workingHours">
              <div class="flex items-center gap-4">
                <div class="p-3 bg-primary/10 rounded-lg">
                  <UIcon name="i-lucide-clock" class="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p class="text-sm text-muted">ساعت کاری</p>
                  <p class="font-medium whitespace-pre-line text-sm">
                    {{ workingHours }}
                  </p>
                </div>
              </div>
            </UCard>
          </div>

          <!-- Address -->
          <UCard v-if="fullAddress">
            <div class="flex gap-4">
              <div class="p-3 bg-primary/10 rounded-lg h-fit">
                <UIcon name="i-lucide-map-pin" class="w-6 h-6 text-primary" />
              </div>
              <div>
                <p class="text-sm text-muted mb-1">آدرس</p>
                <p class="font-medium">{{ fullAddress }}</p>
              </div>
            </div>
          </UCard>

          <!-- Social Links -->
          <UCard v-if="socialLinks.length > 0">
            <h4 class="font-medium mb-4">ما را در شبکه‌های اجتماعی دنبال کنید</h4>
            <div class="flex gap-3">
              <UButton
                v-for="item in socialLinks"
                :key="item.label"
                :icon="item.icon"
                color="neutral"
                variant="soft"
                :to="item.to"
                :aria-label="item.label"
                size="lg"
                target="_blank"
              />
            </div>
          </UCard>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'landing'
})

useSeoMeta({
  title: 'تماس با ما'
})

const { contact, social, workingHours } = useSettings()

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)

const subjectOptions = [
  { value: 'general', label: 'سوال عمومی' },
  { value: 'order', label: 'پیگیری سفارش' },
  { value: 'return', label: 'مرجوعی کالا' },
  { value: 'complaint', label: 'شکایت' },
  { value: 'suggestion', label: 'پیشنهاد' },
  { value: 'partnership', label: 'همکاری' }
]

const fullAddress = computed(() => {
  const parts = [
    contact.value.address,
    contact.value.city,
    contact.value.province
  ].filter(Boolean)
  return parts.join('، ')
})

const socialLinks = computed(() => {
  const links = []

  if (social.value.instagram) {
    links.push({
      icon: 'i-simple-icons-instagram',
      label: 'اینستاگرام',
      to: social.value.instagram
    })
  }

  if (social.value.telegram) {
    links.push({
      icon: 'i-simple-icons-telegram',
      label: 'تلگرام',
      to: social.value.telegram
    })
  }

  if (social.value.whatsapp) {
    links.push({
      icon: 'i-simple-icons-whatsapp',
      label: 'واتساپ',
      to: social.value.whatsapp
    })
  }

  if (social.value.twitter) {
    links.push({
      icon: 'i-simple-icons-x',
      label: 'توییتر',
      to: social.value.twitter
    })
  }

  if (social.value.youtube) {
    links.push({
      icon: 'i-simple-icons-youtube',
      label: 'یوتیوب',
      to: social.value.youtube
    })
  }

  return links
})

const handleSubmit = async () => {
  isSubmitting.value = true

  try {
    // TODO: Implement contact form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Reset form
    form.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }

    // Show success message
    const toast = useToast()
    toast.add({
      title: 'پیام شما ارسال شد',
      description: 'به زودی با شما تماس خواهیم گرفت',
      color: 'success'
    })
  } catch {
    const toast = useToast()
    toast.add({
      title: 'خطا در ارسال پیام',
      description: 'لطفاً دوباره تلاش کنید',
      color: 'error'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>
