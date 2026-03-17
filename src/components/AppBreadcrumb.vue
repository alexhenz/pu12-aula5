<template>
  <Breadcrumb :home="homeItem" :model="breadcrumbItems" class="w-full rounded-xl border border-stone-200/70 bg-white/85">
    <template #item="slotProps">
      <router-link
        v-if="slotProps.item.route"
        :to="slotProps.item.route"
        class="text-sm font-medium text-stone-700 transition-colors hover:text-orange-700"
      >
        {{ slotProps.item.label }}
      </router-link>
      <span v-else class="text-sm font-medium text-stone-600">{{ slotProps.item.label }}</span>
    </template>
  </Breadcrumb>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import Breadcrumb from "primevue/breadcrumb";

const route = useRoute();

const homeItem = { icon: "pi pi-home", route: { name: "home" } };

const breadcrumbItems = computed(() =>
  route.matched
    .filter((record) => typeof record.meta.breadcrumb === "string")
    .map((record) => {
      const hasName = typeof record.name === "string";
      return {
        label: String(record.meta.breadcrumb),
        route: hasName ? { name: record.name as string, params: route.params } : undefined
      };
    })
);
</script>
