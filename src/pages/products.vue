<template>
  <div class="product-page-container flex">
    <!-- 🔹 Sidebar Filters -->
    <div class="filters w-1/5 p-4 bg-gray-50 rounded-lg">
      <h3 class="text-xl font-bold mb-4">Filter</h3>

      <!-- Category -->
      <div class="filter-group mb-4">
        <h4 class="font-semibold mb-2">Category</h4>
        <label class="block"><input type="checkbox" value="Lifestyle" v-model="filters.genre" /> Lifestyle</label>
        <label class="block"><input type="checkbox" value="Sport" v-model="filters.genre" /> Sport</label>
        <label class="block"><input type="checkbox" value="Run" v-model="filters.genre" /> Run</label>
      </div>

      <!-- Brand -->
      <div class="filter-group mb-4">
        <h4 class="font-semibold mb-2">Brand</h4>
        <label v-for="b in brands" :key="b" class="block">
          <input type="checkbox" :value="b" v-model="filters.brand" /> {{ b }}
        </label>
      </div>

      <!-- Sex -->
      <div class="filter-group">
        <h4 class="font-semibold mb-2">Sex</h4>
        <label class="block"><input type="checkbox" value="Men" v-model="filters.sex" /> Men</label>
        <label class="block"><input type="checkbox" value="Women" v-model="filters.sex" /> Women</label>
        <label class="block"><input type="checkbox" value="Unisex" v-model="filters.sex" /> Unisex</label>
      </div>
    </div>

    <!-- 🔹 Products -->
    <div class="max-w-[1200px] mx-auto px-4 flex-1">
      <div class="products-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        
        <div v-if="loading" class="col-span-full text-center py-10 text-gray-400">
          กำลังโหลดสินค้า...
        </div>

        <template v-else>
          <ProductCard
            v-for="p in filteredProducts"
            :key="p.product_id"
            :product="p"
            @quick-view="openModal"
            @view="goToProductDetail"
          />

          <!-- ✅ ข้อความเมื่อไม่พบสินค้า -->
          <p
            v-if="filteredProducts.length === 0"
            class="col-span-full text-gray-400 text-lg text-left px-6 py-10"
          >
            ไม่พบสินค้าที่ตรงกับการค้นหา
          </p>
        </template>
      </div>
    </div>

    <!-- 🔹 Modal -->
    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="selectedProduct = null"
    />
  </div>
</template>


<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { supabase } from '@/lib/supabase.js'
import ProductCard from '~/components/ProductCard.vue'
import ProductModal from '~/components/ProductModal.vue'
import { brandOrder } from '@/lib/brandOrder.js'

const router = useRouter()
const route = useRoute()

const products = ref([])
const filters = ref({ genre: [], brand: [], sex: [] })
const brands = ref(["Nike", "Adidas", "Puma", "New Balance", "Converse", "Vans"])
const selectedProduct = ref(null)
const loading = ref(true)

// ✅ โหลดสินค้าจาก Supabase
onMounted(async () => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`
        product_id,
        product_code,
        product_name,
        price,
        size,
        color,
        stock,
        image_url,
        description,
        brands ( brand_name ),
        categories ( category_name )
      `)
      .order('product_code', { ascending: true })

    if (error) throw error

    products.value = data.map(p => ({
      ...p,
      brand: p.brands?.brand_name || '',
      category: p.categories?.category_name || ''
    })).sort((a, b) => {
      const indexA = brandOrder.indexOf(a.brand)
      const indexB = brandOrder.indexOf(b.brand)
      return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB)
    })

  } catch (err) {
    console.error('Supabase load error:', err.message)
  } finally {
    loading.value = false
  }
})

// /* ✅ กรองสินค้า + รองรับ search จาก Header.vue */
const filteredProducts = computed(() => {
  let result = products.value
  const searchQuery = route.query.q?.toLowerCase() || ""

  // 🔍 ถ้ามีคำค้นหา
  if (searchQuery) {
    result = result.filter(p =>
      p.product_name?.toLowerCase().includes(searchQuery) ||
      p.brand?.toLowerCase().includes(searchQuery) ||
      p.category?.toLowerCase().includes(searchQuery)
    )
  }

  // ✅ Filter ตาม checkbox
  const matchGenre = (p) => !filters.value.genre.length || filters.value.genre.includes(p.category)
  const matchBrand = (p) => !filters.value.brand.length || filters.value.brand.includes(p.brand)
  const matchSex = (p) => !filters.value.sex.length || filters.value.sex.includes(p.sex || "Unisex")

  return result.filter((p) => matchGenre(p) && matchBrand(p) && matchSex(p))
})

// ✅ Modal handler
const openModal = (product) => {
  selectedProduct.value = product
}

// ✅ ไปหน้ารายละเอียด
const goToProductDetail = (product) => {
  router.push(`/product/${product.product_id}`)
}

// ✅ Realtime update
const channel = supabase
  .channel('realtime-products')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, payload => {
    if (payload.eventType === 'UPDATE') {
      const i = products.value.findIndex(p => p.product_id === payload.new.product_id)
      if (i !== -1) products.value[i] = payload.new
    } else if (payload.eventType === 'INSERT') {
      products.value.push(payload.new)
    } else if (payload.eventType === 'DELETE') {
      products.value = products.value.filter(p => p.product_id !== payload.old.product_id)
    }
  })
  .subscribe()

onUnmounted(() => {
  supabase.removeChannel(channel)
})
</script>

<style scoped>
.filters {
  border-right: 1px solid #eee;
}
</style>
