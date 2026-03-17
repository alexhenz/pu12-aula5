<template>
  <section>
    <Card v-if="product" class="rounded-2xl shadow-xl shadow-stone-900/10">
      <template #content>
        <div class="grid gap-6 md:grid-cols-[260px,1fr]">
          <img
            v-if="product.imageUrl"
            :src="product.imageUrl"
            :alt="`Imagem de ${product.name}`"
            class="h-60 w-full rounded-xl object-cover"
          />
          <div v-else class="flex h-60 w-full items-center justify-center rounded-xl bg-orange-100 text-sm font-bold text-orange-700">
            SEM IMAGEM
          </div>

          <div>
            <p class="text-xs uppercase tracking-[0.15em] text-orange-700">{{ product.category.title }}</p>
            <h2 class="mt-2 font-heading text-3xl text-stone-900">{{ product.name }}</h2>
            <p class="mt-3 text-lg font-semibold text-orange-700">R$ {{ product.price.toFixed(2) }}</p>

            <div class="mt-6 flex flex-wrap gap-3">
              <Button label="Adicionar no Carrinho" icon="pi pi-cart-plus" @click="addToCart(product.id)" />
              <router-link :to="{ name: 'home' }">
                <Button label="Voltar" severity="secondary" outlined icon="pi pi-arrow-left" />
              </router-link>
            </div>
          </div>
        </div>
      </template>
    </Card>

    <Card v-else class="rounded-2xl border border-dashed border-orange-300">
      <template #content>
        <p class="text-stone-700">Produto nao encontrado.</p>
        <router-link :to="{ name: 'home' }" class="mt-3 inline-block">
          <Button label="Voltar para Home" icon="pi pi-home" outlined />
        </router-link>
      </template>
    </Card>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import Button from "primevue/button";
import Card from "primevue/card";
import { productsCatalog } from "../data/catalog";
import { useCartStore } from "../stores/cart.store";

const route = useRoute();
const { addToCart } = useCartStore();

const product = computed(() => productsCatalog.find((item) => String(item.id) === String(route.params.id)));
</script>
