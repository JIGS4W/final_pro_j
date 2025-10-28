<template>
  <div class="checkout-container">
    <!-- 🛍 ฝั่งซ้าย: สรุปรายการสินค้า -->
    <div class="left-section">
      <h2 class="section-title"><i class="fa-solid fa-box-open" style="color: #FFD43B;"></i> รายการสินค้า</h2>
      
      <div class="product-card">
        <img :src="product.image" alt="product" class="product-img" />
        <div class="product-info">
          <h3 class="product-name">{{ product.name }}</h3>
          <p>ขนาด: {{ product.size }}</p>
          <p>จำนวน: {{ product.qty }}</p>
          <p class="price">฿{{ product.price.toLocaleString() }}</p>
        </div>
      </div>

      <div class="shipping-time">
        <h4><i class="fa-solid fa-clock"></i> ระยะเวลาจัดส่ง</h4>
        <p>
          <label>
            <input type="radio" v-model="shippingType" value="fast" />
            จัดส่งด่วน 1-2 วัน (+฿100)
          </label><br />
          <label>
            <input type="radio" v-model="shippingType" value="normal" />
            จัดส่งปกติ 3-7 วัน (ฟรี)
          </label>
        </p>
      </div>
      
      <!-- ⭐ สินค้าแนะนำ -->
      <div class="recommend-section">
        <h3 class="recommend-title"><i class="fa-solid fa-star" style="color: #FFD43B;"></i> แนะนำพิเศษสำหรับคุณ</h3>
        <div class="recommend-grid">
          <div
            v-for="item in recommended"
            :key="item.id"
            class="recommend-card"
          >
            <img :src="item.image" alt="recommend" class="recommend-img" />
            <div class="recommend-info">
              <p class="rec-name">{{ item.name }}</p>
              <p class="rec-price">฿{{ item.price.toLocaleString() }}</p>
              <button
                class="rec-btn"
                :class="{ selected: selectedItems.includes(item.id) }"
                @click="toggleWishlist(item)"
              >
                {{ selectedItems.includes(item.id) ? "✔ เลือกแล้ว" : "+ เพิ่ม" }}
              </button>
              <!-- <button class="rec-btn" @click="addToWishlist(item)">+ เพิ่ม</button> -->
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- 📦 ฝั่งขวา: ฟอร์มจัดส่ง + ชำระเงิน -->
    <div class="right-section">
      <h2 class="section-title"><i class="fa-solid fa-location-dot" style="color: #ff0026;"></i> ข้อมูลจัดส่ง</h2>

      <form @submit.prevent="placeOrder">
        <div class="form-section">
          <input v-model="form.name" placeholder="ชื่อ-นามสกุล" required />
          <input v-model="form.address" placeholder="ที่อยู่จัดส่ง" required />
          <input v-model="form.phone" placeholder="เบอร์โทรศัพท์" required />
        </div>

        <div class="form-section">
          <h3 style="font-weight: 600; font-size: medium;"><i class="fa-solid fa-credit-card" style="color: #74C0FC;"></i> ช่องทางชำระเงิน</h3>
          <label>
            <input type="radio" v-model="paymentMethod" value="cod" /> ชำระเงินปลายทาง (COD)
          </label><br />
          <label>
            <input type="radio" v-model="paymentMethod" value="bank" /> โอนผ่านบัญชีธนาคาร
          </label><br />
          <label>
            <input type="radio" v-model="paymentMethod" value="credit" /> บัตรเครดิต/เดบิต
          </label>
        </div>

        <div class="summary-card">
          <h3 style="font-weight: 600;"> สรุปคำสั่งซื้อ</h3>
          <div class="summary-line">
            <span>ราคาสินค้า</span><span>฿{{ product.price.toLocaleString() }}</span>
          </div>
          <div class="summary-line">
            <span>ค่าจัดส่ง</span><span>฿{{ shippingFee.toLocaleString() }}</span>
          </div>
          <div class="summary-line">
            <span>ค่าบริการตรวจสอบสินค้า</span><span>ฟรี</span>
          </div>
          <div class="summary-total">
            <strong>ยอดรวมสุทธิ</strong><strong>฿{{ totalPrice.toLocaleString() }}</strong>
          </div>
        </div>

        <button type="submit" class="pay-btn">
          ชำระเงิน ฿{{ totalPrice.toLocaleString() }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { supabase } from '@/lib/supabase'

const route = useRoute()
const router = useRouter()

// 🧾 สินค้าที่ส่งมาจากหน้า productModal
const product = {
  id: route.query.id,
  name: route.query.name,
  price: Number(route.query.price),
  size: route.query.size,
  qty: Number(route.query.qty),
  image: route.query.image
}

const form = ref({ name: '', address: '', phone: '' })
const paymentMethod = ref('cod')
const shippingType = ref('normal')
const selectedItems = ref([])

const shippingFee = computed(() => (shippingType.value === 'fast' ? 100 : 0))
const totalPrice = computed(() => product.price * product.qty + shippingFee.value)

const recommended = ref([
  { id: 1, name: "Adidas Adios Pro 3", price: 8900, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/product-images/adidas/ad-06.png" },
  { id: 2, name: "Nike ZoomX Invincible Run 3", price: 6800, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/product-images/nike/nk-05.png" },
  { id: 3, name: "Puma Fast-R Nitro Elite", price: 8800, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/product-images/puma/pm-06.png" },
  { id: 4, name: "Puma Deviate Nitro 2", price: 7200, image: "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/product-images/puma/pm-05.png" },
])

// ❤️ เพิ่ม/เอาออกจาก wishlist
async function toggleWishlist(item) {
  const user = JSON.parse(localStorage.getItem('user'))
  if (!user) {
    alert('กรุณาเข้าสู่ระบบก่อนเพิ่มสินค้าที่ถูกใจ')
    return
  }

  if (selectedItems.value.includes(item.id)) {
    selectedItems.value = selectedItems.value.filter(id => id !== item.id)
  } else {
    selectedItems.value.push(item.id)
    await supabase.from("wishlist").insert([{ user_id: user.user_id, product_id: item.id }])
    alert(`เพิ่ม ${item.name} ไปยังรายการที่ถูกใจแล้ว ✅`)
  }
}

// 💾 บันทึกคำสั่งซื้อ (เวอร์ชันปรับปรุง)
// 💾 บันทึกคำสั่งซื้อ (ปรับให้ตรง schema Supabase)
async function placeOrder() {
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError || !user) {
    alert('กรุณาเข้าสู่ระบบก่อนทำการสั่งซื้อ')
    return
  }

  try {
    console.log("🧾 เริ่มสร้างคำสั่งซื้อ...")
    console.log("ผู้ใช้:", user.id)
    console.log("สินค้า:", product)
    console.log("ยอดรวม:", totalPrice.value)

    // ✅ 1. เพิ่มข้อมูลลงในตาราง orders
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert([
        {
          user_id: user.id, // <- auth.users.id (uuid)
          total_amount: totalPrice.value,
          status: 'pending',
          payment_method: paymentMethod.value,
          payment_status: 'unpaid',
          shipping_address: form.value.address,
          shipping_type: shippingType.value,
          created_at: new Date().toISOString(),
        },
      ])
      .select('order_id') // ดึงเฉพาะ order_id กลับมา
      .single()

    if (orderError) throw orderError
    console.log("✅ สร้าง order สำเร็จ:", orderData)

    // ✅ 2. เพิ่มรายการสินค้าใน order_items
    const { error: itemError } = await supabase
      .from('order_items')
      .insert([
        {
          order_id: orderData.order_id, // ใช้ค่า uuid ที่ Supabase สร้าง
          product_id: Number(product.id),
          quantity: product.qty,
          price: product.price,
        },
      ])

    if (itemError) throw itemError
    console.log("✅ เพิ่มสินค้าใน order_items เรียบร้อย")

    // ✅ 3. (ทางเลือก) เพิ่มสินค้าแนะนำลง wishlist
    if (selectedItems.value.length > 0) {
      const wishlistData = selectedItems.value.map(pid => ({
        user_id: user.id,
        product_id: pid
      }))
      await supabase.from('wishlist').insert(wishlistData)
    }

    alert('✅ สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ')
    router.push('/orders')
  } catch (err) {
    console.error('❌ เกิดข้อผิดพลาดในการบันทึกคำสั่งซื้อ:', err)
    alert('❌ บันทึกคำสั่งซื้อไม่สำเร็จ กรุณาลองอีกครั้ง')
  }
}


</script>


<style scoped>
.checkout-container {
  display: flex;
  gap: 30px;
  max-width: 1100px;
  margin: 40px auto;
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}
.left-section {
  flex: 2;
}
.section-title {
  font-size: 1.4rem;
  margin-bottom: 10px;
  font-weight: bold;
}
.right-section {
  flex: 1.3;
  border-left: 1px solid #eee;
  padding-left: 20px;
}
/* 🛍 Product */
.product-card {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}
.product-img {
  width: 20%;
  height: auto;
  border-radius: 12px;
  object-fit: cover;
}
.product-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.price {
  font-weight: bold;
  color: #22c55e;
  margin-top: 8px;
}

/* 🚚 Shipping Time */
.shipping-time {
  margin-top: 20px;
  border-top: 1px solid #eee;
  padding-top: 15px;
}

/* ⭐ แนะนำพิเศษสำหรับคุณ */
.recommend-section {
  margin-top: 30px;
}

.recommend-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 12px;
}

.recommend-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 15px;
}

.recommend-card {
  background: #fafafa;
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 10px;
  text-align: center;
  transition: 0.3s ease;
  cursor: pointer;
}

.recommend-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.recommend-img {
  width: 100%;
  height: 100px;
  object-fit: contain;
  border-radius: 8px;
  background: white;
}

.recommend-info {
  margin-top: 6px;
}

.rec-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: #333;
  margin-bottom: 2px;
}

.rec-price {
  font-size: 0.85rem;
  color: #16a34a;
  font-weight: 600;
  margin-bottom: 5px;
}

.rec-btn {
  background: #22c55e;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: 0.3s;
}

.rec-btn:hover {
  background: #16a34a;
}


/* 🧾 Form */
.form-section {
  margin-bottom: 20px;
}
input[type="text"],
input[type="tel"],
input[type="number"],
input:not([type]) {
  width: 100%;
  padding: 10px;
  margin-top: 8px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

/* 💳 Summary */
.summary-card {
  background: #f3f4f6;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
}
.summary-line,
.summary-total {
  display: flex;
  justify-content: space-between;
  margin: 6px 0;
}
.summary-total {
  border-top: 1px solid #ccc;
  margin-top: 10px;
  padding-top: 10px;
  font-size: 1.1rem;
}

/* 💰 Pay button */
.pay-btn {
  margin-top: 20px;
  width: 100%;
  background: #22c55e;
  color: white;
  border: none;
  padding: 14px;
  font-size: 1.1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}
.pay-btn:hover {
  background: #16a34a;
}
</style>