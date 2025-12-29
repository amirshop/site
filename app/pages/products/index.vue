<template>
  <UPage
    :ui="{ root: 'w-full max-w-7xl mx-auto mx-auto px-4 sm:px-6 lg:px-8' }"
  >
    <template #left>
      <UPageAside>
        <UForm
          :schema="schema"
          :state="state"
          class="space-y-4"
          @submit="onApplyFilters"
        >
          <UFormField label="جستجوی محصول" name="search">
            <UInput v-model="state.search" />
          </UFormField>

          <UFormField label="دسته بندی" name="category">
            <USelect
              v-model="state.category"
              :items="categories"
              placeholder="انتخاب دسته بندی"
              class="w-full"
            />
          </UFormField>
          <UFormField label="برند" name="brand">
            <USelect
              v-model="state.brand"
              :items="brands"
              placeholder="انتخاب برند"
              class="w-full"
            />
          </UFormField>
          <UFormField label="قیمت" name="prices">
            <USlider
              v-model="state.prices"
              :min="0"
              :max="1000000"
              :min-steps-between-thumbs="10"
            />
          </UFormField>
          <USeparator />
          <div class="flex gap-2">
            <UButton type="submit" block variant="solid" color="primary">
              اعمال فیلتر
            </UButton>
            <UButton
              type="button"
              block
              variant="subtle"
              color="neutral"
              @click="onResetFilters"
            >
              بازنشانی
            </UButton>
          </div>
        </UForm>
      </UPageAside>
    </template>
    <template #default>
      <UContainer>
        <h1 class="mb-12">محصولات</h1>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <template v-for="product in data" :key="product.id">
            <UPageCard
              :title="product.name"
              :description="product.description"
              reverse
              :ui="{
                container: ' sm:p-0 p-0',
                root: 'overflow-hidden',
                wrapper: 'p-2'
              }"
            >
              <img
                :src="`${API_BASE}/${product.image}`"
                :alt="product.name"
                :title="product.name"
                class="w-full"
              />
            </UPageCard>
          </template>
        </div>
      </UContainer>
    </template>
  </UPage>
</template>

<script setup lang="ts">
import { useProduct } from '~/composables/useProduct';
import * as z from 'zod';
import type { FormSubmitEvent } from '@nuxt/ui';
const API_BASE = 'http://localhost:5000';
definePageMeta({
  layout: 'products'
});
const products = useProduct();
const { data } = await products.getProducts();

const categories = ref([
  { label: 'دسته بندی 1', value: 'دسته بندی 1' },
  { label: 'دسته بندی 2', value: 'دسته بندی 2' }
]);
const brands = ref([
  { label: 'برند 1', value: 'برند 1' },
  { label: 'برند 2', value: 'برند 2' }
]);

const schema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  brand: z.string().optional(),
  prices: z
    .array(z.number())
    .min(2, 'قیمت الزامی است')
    .max(2, 'قیمت الزامی است')
});

type Schema = z.output<typeof schema>;

const state = reactive<Partial<Schema>>({
  search: '',
  category: '',
  brand: '',
  prices: [0, 1000000]
});

const toast = useToast();
async function onApplyFilters(event: FormSubmitEvent<Schema>) {
  toast.add({
    title: 'Success',
    description: 'The form has been submitted.',
    color: 'success'
  });
  console.log(event.data);
}
const onResetFilters = () => {
  console.log('onResetFilters');
};
</script>
