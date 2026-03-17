<template>
  <main class="min-h-screen bg-stone-900 px-4 py-8 text-stone-100">
    <div class="mx-auto max-w-7xl rounded-3xl border border-stone-700 bg-stone-800/80 p-4 shadow-2xl lg:p-6">
      <div class="grid gap-6 lg:grid-cols-[240px,1fr]">
        <aside class="rounded-2xl border border-stone-700 bg-stone-900/80 p-4">
          <h2 class="font-heading text-lg">Dashboard Admin</h2>
          <p class="mt-1 text-xs text-stone-400">Gestao de catalogo e analise de vendas</p>

          <Menu :model="adminItems" class="mt-4 border-none bg-transparent">
            <template #item="slotProps">
              <router-link
                :to="slotProps.item.to"
                class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-stone-200 transition-colors hover:bg-stone-700"
              >
                <i :class="slotProps.item.icon"></i>
                <span>{{ slotProps.item.label }}</span>
              </router-link>
            </template>
          </Menu>

          <Button
            label="Voltar para Loja"
            icon="pi pi-arrow-left"
            severity="secondary"
            outlined
            class="mt-4 w-full"
            @click="$router.push({ name: 'home' })"
          />
        </aside>

        <section class="space-y-4">
          <AppBreadcrumb />
          <RouterView />
        </section>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import Button from "primevue/button";
import Menu from "primevue/menu";
import AppBreadcrumb from "../components/AppBreadcrumb.vue";

const adminItems = [
  { label: "Produtos", icon: "pi pi-box", to: { name: "admin-products" } },
  { label: "Relatorios", icon: "pi pi-chart-line", to: { name: "admin-reports" } }
];
</script>
