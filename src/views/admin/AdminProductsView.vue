<template>
  <Card class="rounded-2xl border border-stone-700 bg-stone-800 text-stone-100">
    <template #title>
      <h2 class="font-heading text-2xl">Gestao de Produtos</h2>
    </template>

    <template #content>
      <DataTable
        :value="productsCatalog"
        dataKey="id"
        stripedRows
        paginator
        :rows="5"
        responsiveLayout="scroll"
        class="rounded-xl border border-stone-700"
      >
        <Column field="id" header="ID" />
        <Column field="name" header="Produto" />
        <Column field="category.title" header="Categoria" />
        <Column header="Preco">
          <template #body="slotProps">
            R$ {{ slotProps.data.price.toFixed(2) }}
          </template>
        </Column>
        <Column header="Acao">
          <template #body="slotProps">
            <router-link :to="{ name: 'product-details', params: { id: slotProps.data.id } }">
              <Button label="Ver na Loja" size="small" outlined icon="pi pi-external-link" />
            </router-link>
          </template>
        </Column>
      </DataTable>
    </template>
  </Card>
</template>

<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import Column from "primevue/column";
import DataTable from "primevue/datatable";
import { productsCatalog } from "../../data/catalog";
</script>
