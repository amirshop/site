<template>
  <UPage :ui="{ root: 'w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' }">
    <!-- Hero Section -->
    <UPageHero
      title="تماس با ما"
      description="ما اینجا هستیم تا به شما کمک کنیم. سوالات، پیشنهادات و نظرات خود را با ما در میان بگذارید."
      :ui="{ container: 'text-center' }"
    >
      <template #links>
        <UButton
          to="#contact-form"
          color="primary"
          size="lg"
          trailing-icon="i-lucide-arrow-down"
        >
          ارسال پیام
        </UButton>
        <UButton
          href="tel:09198881400"
          variant="outline"
          size="lg"
          leading-icon="i-lucide-phone"
        >
          تماس مستقیم
        </UButton>
      </template>
    </UPageHero>

    <USeparator />

    <!-- Alert Banner -->
    <UAlert
      color="primary"
      variant="subtle"
      icon="i-lucide-info"
      title="زمان پاسخگویی"
      description="ما معمولاً در کمتر از 24 ساعت به پیام‌های شما پاسخ می‌دهیم"
      class="my-8"
    />

    <!-- Contact Methods with PageFeature -->
    <UPageSection
      title="روش‌های ارتباط با ما"
      description="از طریق روش‌های مختلف می‌توانید با ما در ارتباط باشید"
      :features="contactFeatures"
    />

    <USeparator />

    <!-- Contact Info Cards with PageGrid -->
    <UPageSection title="اطلاعات تماس" description="جزئیات تماس ما">
      <UPageGrid
        :ui="{ grid: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' }"
      >
        <UCard
          v-for="(contact, index) in contactInfo"
          :key="index"
          :ui="{ body: 'p-6' }"
        >
          <div class="flex flex-col items-center text-center gap-4">
            <div
              class="w-16 h-16 rounded-full flex items-center justify-center"
              :class="contact.colorClass"
            >
              <UIcon :name="contact.icon" class="w-8 h-8" />
            </div>
            <div>
              <h3 class="text-lg font-semibold mb-2">{{ contact.title }}</h3>
              <p class="text-gray-600 dark:text-gray-400 mb-3">
                {{ contact.description }}
              </p>
              <div class="flex flex-col gap-2">
                <UBadge
                  v-if="contact.badge"
                  :color="contact.badgeColor"
                  variant="subtle"
                  size="sm"
                  block
                >
                  {{ contact.badge }}
                </UBadge>
                <UButton
                  :href="contact.link"
                  :variant="contact.buttonVariant"
                  :color="contact.buttonColor"
                  size="sm"
                  block
                  :leading-icon="contact.icon"
                >
                  {{ contact.buttonText }}
                </UButton>
              </div>
            </div>
          </div>
        </UCard>
      </UPageGrid>
    </UPageSection>

    <USeparator />

    <!-- Working Hours Timeline -->
    <UPageSection
      title="ساعات کاری"
      description="ما در ساعات زیر در خدمت شما هستیم"
      :ui="{ container: 'w-full max-w-2xl mx-auto' }"
    >
      <UTimeline :items="workingHours" orientation="horizontal" />
    </UPageSection>

    <USeparator />

    <!-- Contact Form -->
    <UPageSection
      id="contact-form"
      title="فرم تماس"
      description="پیام خود را برای ما ارسال کنید"
      :ui="{ container: 'w-full max-w-2xl mx-auto' }"
    >
      <UCard>
        <UForm
          :schema="formSchema"
          :state="formState"
          class="space-y-6"
          @submit="onSubmit"
        >
          <UFormField label="نام و نام خانوادگی" name="name" required>
            <UInput
              v-model="formState.name"
              placeholder="نام و نام خانوادگی"
              size="lg"
              class="w-full"
            >
              <template #leading>
                <UIcon name="i-lucide-user" />
              </template>
            </UInput>
          </UFormField>

          <UFormField label="ایمیل" name="email" required>
            <UInput
              v-model="formState.email"
              type="email"
              placeholder="example@email.com"
              size="lg"
              class="w-full"
            >
              <template #leading>
                <UIcon name="i-lucide-mail" />
              </template>
            </UInput>
          </UFormField>

          <UFormField label="شماره تماس" name="phone">
            <UInput
              v-model="formState.phone"
              type="tel"
              placeholder="09123456789"
              size="lg"
              class="w-full"
            >
              <template #leading>
                <UIcon name="i-lucide-phone" />
              </template>
            </UInput>
          </UFormField>

          <UFormField label="موضوع" name="subject" required>
            <USelect
              v-model="formState.subject"
              :options="subjectOptions"
              placeholder="انتخاب موضوع"
              size="lg"
              class="w-full"
            >
              <template #leading>
                <UIcon name="i-lucide-tag" />
              </template>
            </USelect>
          </UFormField>

          <UFormField label="پیام" name="message" required>
            <UTextarea
              v-model="formState.message"
              placeholder="پیام خود را اینجا بنویسید..."
              :rows="6"
              size="lg"
              class="w-full"
            />
          </UFormField>

          <UFormField name="terms">
            <UCheckbox
              v-model="formState.terms"
              label="با قوانین و مقررات موافقم"
              class="w-full"
            />
          </UFormField>

          <div class="flex gap-3">
            <UButton
              type="submit"
              color="primary"
              size="lg"
              block
              :loading="isSubmitting"
              trailing-icon="i-lucide-send"
            >
              ارسال پیام
            </UButton>
            <UButton
              block
              type="button"
              variant="outline"
              size="lg"
              @click="resetForm"
            >
              پاک کردن
            </UButton>
          </div>
        </UForm>
      </UCard>
    </UPageSection>

    <USeparator />

    <!-- Process Timeline -->
    <UPageSection
      title="فرآیند پاسخگویی"
      description="بعد از ارسال پیام، این مراحل را طی می‌کنیم"
    >
      <UTimeline :items="processSteps" />
    </UPageSection>

    <USeparator />

    <!-- CTA Section -->
    <UPageCTA
      title="آماده شروع هستید؟"
      description="اگر سوال فوری دارید، مستقیماً با ما تماس بگیرید"
      :links="[
        {
          label: 'تماس تلفنی',
          to: 'tel:09198881400',
          color: 'primary',
          variant: 'solid',
          size: 'lg'
        },
        {
          label: 'ارسال ایمیل',
          to: 'mailto:maghami.a1987@gmail.com',
          color: 'neutral',
          variant: 'outline',
          size: 'lg'
        }
      ]"
    />
  </UPage>
</template>

<script setup lang="ts">
import * as z from 'zod';
import type { FormSubmitEvent } from '@nuxt/ui';

definePageMeta({
  layout: 'landing'
});

const toast = useToast();
const isSubmitting = ref(false);

// Contact Features
const contactFeatures = [
  {
    icon: 'i-lucide-phone',
    title: 'تماس تلفنی',
    description: 'برای پشتیبانی فوری با ما تماس بگیرید'
  },
  {
    icon: 'i-lucide-mail',
    title: 'ایمیل',
    description: 'پیام خود را از طریق ایمیل ارسال کنید'
  },
  {
    icon: 'i-lucide-message-square',
    title: 'فرم تماس',
    description: 'از طریق فرم تماس با ما در ارتباط باشید'
  }
];

// Contact Info
const contactInfo = [
  {
    icon: 'i-lucide-phone',
    title: 'تلفن تماس',
    description: 'برای تماس مستقیم با ما',
    link: 'tel:09198881400',
    buttonText: '09198881400',
    buttonVariant: 'solid' as const,
    buttonColor: 'primary' as const,
    badge: 'پاسخ فوری',
    badgeColor: 'success' as const,
    colorClass:
      'bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400'
  },
  {
    icon: 'i-lucide-mail',
    title: 'ایمیل',
    description: 'ارسال پیام از طریق ایمیل',
    link: 'mailto:maghami.a1987@gmail.com',
    buttonText: 'ارسال ایمیل',
    buttonVariant: 'outline' as const,
    buttonColor: 'primary' as const,
    badge: 'پاسخ در 24 ساعت',
    badgeColor: 'info' as const,
    colorClass: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
  },
  {
    icon: 'i-lucide-clock',
    title: 'ساعات کاری',
    description: 'شنبه تا پنج‌شنبه',
    link: '#',
    buttonText: '9:00 - 18:00',
    buttonVariant: 'subtle' as const,
    buttonColor: 'neutral' as const,
    badge: 'آنلاین',
    badgeColor: 'success' as const,
    colorClass:
      'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
  }
];

// Working Hours Timeline
const workingHours = [
  {
    label: 'شنبه تا چهارشنبه',
    content: '9:00 صبح تا 6:00 عصر',
    icon: 'i-lucide-calendar'
  },
  {
    label: 'پنج‌شنبه',
    content: '9:00 صبح تا 1:00 بعدازظهر',
    icon: 'i-lucide-calendar-days'
  },
  {
    label: 'جمعه',
    content: 'تعطیل',
    icon: 'i-lucide-calendar-x',
    color: 'error' as const
  }
];

// Process Steps Timeline
const processSteps = [
  {
    label: 'ارسال پیام',
    content: 'پیام شما توسط تیم ما دریافت می‌شود',
    icon: 'i-lucide-send',
    color: 'primary' as const
  },
  {
    label: 'بررسی',
    content: 'پیام شما در کمتر از 2 ساعت بررسی می‌شود',
    icon: 'i-lucide-search',
    color: 'info' as const
  },
  {
    label: 'پاسخ',
    content: 'در کمتر از 24 ساعت به شما پاسخ داده می‌شود',
    icon: 'i-lucide-message-circle',
    color: 'success' as const
  }
];

// Form Schema
const formSchema = z.object({
  name: z.string().min(2, 'نام باید حداقل 2 کاراکتر باشد'),
  email: z.string().email('ایمیل معتبر نیست'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'لطفاً موضوع را انتخاب کنید'),
  message: z.string().min(10, 'پیام باید حداقل 10 کاراکتر باشد'),
  terms: z.boolean().refine((val) => val === true, 'باید با قوانین موافقت کنید')
});

type FormSchema = z.output<typeof formSchema>;

const formState = reactive<Partial<FormSchema>>({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  terms: false
});

const subjectOptions = [
  { label: 'پشتیبانی', value: 'support' },
  { label: 'فروش', value: 'sales' },
  { label: 'همکاری', value: 'partnership' },
  { label: 'سایر', value: 'other' }
];

async function onSubmit(_event: FormSubmitEvent<FormSchema>) {
  isSubmitting.value = true;

  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500));

  toast.add({
    title: 'پیام با موفقیت ارسال شد',
    description: 'ما در اسرع وقت به شما پاسخ خواهیم داد',
    color: 'success',
    icon: 'i-lucide-check-circle'
  });

  resetForm();
  isSubmitting.value = false;
}

function resetForm() {
  formState.name = '';
  formState.email = '';
  formState.phone = '';
  formState.subject = '';
  formState.message = '';
  formState.terms = false;
}
</script>
