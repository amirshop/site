<script setup lang="ts">
import type { Slider } from '~/models/slider.model'

interface Props {
  sliders: Slider[]
  autoplay?: boolean
  autoplayDelay?: number
}

const props = withDefaults(defineProps<Props>(), {
  autoplay: true,
  autoplayDelay: 5000
})

const currentIndex = ref(0)
let intervalId: ReturnType<typeof setInterval> | null = null

const currentSlider = computed(() => props.sliders[currentIndex.value])

const goTo = (index: number) => {
  currentIndex.value = index
  resetAutoplay()
}

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % props.sliders.length
}

const prev = () => {
  currentIndex.value =
    (currentIndex.value - 1 + props.sliders.length) % props.sliders.length
}

const startAutoplay = () => {
  if (props.autoplay && props.sliders.length > 1) {
    intervalId = setInterval(next, props.autoplayDelay)
  }
}

const stopAutoplay = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

const resetAutoplay = () => {
  stopAutoplay()
  startAutoplay()
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  stopAutoplay()
})

const getTextAlignClass = (align: string) => {
  switch (align) {
    case 'left':
      return 'items-start text-left'
    case 'right':
      return 'items-end text-right'
    default:
      return 'items-center text-center'
  }
}
</script>

<template>
  <div
    v-if="sliders.length > 0"
    class="hero-slider relative overflow-hidden rounded-2xl"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
  >
    <!-- Slides -->
    <div class="relative h-[400px] md:h-[500px] lg:h-[600px]">
      <transition-group name="fade" tag="div" class="h-full">
        <div
          v-for="(slider, index) in sliders"
          v-show="index === currentIndex"
          :key="slider.id"
          class="absolute inset-0"
        >
          <!-- Background Image -->
          <NuxtImg
            :src="slider.image"
            :alt="slider.title"
            class="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />

          <!-- Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          <!-- Content -->
          <div
            class="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24"
            :class="getTextAlignClass(slider.textAlign)"
          >
            <div class="max-w-2xl space-y-4">
              <!-- Subtitle -->
              <p
                v-if="slider.subtitle"
                class="text-sm md:text-base font-medium opacity-90"
                :style="{ color: slider.textColor || '#ffffff' }"
              >
                {{ slider.subtitle }}
              </p>

              <!-- Title -->
              <h2
                class="text-3xl md:text-4xl lg:text-5xl font-bold"
                :style="{ color: slider.textColor || '#ffffff' }"
              >
                {{ slider.title }}
              </h2>

              <!-- Description -->
              <p
                v-if="slider.description"
                class="text-base md:text-lg opacity-90 max-w-xl"
                :style="{ color: slider.textColor || '#ffffff' }"
              >
                {{ slider.description }}
              </p>

              <!-- Button -->
              <UButton
                v-if="slider.link && slider.buttonText"
                :to="slider.link"
                size="lg"
                :style="slider.buttonColor ? { backgroundColor: slider.buttonColor } : {}"
                class="mt-4"
              >
                {{ slider.buttonText }}
              </UButton>
            </div>
          </div>
        </div>
      </transition-group>
    </div>

    <!-- Navigation Arrows -->
    <template v-if="sliders.length > 1">
      <button
        class="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm transition-colors"
        aria-label="قبلی"
        @click="prev"
      >
        <UIcon name="i-lucide-chevron-left" class="w-6 h-6 text-white" />
      </button>
      <button
        class="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-sm transition-colors"
        aria-label="بعدی"
        @click="next"
      >
        <UIcon name="i-lucide-chevron-right" class="w-6 h-6 text-white" />
      </button>
    </template>

    <!-- Dots -->
    <div
      v-if="sliders.length > 1"
      class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2"
    >
      <button
        v-for="(slider, index) in sliders"
        :key="slider.id"
        class="w-3 h-3 rounded-full transition-all"
        :class="
          index === currentIndex
            ? 'bg-white w-8'
            : 'bg-white/50 hover:bg-white/75'
        "
        :aria-label="`اسلاید ${index + 1}`"
        @click="goTo(index)"
      />
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

