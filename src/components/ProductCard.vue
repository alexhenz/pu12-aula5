<template>
  <Card class="h-full rounded-2xl shadow-lg shadow-orange-900/10 transition-transform duration-300 hover:-translate-y-1">
    <template #header>
      <div v-if="product.imageUrl" class="overflow-hidden rounded-t-2xl">
        <img
          :src="product.imageUrl"
          :alt="`Imagem do produto ${product.name}`"
          class="h-40 w-full object-cover"
          loading="lazy"
        />
      </div>
      <div v-else class="flex h-40 w-full items-center justify-center rounded-t-2xl bg-gradient-to-br from-orange-100 to-amber-100 text-sm font-bold tracking-[0.2em] text-orange-500 dark:from-stone-800 dark:to-stone-700">SEM IMAGEM</div>
    </template>

    <template #title>
      <h3 class="font-heading text-lg text-stone-900 dark:text-stone-100">{{ product.name }}</h3>
    </template>

    <template #subtitle>
      <p class="text-sm text-stone-600 dark:text-stone-300">Categoria: {{ product.category.title }}</p>
    </template>

    <template #content>
      <div class="space-y-3">
        <p class="text-xl font-bold text-orange-700 dark:text-orange-300">R$ {{ product.price.toFixed(2) }}</p>
        <div class="flex flex-wrap gap-2">
          <Button label="Adicionar" icon="pi pi-shopping-cart" size="small" @click="emitAdd" />
          <router-link :to="{ name: 'product-details', params: { id: product.id } }">
            <Button label="Detalhes" icon="pi pi-eye" size="small" severity="secondary" outlined />
          </router-link>
        </div>
      </div>
    </template>
  </Card>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import Card from "primevue/card";
import Button from "primevue/button";
import { Product } from "../model/product.model";

export default defineComponent({
  name: "ProductCard",
  components: {
    Card,
    Button
  },
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true
    }
  },
  emits: ["add"],
  methods: {
    emitAdd(): void {
      this.$emit("add", this.product);
    }
  }
});
</script>
