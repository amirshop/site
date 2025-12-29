<template>
  <UApp :locale="fa_ir" dir="rtl" :toaster="{ position: 'top-center' }">
    <NuxtRouteAnnouncer />
    <transition name="fade">
      <div
        v-if="isLoading"
        class="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-900"
      >
        <div class="flex flex-col items-center gap-2">
          <span class="loader"></span>
        </div>
      </div>
    </transition>
    <div v-show="!isLoading">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </div>
  </UApp>
</template>
<script setup lang="ts">
import { fa_ir } from '@nuxt/ui/locale';
const isLoading = ref(true);

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false;
  }, 800);
});
</script>
