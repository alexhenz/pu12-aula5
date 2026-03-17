<template>
  <main class="min-h-screen bg-[radial-gradient(circle_at_20%_20%,rgba(255,247,224,0.9),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(244,219,194,0.7),transparent_25%)] px-4 py-8">
    <div class="mx-auto max-w-7xl space-y-6">
      <header class="rounded-3xl border border-orange-200/80 bg-white/90 p-6 shadow-xl shadow-orange-900/10 backdrop-blur">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="font-heading text-xs uppercase tracking-[0.18em] text-orange-700">Aula Pratica</p>
            <h1 class="mt-1 font-heading text-3xl text-stone-900">Mini E-commerce</h1>
            <p class="text-sm text-stone-600">Area do consumidor com vitrine, detalhes e checkout protegido.</p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <Tag v-if="currentUser" severity="contrast" :value="`${currentUser.username} (${currentUser.role})`" />
            <Button v-if="!isAuthenticated" label="Entrar Cliente" size="small" outlined @click="loginAsCustomer" />
            <Button v-if="!isAuthenticated" label="Entrar Admin" size="small" severity="warn" outlined @click="loginAsAdmin" />
            <Button v-if="isAuthenticated" label="Sair" size="small" severity="danger" outlined @click="logout" />
          </div>
        </div>

        <Menubar :model="menuItems" class="rounded-xl border border-stone-200/80 bg-stone-50">
          <template #item="slotProps">
            <router-link v-if="slotProps.item.to" :to="slotProps.item.to" custom v-slot="{ href, navigate }">
              <a
                :href="href"
                v-bind="slotProps.props.action"
                class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-stone-700 hover:text-orange-700"
                @click="navigate"
              >
                <i v-if="slotProps.item.icon" :class="slotProps.item.icon"></i>
                <span>{{ slotProps.item.label }}</span>
              </a>
            </router-link>
            <a v-else v-bind="slotProps.props.action" class="px-3 py-2 text-sm font-medium text-stone-700">
              {{ slotProps.item.label }}
            </a>
          </template>
        </Menubar>
      </header>

      <AppBreadcrumb />

      <section class="grid gap-6 lg:grid-cols-12">
        <section class="lg:col-span-8">
          <RouterView />
        </section>

        <aside class="lg:col-span-4">
          <CartSummary />
        </aside>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue";
import Button from "primevue/button";
import Menubar from "primevue/menubar";
import Tag from "primevue/tag";
import AppBreadcrumb from "../components/AppBreadcrumb.vue";
import CartSummary from "../components/CartSummary.vue";
import { useSessionStore } from "../stores/session.store";

const { currentUser, isAuthenticated, loginAsAdmin, loginAsCustomer, logout } = useSessionStore();

const menuItems = computed(() => {
  const baseItems = [
    { label: "Home", icon: "pi pi-home", to: { name: "home" } },
    { label: "Checkout", icon: "pi pi-shopping-bag", to: { name: "checkout" } }
  ];

  if (currentUser.value?.role === "ADMIN") {
    baseItems.push({ label: "Admin", icon: "pi pi-chart-bar", to: { name: "admin-products" } });
  }

  return baseItems;
});
</script>
