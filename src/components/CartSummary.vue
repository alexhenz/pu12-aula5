<template>
  <Card class="sticky top-4 rounded-2xl shadow-xl shadow-stone-900/10">
    <template #title>
      <div class="flex items-center justify-between gap-2">
        <h2 class="font-heading text-xl">Carrinho</h2>
        <Button
          icon="pi pi-trash"
          severity="danger"
          text
          :disabled="cartItems.length === 0"
          @click="clearCart"
        />
      </div>
    </template>

    <template #content>
      <div class="space-y-4">
        <div class="rounded-xl bg-orange-50 p-4 text-sm dark:bg-stone-800">
          <p class="flex justify-between">
            <span>Itens</span>
            <strong>{{ totalItems }}</strong>
          </p>
          <p class="mt-1 flex justify-between">
            <span>Total</span>
            <strong>R$ {{ finalPrice.toFixed(2) }}</strong>
          </p>
        </div>

        <DataView v-if="cartItems.length > 0" :value="cartItems">
          <template #list="slotProps">
            <div class="space-y-3">
              <Card
                v-for="item in slotProps.items"
                :key="item.product.id"
                class="rounded-xl border border-stone-200/80"
              >
                <template #content>
                  <div class="space-y-3">
                    <div class="flex items-start justify-between gap-3">
                      <div>
                        <p class="font-medium text-stone-900 dark:text-stone-100">{{ item.product.name }}</p>
                        <p class="text-xs text-stone-500 dark:text-stone-300">{{ item.product.category.title }}</p>
                      </div>
                      <Button
                        icon="pi pi-times"
                        rounded
                        text
                        severity="danger"
                        @click="removeItem(item.product.id)"
                      />
                    </div>

                    <div class="flex items-center justify-between gap-2">
                      <InputNumber
                        :model-value="item.quantity"
                        showButtons
                        buttonLayout="horizontal"
                        :min="1"
                        :step="1"
                        inputClass="w-14 text-center"
                        decrementButtonClass="p-button-text"
                        incrementButtonClass="p-button-text"
                        @update:model-value="setItemQuantity(item.product.id, Number($event))"
                      />

                      <strong class="text-sm text-orange-700 dark:text-orange-300">
                        R$ {{ (item.product.price * item.quantity).toFixed(2) }}
                      </strong>
                    </div>
                  </div>
                </template>
              </Card>
            </div>
          </template>
        </DataView>

        <div v-else class="rounded-xl border border-dashed border-orange-300 bg-orange-50/70 p-4 text-sm">
          Carrinho vazio. Adicione produtos na vitrine.
        </div>

        <router-link :to="{ name: 'checkout' }" class="block">
          <Button label="Ir para Checkout" icon="pi pi-credit-card" class="w-full" :disabled="cartItems.length === 0" />
        </router-link>
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import DataView from "primevue/dataview";
import InputNumber from "primevue/inputnumber";
import { useCartStore } from "../stores/cart.store";

const { cartItems, totalItems, finalPrice, setItemQuantity, removeItem, clearCart } = useCartStore();
</script>
