<template>
  <UPage>
    <UPageSection
      title="محصولات جدید"
      description="به صفحه اصلی ما خوش آمدید. ما بهترین محصولات را برای شما جمع آوری کرده ایم."
      :features="[
        {
          icon: 'i-lucide-shopping-cart',
          title: 'محصولات جدید',
          description: 'ما بهترین محصولات را برای شما جمع آوری کرده ایم.'
        },
        {
          icon: 'i-lucide-shopping-cart',
          title: 'محصولات پرفروش',
          description: 'ما بهترین محصولات را برای شما جمع آوری کرده ایم.'
        },
        {
          icon: 'i-lucide-shopping-cart',
          title: 'محصولات پرفروش',
          description: 'ما بهترین محصولات را برای شما جمع آوری کرده ایم.'
        }
      ]"
    >
    </UPageSection>

    <USeparator />
    <UPageSection title="تصاویر جدید" description="تصاویر جدید ما">
      <UCarousel
        v-slot="{ item }"
        loop
        arrows
        :autoplay="{ delay: 2000 }"
        wheel-gestures
        :prev="{ variant: 'solid' }"
        :next="{ variant: 'solid' }"
        :items="items"
        :ui="{
          item: 'basis-1/3  w-full h-full object-cover',
          prev: 'sm:-tart-8',
          next: 'sm:-end-8',
          container: 'ms-0'
        }"
      >
        <img :src="item"  />
      </UCarousel>
    </UPageSection>

    <USeparator />
  </UPage>
</template>
<script setup lang="ts">
definePageMeta({
  layout: 'landing'
});
const items = [
  'https://picsum.photos/640/440?random=1',
  'https://picsum.photos/640/440?random=2',
  'https://picsum.photos/640/440?random=3',
  'https://picsum.photos/640/440?random=4',
  'https://picsum.photos/640/440?random=5',
  'https://picsum.photos/640/440?random=6'
];
</script>
