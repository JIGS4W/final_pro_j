<template>
  <div class="product-card bg-white rounded-xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300">
    <div class="relative">
      <img
        :src="imageSrc"
        :alt="title"
        class="w-full h-48 object-cover cursor-pointer"
        @click="$emit('view', product)"
      />
      <div
        class="absolute bottom-2 right-2 bg-white/90 text-sm px-3 py-1 rounded-md cursor-pointer hover:bg-blue-600 hover:text-white transition"
        @click.stop="$emit('quick-view', product)"
      >
        Quick View
      </div>
    </div>

    <div class="p-4">
      <h4 class="text-sm text-gray-500 font-semibold mb-1">{{ brand }}</h4>
      <p
        class="font-semibold text-lg mb-2 truncate cursor-pointer"
        @click="$emit('view', product)"
      >
        {{ title }}
      </p>

      <div class="flex items-center justify-between">
        <div class="text-blue-600 font-bold">฿{{ displayPrice }}</div>

        <!-- ❤️ Favorite -->
        <button
          class="favorite-btn text-lg"
          :class="{ 'text-red-500': isFavorite }"
          @click.stop="toggleFavorite"
          :title="isFavorite ? 'ลบออกจากถูกใจ' : 'เพิ่มไปยังถูกใจ'"
        >
          <i :class="isFavorite ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useWishlistStore } from '@/stores/wishlistStore'
import { supabase } from '@/lib/supabase.js'

const props = defineProps({ product: { type: Object, required: true } })
const wishlistStore = useWishlistStore()

const productId = computed(() => props.product.product_id)
const title = computed(() => props.product.product_name)
const brand = computed(() => props.product.brand)
const imageSrc = computed(() => props.product.image_url ?? '/no-image.png')
const displayPrice = computed(() => (props.product.price ?? 0).toLocaleString())

const isFavorite = ref(false)

const checkFavorite = () => {
  isFavorite.value = wishlistStore.isInWishlist(productId.value)
}

onMounted(async () => {
  await wishlistStore.loadWishlist() // โหลด wishlist ก่อนเช็ค
  checkFavorite()
})

const toggleFavorite = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return alert('กรุณาเข้าสู่ระบบก่อน')

  await wishlistStore.toggleWishlist(props.product)
  checkFavorite() // อัปเดตสีหัวใจ
}

// watch store เพื่อ update isFavorite realtime
watch(() => wishlistStore.wishlist, checkFavorite, { deep: true })
</script>

<style scoped>
.product-card { cursor: default; }
.favorite-btn { transition: color 0.3s; }
.favorite-btn:hover { color: red; }
</style>
