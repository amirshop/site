<script setup lang="ts">
import type { Slider } from '~/models/slider.model'

interface Props {
  sliders: Slider[]
}

defineProps<Props>()
</script>

<template>
  <div v-if="sliders.length > 0" class="banner-grid">
    <UCarousel
      v-slot="{ item }"
      loop
      arrows
      :autoplay="{ delay: 4000 }"
      wheel-gestures
      :prev="{ variant: 'solid', color: 'neutral' }"
      :next="{ variant: 'solid', color: 'neutral' }"
      :items="sliders"
      :ui="{
        item: 'basis-full md:basis-1/2 lg:basis-1/3',
        container: 'gap-4'
      }"
    >
      <NuxtLink
        :to="item.link || '#'"
        class="block relative overflow-hidden rounded-xl group"
      >
        <NuxtImg
          :src="item.image"
          :alt="item.title"
          class="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div class="absolute bottom-4 right-4 left-4">
          <h3
            class="text-lg font-bold text-white"
            :style="item.textColor ? { color: item.textColor } : {}"
          >
            {{ item.title }}
          </h3>
          <p
            v-if="item.subtitle"
            class="text-sm text-white/80 mt-1"
          >
            {{ item.subtitle }}
          </p>
        </div>
      </NuxtLink>
    </UCarousel>
  </div>
</template>

