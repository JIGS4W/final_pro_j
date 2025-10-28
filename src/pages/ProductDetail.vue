<template>
  <div v-if="product" class="product-detail-container max-w-6xl mx-auto py-10 px-6 grid md:grid-cols-2 gap-10">
    <!-- 🔹 Product Image -->
    <div>
      <img
        :src="product.image_url"
        alt="product image"
        class="w-full h-auto rounded-xl shadow-md object-cover"
      />
    </div>

    <!-- 🔹 Product Info -->
    <div class="space-y-4">
      <h1 class="text-3xl font-bold">{{ product.product_name }}</h1>
      <p class="text-gray-600 text-lg">{{ product.brands?.brand_name }}</p>
      <p class="text-sm text-gray-400">รหัสสินค้า: {{ product.product_code }}</p>
      <p class="text-green-500 font-medium">✅ มีสินค้า</p>

      <!-- Sizes -->
      <div>
        <h3 class="font-semibold mb-2">Size (US)</h3>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="s in sizes"
            :key="s"
            class="border rounded-md px-3 py-1"
            :class="{ 'bg-black text-white': selectedSize === s }"
            @click="selectedSize = s"
          >
            {{ s }}
          </button>
        </div>
      </div>

      <!-- Quantity -->
      <div class="flex items-center gap-3">
        <span>จำนวน:</span>
        <button @click="qty = Math.max(1, qty - 1)" class="px-3 py-1 border rounded">-</button>
        <input type="number" v-model="qty" class="w-16 text-center border rounded" />
        <button @click="qty++" class="px-3 py-1 border rounded">+</button>
      </div>

      <!-- Buy Button -->
      <button class="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">
        BUY
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '@/lib/supabase.js'

const route = useRoute()
const product = ref(null)
const sizes = ref(["US 3.5", "US 4", "US 5", "US 6", "US 7", "US 8"])
const selectedSize = ref(null)
const qty = ref(1)

onMounted(async () => {
  const id = route.params.id
  const { data, error } = await supabase
    .from('products')
    .select(`
      product_id,
      product_code,
      product_name,
      price,
      description,
      image_url,
      brands ( brand_name )
    `)
    .eq('product_id', id)
    .single()

  if (error) console.error(error)
  else product.value = data
})
</script>
