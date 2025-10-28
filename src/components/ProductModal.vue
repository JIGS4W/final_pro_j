<template>
  <div class="modal-overlay" v-if="product" @click.self="$emit('close')">
    <div class="modal-content animate-fade" @click.stop>
      <!-- ปุ่มปิด -->
      <button class="close-btn" @click="$emit('close')">✖</button>

      <div class="modal-body">
        <!-- 🔹 รูปสินค้า -->
        <div class="images">
          <img
            :src="product.image_url || '/no-image.png'"
            :alt="product.product_name"
            class="main-img"
          />
        </div>

        <!-- 🔹 รายละเอียดสินค้า -->
        <div class="details">
          <h2 class="name">{{ product.product_name }}</h2>
          <p class="sku text-gray-500">รหัสสินค้า: {{ product.product_code }}</p>

          <div class="info mt-1 space-y-1">
            <p><strong>รหัสแบรนด์:</strong> {{ product.brand_id }}</p>
            <p><strong>รหัสหมวดหมู่:</strong> {{ product.category_id }}</p>
            <p><strong>สี:</strong> {{ product.color || 'ไม่ระบุ' }}</p>
            <p><strong>จำนวนคงเหลือ:</strong> {{ product.stock }} ชิ้น</p>
          </div>

          <p class="price mt-1 text-2xl font-semibold text-green-600">
            ฿{{ product.price?.toLocaleString() }}
          </p>

          <p class="desc mt-3 text-gray-600 leading-relaxed">
            {{ product.description || 'ไม่มีรายละเอียดสินค้า' }}
          </p>

          <!-- 🔹 ปุ่ม Wishlist -->
          <button
            class="wishlist-btn mt-4"
            :class="{ active: inWishlist }"
            @click="toggleWishlist"
          >
            <i :class="inWishlist ? 'fa-solid fa-heart' : 'fa-regular fa-heart'"></i>
            {{ inWishlist ? 'นำออกจากถูกใจ' : 'เพิ่มไปยังถูกใจ' }}
          </button>

          <!-- 🔹 ตัวเลือกขนาด -->
          <div class="size-selector mt-5">
            <h3 class="text-lg font-semibold mb-2">ขนาด (US)</h3>
            <div class="size-grid">
              <button
                v-for="s in sizes"
                :key="s"
                class="size-btn"
                :class="{ selected: selectedSize === s }"
                @click="selectedSize = s"
              >
                {{ s }}
              </button>
            </div>
          </div>

          <!-- 🔹 ปุ่มซื้อ -->
          <button
            class="buy-btn "
            :disabled="!selectedSize"
            @click="handleBuy"
          >
            ซื้อเลย
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useWishlistStore } from '@/stores/wishlistStore'

const props = defineProps({
  product: { type: Object, required: true }
})
const router = useRouter()
const store = useWishlistStore()
const selectedSize = ref(null)
const qty = ref(1)
const sizes = ["US 3.5", "US 4", "US 5", "US 6", "US 7", "US 8"]

const inWishlist = computed(() => store.isInWishlist(props.product.product_id))

function toggleWishlist() {
  store.toggleWishlist(props.product)
}

// ✅ เมื่อกด "ซื้อเลย"
function handleBuy() {
  if (!selectedSize.value) return alert("กรุณาเลือกขนาดก่อนสั่งซื้อ")

  router.push({
    name: 'Checkout',
    query: {
      id: props.product.product_id,
      name: props.product.product_name,
      price: props.product.price,
      size: selectedSize.value,
      qty: qty.value,
      image: props.product.image_url
    }
  })
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  border-radius: 12px;
  padding: 18px;
  width: 90%;
  max-width: 900px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}
.modal-body {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.images {
  flex: 1;
  min-width: 300px;
}
.main-img {
  width: 100%;
  border-radius: 10px;
  object-fit: cover;
}
.details {
  flex: 1.2;
  min-width: 300px;
}
.size-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.size-btn {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}
.size-btn.selected {
  background: #111;
  color: white;
}
.buy-btn {
  background: #22c55e;
  color: white;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}
.buy-btn:hover {
  background: #16a34a;
}
.buy-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
.wishlist-btn {
  background: none;
  border: 1px solid #ccc;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}
.wishlist-btn.active {
  color: red;
  border-color: red;
}
.wishlist-btn:hover {
  background: #ffeaea;
}
.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  float: right;
  cursor: pointer;
}
</style>
