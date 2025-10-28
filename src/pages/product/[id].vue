<script setup>
import { useRoute } from 'vue-router'
import { useProductsStore } from '~/stores/products'

const route = useRoute()
const store = useProductsStore()

const product = store.getById(route.params.id)
</script>

<template>
  <div v-if="product" class="product-detail">
    <div class="product-images">
      <div class="main-image">
        <img :src="product.image" class="rounded-lg" />
      </div>
    </div>
    <div class="product-details">
      <h1>{{ product.name }}</h1>
      <p class="brand">{{ product.brand }}</p>
      <p class="product-code">{{ product.sku }}</p>
      <p class="in-stock">✅ มีสินค้า</p>
      <button class="buy-btn">BUY</button>
    </div>
  </div>
  <p v-else>ไม่พบสินค้า</p>
</template>
