<template>
  <section>
    <Card class="rounded-2xl shadow-xl shadow-stone-900/10">
      <template #title>
        <h2 class="font-heading text-2xl">Checkout Seguro</h2>
      </template>

      <template #content>
        <div v-if="cartItems.length > 0" class="space-y-4">
          <DataTable :value="cartItems" responsiveLayout="scroll" class="rounded-xl border border-stone-200/80">
            <Column field="product.name" header="Produto" />
            <Column field="quantity" header="Qtd" />
            <Column header="Subtotal">
              <template #body="slotProps">
                R$ {{ (slotProps.data.quantity * slotProps.data.product.price).toFixed(2) }}
              </template>
            </Column>
          </DataTable>

          <div class="rounded-xl bg-orange-50 p-4 text-sm">
            <p class="flex justify-between"><span>Total de itens</span><strong>{{ totalItems }}</strong></p>
            <p class="mt-1 flex justify-between"><span>Total a pagar</span><strong>R$ {{ finalPrice.toFixed(2) }}</strong></p>
          </div>

          <Button label="Finalizar Pedido" icon="pi pi-check-circle" class="w-full" />
        </div>

        <div v-else class="rounded-xl border border-dashed border-orange-300 bg-orange-50/70 p-4 text-sm">
          Seu carrinho esta vazio. Adicione produtos antes de finalizar.
          <router-link :to="{ name: 'home' }" class="mt-3 block">
            <Button label="Voltar para a vitrine" icon="pi pi-home" outlined class="w-full" />
          </router-link>
        </div>
      </template>
    </Card>
  </section>
</template>

<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import { useCartStore } from "../stores/cart.store";

const { cartItems, totalItems, finalPrice } = useCartStore();
</script>
