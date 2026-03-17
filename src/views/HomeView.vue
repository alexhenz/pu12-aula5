<template>
  <section>
    <div class="mb-4 flex items-center justify-between gap-3">
      <h2 class="font-heading text-2xl text-stone-900">Vitrine</h2>
      <Tag severity="warning" rounded :value="`${productsCatalog.length} produtos`" />
    </div>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      <ProductCard
        v-for="product in productsCatalog"
        :key="product.id"
        :product="product"
        @add="addToCart(product.id)"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import Tag from "primevue/tag";
import ProductCard from "../components/ProductCard.vue";
import { productsCatalog } from "../data/catalog";
import { useCartStore } from "../stores/cart.store";

const { addToCart } = useCartStore();
</script>
