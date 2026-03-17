<template>
  <section class="grid gap-4 md:grid-cols-2">
    <Card class="rounded-2xl border border-stone-700 bg-stone-800 text-stone-100">
      <template #title>
        <h2 class="font-heading text-xl">Relatorio de Vendas</h2>
      </template>
      <template #content>
        <p class="text-sm text-stone-300">Resumo rapido do desempenho da loja no periodo atual.</p>
        <div class="mt-4 rounded-xl bg-stone-700/80 p-4">
          <p class="text-xs uppercase tracking-[0.14em] text-stone-300">Ticket Medio</p>
          <p class="mt-1 text-2xl font-bold text-orange-300">R$ 189,40</p>
        </div>
      </template>
    </Card>

    <Card class="rounded-2xl border border-stone-700 bg-stone-800 text-stone-100">
      <template #title>
        <h2 class="font-heading text-xl">Pedidos do Dia</h2>
      </template>
      <template #content>
        <p class="text-sm text-stone-300">Indicadores consolidados para acompanhamento operacional.</p>
        <div class="mt-4 rounded-xl bg-stone-700/80 p-4">
          <p class="text-xs uppercase tracking-[0.14em] text-stone-300">Pedidos Confirmados</p>
          <p class="mt-1 text-2xl font-bold text-orange-300">27</p>
        </div>
      </template>
    </Card>
  </section>
</template>

<script setup lang="ts">
import Card from "primevue/card";
</script>
