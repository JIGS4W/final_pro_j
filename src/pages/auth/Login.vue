  <template>
    <div class="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <div class="auth-card bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-gray-200">
        
        <!-- Logo -->
        <div class="flex flex-col items-center mb-6">
          <i class="fa-solid fa-shoe-prints text-blue-600 text-4xl mb-2"></i>
          <h1 class="text-2xl font-bold text-gray-800">ShoeSpace</h1>
          <p class="text-gray-500 text-sm">เข้าสู่ระบบหรือสมัครสมาชิก</p>
        </div>

        <!-- Tabs -->
        <div class="flex mb-6 bg-gray-100 rounded-lg overflow-hidden">
          <button
            :class="isLogin ? 'bg-blue-600 text-white' : 'text-gray-600'"
            class="flex-1 py-2 text-center font-semibold transition-all"
            @click="isLogin = true"
          >
            <i class="fa-solid fa-right-to-bracket mr-1"></i> เข้าสู่ระบบ
          </button>
          <button
            :class="!isLogin ? 'bg-green-600 text-white' : 'text-gray-600'"
            class="flex-1 py-2 text-center font-semibold transition-all"
            @click="isLogin = false"
          >
            <i class="fa-solid fa-user-plus mr-1"></i> สมัครสมาชิก
          </button>
        </div>

        <!-- Login Form -->
        <div v-if="isLogin" class="space-y-4">
          <div>
            <label class="block text-gray-700 font-medium mb-1">อีเมล</label>
            <input v-model="loginEmail" type="email" placeholder="กรอกอีเมลของคุณ" class="input-field" />
          </div>
          <div class="relative">
            <label class="block text-gray-700 font-medium mb-1">รหัสผ่าน</label>
            <input
              :type="showLoginPassword ? 'text' : 'password'"
              v-model="loginPassword"
              placeholder="กรอกรหัสผ่าน"
              class="input-field"
            />
            <button type="button" class="absolute right-3 top-9 text-gray-500" @click="showLoginPassword = !showLoginPassword">
              <i :class="showLoginPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
            </button>
          </div>

          <button @click="handleLogin" class="btn-primary bg-blue-600 hover:bg-blue-700">
            <i class="fa-solid fa-right-to-bracket mr-1"></i> เข้าสู่ระบบ
          </button>

          <div class="flex items-center my-4">
            <div class="flex-grow border-t border-gray-300"></div>
            <span class="mx-2 text-gray-400 text-sm">หรือ</span>
            <div class="flex-grow border-t border-gray-300"></div>
          </div>

          <div class="flex justify-center gap-3">
            <button @click="handleOAuth('google')" class="btn-oauth flex items-center justify-center gap-2">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" class="w-5 h-5" alt="google" />
              Google
            </button>
            <button @click="handleOAuth('apple')" class="btn-oauth flex items-center justify-center gap-2">
              <i class="fa-brands fa-apple text-xl"></i> Apple
            </button>
          </div>
        </div>

        <!-- Register Form -->
        <div v-else class="space-y-4">
          <div>
            <label class="block text-gray-700 font-medium mb-1">ชื่อ-นามสกุล</label>
            <input v-model="regFullName" type="text" placeholder="กรอกชื่อ-นามสกุล" class="input-field" />
          </div>

          <div>
            <label class="block text-gray-700 font-medium mb-1">อีเมล</label>
            <input v-model="regEmail" type="email" placeholder="กรอกอีเมลของคุณ" class="input-field" />
          </div>

          <!-- ✅ เพิ่มเบอร์โทร -->
          <div>
            <label class="block text-gray-700 font-medium mb-1">เบอร์โทรศัพท์</label>
            <input v-model="regPhone" type="tel" placeholder="กรอกเบอร์โทรศัพท์" class="input-field" />
          </div>

          <div class="relative">
            <label class="block text-gray-700 font-medium mb-1">รหัสผ่าน</label>
            <input
              :type="showRegPassword ? 'text' : 'password'"
              v-model="regPassword"
              placeholder="กรอกรหัสผ่าน"
              class="input-field"
            />
            <button type="button" class="absolute right-3 top-9 text-gray-500" @click="showRegPassword = !showRegPassword">
              <i :class="showRegPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
            </button>
          </div>

          <button @click="handleRegister" class="btn-primary bg-green-600 hover:bg-green-700">
            <i class="fa-solid fa-user-plus mr-1"></i> สมัครสมาชิก
          </button>
        </div>


      </div>
    </div>
  </template>

  <script setup>
  import { ref } from 'vue'
  import { supabase } from '@/lib/supabase.js'
  import { useRouter } from 'vue-router'
  import { useUserStore } from '@/stores/userStore'
  import { registerWithEmail, loginWithEmail } from '@/lib/auth.js' // ✅ import เข้ามาใช้

  const userStore = useUserStore()
  const router = useRouter()

  // const regPhone = ref('')

  // state: toggle login / register
  const isLogin = ref(true)

  // --- login state ---
  const loginEmail = ref('')
  const loginPassword = ref('')
  const showLoginPassword = ref(false)

  // --- register state ---
  const regFullName = ref('')
  const regEmail = ref('')
  const regPassword = ref('')
  const regPhone = ref('')
  const showRegPassword = ref(false)

  // --- login function ---
  const handleLogin = async () => {
    if (!loginEmail.value || !loginPassword.value) {
      alert('กรุณากรอกอีเมลและรหัสผ่าน')
      return
    }

    try {
      const data = await loginWithEmail({
        email: loginEmail.value.trim(),
        password: loginPassword.value
      })

      if (!data.user?.email_confirmed_at) {
        alert('กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ')
        return
      }

      localStorage.setItem('user', JSON.stringify({
        id: data.user.id,
        email: data.user.email
      }))
      userStore.setUser(data.user)
      alert('เข้าสู่ระบบสำเร็จ!')
      router.push('/')
    } catch (err) {
      alert(err.message)
    }
  }

  // --- register function ---
  const handleRegister = async () => {
    // if (!regFullName.value || !regEmail.value || !regPassword.value) {
    //   alert('กรุณากรอกข้อมูลให้ครบถ้วน')
    //   return
    // }
    if (!regFullName.value || !regEmail.value || !regPhone.value || !regPassword.value) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน')
      return
    }


    try {
      // ✅ เรียกใช้ฟังก์ชัน register จาก lib/auth.js
      const { user, warning } = await registerWithEmail({
        full_name: regFullName.value.trim(),
        email: regEmail.value.trim(),
        phone: regPhone.value.trim(),
        password: regPassword.value
      })

      if (warning) {
        console.warn('Register warning:', warning)
      }

      if (user) {
        alert('สมัครสมาชิกสำเร็จ! โปรดยืนยันอีเมลก่อนเข้าสู่ระบบ')
        isLogin.value = true
      }
    } catch (err) {
      alert(err.message)
    }
  }

  // --- OAuth login (ไม่แตะ)
  const handleOAuth = async (provider) => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({ provider })
      if (error) throw error
    } catch (err) {
      alert(err.message)
    }
  }
  </script>



  <style scoped>
  .input-field {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .input-field:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
    outline: none;
  }

  .btn-primary {
    width: 100%;
    color: white;
    font-weight: 600;
    border-radius: 8px;
    padding: 10px;
    transition: 0.2s;
  }

  .btn-oauth {
    flex: 1;
    padding: 10px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-weight: 500;
    color: #333;
    transition: background 0.2s;
  }
  .btn-oauth:hover {
    background-color: #f3f4f6;
  }
  </style>
