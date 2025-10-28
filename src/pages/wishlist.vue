<template>
  <div class="max-w-6xl mx-auto p-6">
    <h2 class="text-2xl font-bold mb-6">Favorite</h2>

    <!-- ไม่มีสินค้าที่ถูกใจ -->
    <div v-if="wishlist.length === 0" class="text-center text-gray-500 py-20 space-y-6">
      <i class="fa-regular fa-heart text-6xl text-gray-500"></i>
      <p class="text-lg font-medium">Let's fill this page with your interest!</p>
      <button
        @click="goToProducts"
        class="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
      >
        You might like this
      </button>
    </div>

    <!-- มีสินค้าที่ถูกใจ -->
    <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
      <ProductCard
        v-for="p in wishlist"
        :key="p.product_id"
        :product="p"
        @view="goToProductDetail"
        @quick-view="openQuickView"
      />
    </div>

    <!-- Quick View Modal -->
    <ProductModal
      v-if="selectedProduct"
      :product="selectedProduct"
      @close="selectedProduct = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useWishlistStore } from '@/stores/wishlistStore'
import ProductCard from '@/components/ProductCard.vue'
import ProductModal from '@/components/ProductModal.vue'
import { useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase.js'

const wishlistStore = useWishlistStore()
const { wishlist } = wishlistStore
const router = useRouter()
const selectedProduct = ref(null)

const goToProductDetail = (product) => router.push(`/product/${product.product_id}`)
const openQuickView = (product) => selectedProduct.value = product
const goToProducts = () => router.push('/products')

onMounted(async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) router.push('/auth/login')
  // ไม่เรียก loadWishlist() ทุกครั้ง
  else if (!wishlistStore.wishlist.length) {
    await wishlistStore.loadWishlist()
  }
})

</script>
