<template>
  <div class="max-w-3xl mx-auto mt-6 p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-gray-700">ข้อมูลผู้ใช้</h2>

    <!-- รูปโปรไฟล์ + preview -->
    <div class="flex items-center gap-6 mb-6">
      <img
        :src="previewAvatar || avatarUrl || '/default-avatar.png'"
        alt="Avatar"
        class="w-24 h-24 rounded-full object-cover border border-gray-300"
      />
      <div class="flex flex-col gap-2">
        <label
          class="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition text-center"
        >
          เลือกรูปใหม่
          <input type="file" class="hidden" @change="previewImage" />
        </label>
        <div class="flex gap-2">
          <button
            v-if="previewAvatar"
            @click="uploadAvatar"
            class="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            อัปโหลดรูป
          </button>
          <button
            v-if="avatarUrl"
            @click="removeAvatar"
            class="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
          >
            ลบรูปเดิม
          </button>
        </div>
        <p v-if="avatarError" class="text-red-500 text-sm">{{ avatarError }}</p>
      </div>
    </div>

    <!-- ฟอร์มข้อมูล -->
    <div class="space-y-4">
      <div>
        <label class="block text-gray-600 mb-1">อีเมล (ล็อกอิน)</label>
        <input
          type="email"
          :value="email"
          disabled
          class="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-100 cursor-not-allowed"
        />
      </div>

      <div>
        <label class="block text-gray-600 mb-1">ชื่อเต็ม</label>
        <input
          v-model="full_name"
          placeholder="ชื่อเต็ม"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div>
        <label class="block text-gray-600 mb-1">เบอร์โทร</label>
        <input
          v-model="phone"
          placeholder="เบอร์โทร"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div>
        <label class="block text-gray-600 mb-1">ที่อยู่</label>
        <textarea
          v-model="address"
          placeholder="ที่อยู่"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400"
        ></textarea>
      </div>

      <button
        @click="updateProfile"
        class="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition mt-4"
      >
        บันทึกข้อมูล
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabase'
import { useUserStore } from '@/stores/userStore'
import Swal from 'sweetalert2'

const userStore = useUserStore()

const full_name = ref('')
const phone = ref('')
const address = ref('')
const email = ref('')
const avatarUrl = ref('')
const previewAvatar = ref(null)
const avatarError = ref('')

// โหลดข้อมูลผู้ใช้
onMounted(async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return
  email.value = user.email

  const { data } = await supabase.from('users').select('*').eq('user_id', user.id).single()
  full_name.value = data.full_name
  phone.value = data.phone
  address.value = data.address
  avatarUrl.value = data.avatar_url || null
})

// ✅ preview รูปก่อนอัปโหลด
const previewImage = (event) => {
  const file = event.target.files[0]
  if (!file) return
  const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg']
  const maxSize = 2 * 1024 * 1024
  if (!allowedTypes.includes(file.type)) {
    avatarError.value = 'รองรับเฉพาะไฟล์ PNG/JPG/JPEG'
    return
  }
  if (file.size > maxSize) {
    avatarError.value = 'ขนาดไฟล์ต้องไม่เกิน 2MB'
    return
  }
  avatarError.value = ''
  previewAvatar.value = URL.createObjectURL(file)
}

// ✅ อัปโหลดรูปจริงไป Supabase
const uploadAvatar = async () => {
  const fileInput = document.querySelector('input[type="file"]')
  const file = fileInput.files[0]
  if (!file) return Swal.fire('แจ้งเตือน', 'กรุณาเลือกไฟล์', 'warning')

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return Swal.fire('ผิดพลาด', 'กรุณาเข้าสู่ระบบก่อน', 'error')

  const filePath = `avatars/${user.id}-${file.name}`
  const { error } = await supabase.storage.from('avatars').upload(filePath, file, { upsert: true })
  if (error) return Swal.fire('ผิดพลาด', 'อัปโหลดล้มเหลว', 'error')

  const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(filePath)

  avatarUrl.value = publicUrl
  previewAvatar.value = null
  await supabase.from('users').update({ avatar_url: publicUrl }).eq('user_id', user.id)
  userStore.updateAvatar(publicUrl)

  Swal.fire('สำเร็จ!', 'อัปโหลดรูปเรียบร้อยแล้ว', 'success')
}

// ✅ ลบรูปโปรไฟล์
const removeAvatar = async () => {
  if (!avatarUrl.value) return

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return Swal.fire('ผิดพลาด', 'กรุณาเข้าสู่ระบบก่อน', 'error')

  const fileName = avatarUrl.value.split('/').pop()
  await supabase.storage.from('avatars').remove([`avatars/${fileName}`])
  await supabase.from('users').update({ avatar_url: null }).eq('user_id', user.id)

  avatarUrl.value = null
  userStore.updateAvatar(null)
  Swal.fire('ลบเรียบร้อย', 'รูปโปรไฟล์ถูกลบแล้ว', 'success')
}

// ✅ อัปเดตข้อมูลผู้ใช้
const updateProfile = async () => {
  if (!full_name.value.trim()) return Swal.fire('กรุณากรอกชื่อเต็ม', '', 'warning')
  if (!phone.value.trim() || isNaN(phone.value)) return Swal.fire('เบอร์โทรไม่ถูกต้อง', '', 'warning')

  await userStore.updateProfile({
    full_name: full_name.value,
    phone: phone.value,
    address: address.value,
    avatar_url: avatarUrl.value,
  })

  Swal.fire('สำเร็จ', 'อัปเดตข้อมูลเรียบร้อย', 'success')
}
</script>
