<template>
  <div class="container mx-auto p-6">
    <h2 class="text-2xl font-semibold mb-4">ประวัติคำสั่งซื้อ</h2>

    <div v-if="loading" class="text-gray-500">กำลังโหลดข้อมูล...</div>
    <div v-else-if="orders.length === 0" class="text-gray-500">ยังไม่มีคำสั่งซื้อ</div>

    <div v-else class="space-y-4">
      <div
        v-for="order in orders"
        :key="order.order_id"
        class="border p-4 rounded-lg shadow-sm"
      >
        <div class="flex justify-between items-center mb-2">
          <p class="font-medium">รหัสคำสั่งซื้อ: {{ order.order_id }}</p>
          <span
            class="px-3 py-1 rounded-full text-sm capitalize"
            :class="order.status === 'pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'"
          >
            {{ order.status }}
          </span>
        </div>

        <p>ยอดรวม: ฿{{ order.total_amount }}</p>
        <p>ชำระโดย: {{ order.payment_method }}</p>
        <p>ที่อยู่จัดส่ง: {{ order.shipping_address }}</p>
        <p>วันที่สั่ง: {{ formatDate(order.created_at) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabase'

const orders = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    // ✅ ดึง user ปัจจุบันจาก Supabase Auth
    const { data: { user }, error: userError } = await supabase.auth.getUser()
    if (userError) throw userError
    if (!user) return

    // ✅ ดึงข้อมูล orders ของ user
    const { data, error } = await supabase
      .from('orders')
      .select('order_id, total_amount, status, payment_method, shipping_address, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) throw error

    orders.value = data
  } catch (err) {
    console.error('❌ Error fetching orders:', err.message)
  } finally {
    loading.value = false
  }
})

// ✅ ฟังก์ชันช่วย format วันที่
const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleString('th-TH', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })
}
</script>
