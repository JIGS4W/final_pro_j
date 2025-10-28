<template>
  <div class="relative" @click.stop="toggleDropdown">
    <!-- รูปโปรไฟล์ -->
    <img
      :src="avatarUrl || '/default-avatar.png'"
      class="w-10 h-10 rounded-full cursor-pointer border"
      alt="Profile"
    />

    <!-- เมนู dropdown -->
    <div
      v-if="showDropdown"
      class="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50"
    >
      <router-link
        to="/profile"
        class="block px-4 py-2 hover:bg-gray-100 text-gray-700"
      >
        ⚙️ ตั้งค่าบัญชี
      </router-link>
      <button
        @click="signOut"
        class="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
      >
        🚪 ลงชื่อออก
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'vue-router'

const showDropdown = ref(false)
const avatarUrl = ref('')
const router = useRouter()

// โหลด avatar จาก users table
onMounted(async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return
  const { data } = await supabase.from('users').select('avatar_url').eq('id', user.id).single()
  avatarUrl.value = data?.avatar_url || ''
})

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const signOut = async () => {
  await supabase.auth.signOut()
  router.push('/login')
  showDropdown.value = false
}

// ปิด dropdown เมื่อคลิกนอกกรอบ
document.addEventListener('click', () => showDropdown.value = false)
</script>
