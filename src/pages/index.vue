<template>
  <div>
    <!-- Banner -->
    <Banner />

        <!-- โปรโมชั่น -->
    <PromotionSection @click="goPromotionDetail" />

    <!-- Brand Logos Filter -->
    <!-- <BrandLogos :brands="brands" @filter="filterByBrand" /> -->

    <!-- Recently Sold -->
    <section class="products-section">
      <div class="products-section-header">
        <h2>Recently Sold</h2>
        <NuxtLink to="/products" class="text-sm text-gray-600 hover:underline">
          More Recently Sold <i class="fa-solid fa-arrow-right"></i>
        </NuxtLink>
      </div>

      <div v-if="loading" class="text-gray-500">กำลังโหลดข้อมูลสินค้า...</div>
      <div v-else-if="error" class="text-red-600">เกิดข้อผิดพลาดในการโหลดสินค้า</div>

      <div v-else class="products-row grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-[1200px] mx-auto">
        <ProductCard
          v-for="p in recentProducts"
          :key="p.product_id"
          :product="p"
          @view="goDetail"
          @quick-view="openQuickView"
        />
      </div>
    </section>


    <!-- โปรโมชั่น -->
    <!-- <PromotionSection @click="goPromotionDetail" /> -->
    <BrandLogos :brands="brands" @filter="filterByBrand" />

    <!-- Trending -->
    <section class="products-section mt-12">
      <div class="products-section-header">
        <h2 class="mb-4">Trending</h2>
          <NuxtLink to="/products" class="text-sm text-gray-600 hover:underline">
            More Recently Sold <i class="fa-solid fa-arrow-right"></i>
          </NuxtLink>
      </div>

      <div v-if="loading" class="text-gray-500">กำลังโหลดสินค้า...</div>
      <div v-else-if="error" class="text-red-600">เกิดข้อผิดพลาดในการโหลดสินค้า</div>

      <div v-else class="products-row grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="p in filteredProducts"
          :key="p.product_id"
          :product="p"
          @view="goDetail"
          @quick-view="openQuickView"
        />
      </div>
    </section>

    <!-- Quick View Modal -->
    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="selectedProduct = null"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase.js'
import ProductCard from '~/components/ProductCard.vue'
import ProductModal from '~/components/ProductModal.vue'
import Banner from '~/components/Banner.vue'
import BrandLogos from '~/components/BrandLogos.vue'
import PromotionSection from '~/components/PromotionSection.vue'
import { brandOrder } from '@/lib/brandOrder.js'

const router = useRouter()
const products = ref([])
const loading = ref(true)
const error = ref(false)
const selectedProduct = ref(null)
const brands = ref(["Nike", "Adidas", "Puma", "New Balance", "Converse", "Vans"])

// ------------------- Fetch Products -------------------
onMounted(async () => {
  try {
    const { data, error: supaError } = await supabase
      .from('products')
      .select(`
        product_id,
        product_name,
        price,
        image_url,
        brands (brand_name),
        categories (category_name)
      `)
      .order('product_name', { ascending: true })

    if (supaError) throw supaError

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
    error.value = true
  } finally {
    loading.value = false
  }
})

// ------------------- Computed -------------------
const recentProducts = computed(() =>
  products.value
    .sort((a, b) => b.price - a.price) // เรียงตามราคาใหม่
    .slice(0, 4)
)

const filteredProducts = computed(() =>
  products.value
    .slice() // copy
    .sort(() => Math.random() - 0.5) // สุ่มสินค้า Trending
    .slice(0, 8)
)

// ------------------- Methods -------------------
function filterByBrand(brand) {
  router.push({ path: '/products', query: { brand } })
}

function goDetail(product) {
  router.push(`/product/${product.product_id}`)
}

function openQuickView(product) {
  selectedProduct.value = product
}

function goPromotionDetail(promo) {
  alert(`คุณคลิกโปรโมชั่น: ${promo.name}`)
  // หรือ router.push(`/promotion/${promo.id}`)
}
</script>

<style scoped>
.products-section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px; /* กว้างเท่ากับกริดสินค้า */
  margin: 0 auto 1rem; /* จัดกึ่งกลางและมี margin ด้านล่าง */
  padding: 0 1rem; /* ระยะห่างซ้าย–ขวา */
}

.products-section {
  padding: 2rem 0;
}

.section-inner {
  max-width: 1200px; /* ความกว้างเท่ากับกรอบสินค้า */
  margin: 0 auto;    /* กึ่งกลาง */
}

.products-row {
  display: grid;
  gap: 1.5rem;
}

</style>
