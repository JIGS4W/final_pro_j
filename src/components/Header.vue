<template>
  <header class="header">
    <!-- โลโก้ -->
    <div class="logo">
      <div class="app-logo">👟</div>
      <span>Shoe_Shop</span>
    </div>

    <!-- เมนูหลัก -->
    <nav class="nav">
      <router-link to="/" class="nav-link">Homepage</router-link>
      <router-link to="/products" class="nav-link">Product</router-link>
    </nav>

    <!-- ช่องค้นหา -->
    <div class="search-bar">
      <input
        type="text"
        v-model="query"
        placeholder="ค้นหาสินค้า..."
        @keydown.enter="searchProducts"
        @input="checkClear"
      />
      <button class="search-btn" @click="searchProducts">
        <i class="fa-solid fa-magnifying-glass"></i>
      </button>
    </div>

    <!-- ปุ่มผู้ใช้ -->
    <div class="user-actions">
      <!-- Wishlist -->
      <div class="icon-btn" @click="goWishlist">
        <i class="fa-regular fa-heart"></i>
        <span v-if="wishlistCount > 0" class="badge">{{ wishlistCount }}</span>
      </div>

      <!-- ผู้ใช้ -->
      <div v-if="!userStore.isLoggedIn">
        <router-link to="/auth/login" class="icon-btn">
          <i class="fa-regular fa-user"></i>
        </router-link>
      </div>

      <div v-else class="profile-menu-wrapper">
        <!-- Avatar / User Icon -->
        <div class="icon-btn flex items-center gap-2" @click="toggleProfileMenu">
          <img
            v-if="userStore.user.avatar_url"
            :src="userStore.user.avatar_url"
            alt="Avatar"
            class="w-8 h-8 rounded-full object-cover"
          />
          <i v-else class="fa-regular fa-user"></i>
        </div>

        <!-- Dropdown เมนู -->
        <div v-if="showProfileMenu" class="profile-menu">
          <div class="profile-header">
            <div class="avatar-wrapper">
              <img
                v-if="userStore.user.avatar_url"
                :src="userStore.user.avatar_url"
                alt="Avatar"
                class="avatar"
              />
              <i
                v-else
                class="fa-solid fa-face-sad-cry avatar"
                style="color: #FFD43B;"
              ></i>
            </div>
            <span class="email">{{ userStore.user.email || 'ไม่พบอีเมล' }}</span>
          </div>

          <hr class="divider" />

          <!-- ตั้งค่าบัญชี -->
          <p class="menu-item" @click="goToProfile">
            <i class="fa-regular fa-user mr-2"></i> ตั้งค่าบัญชีผู้ใช้
          </p>

          <!-- ออกจากระบบ -->
          <p class="menu-item" @click="logout">
            <i class="fa-solid fa-right-from-bracket mr-2"></i> ลงชื่อออก
          </p>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted, onBeforeUnmount } from 'vue'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useUserStore } from '@/stores/userStore'

const router = useRouter()
const query = ref('')
const showProfileMenu = ref(false)

const wishlistStore = useWishlistStore()
const userStore = useUserStore()

// ✅ โหลดข้อมูลผู้ใช้และ Wishlist
onMounted(async () => {
  await userStore.loadFromStorage()
  await userStore.loadFromSupabase()
  await wishlistStore.loadWishlist()

  // ✅ sync avatar ล่าสุดจาก localStorage
  userStore.user.avatar_url = userStore.user.avatar_url || ''
})


// ✅ จำนวนสินค้าใน wishlist
const wishlistCount = computed(() => wishlistStore.wishlist.length)

// ✅ ฟังก์ชัน dropdown
const toggleProfileMenu = () => (showProfileMenu.value = !showProfileMenu.value)
const goToProfile = () => {
  showProfileMenu.value = false
  router.push('/profile')
}

// ✅ ออกจากระบบ
const logout = async () => {
  await userStore.logout()
  wishlistStore.wishlist = []
  router.push('/')
  showProfileMenu.value = false
}

// ✅ ค้นหาสินค้า
const searchProducts = () => {
  const q = query.value.trim()
  if (q) router.push({ path: '/products', query: { q } })
  else router.push('/products')
}
const checkClear = () => {
  if (!query.value.trim()) router.push('/products')
}

// ✅ เข้าหน้า wishlist
const goWishlist = () => {
  if (!userStore.isLoggedIn) return router.push('/auth/login')
  router.push('/wishlist')
}

const handleClickOutside = (event) => {
  const menu = document.querySelector('.profile-menu-wrapper')
  if (menu && !menu.contains(event.target)) {
    showProfileMenu.value = false
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', handleClickOutside))
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  padding: 12px 32px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: bold;
  font-size: 1.2rem;
  color: #333;
}

.nav {
  display: flex;
  gap: 10px;
}

.nav-link {
  color: #555;
  text-decoration: none;
  font-weight: 500;
  transition: 0.3s;
}

.nav-link:hover {
  color: #ff4444;
}

.search-bar {
  flex: 1;
  max-width: 300px;
  margin: 0 16px;
}

.search-bar input {
  width: 100%;
}

.search-btn {
  background: #ff4444;
  color: white;
  border: none;
  padding: 6px 10px;
  cursor: pointer;
  border-radius: 50%;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 30px;
  position: relative;
}

.icon-btn {
  position: relative;
  color: #333;
  font-size: 1.2rem;
  cursor: pointer;
  transition: 0.2s;
}

.icon-btn:hover {
  color: #ff4444;
}

.badge {
  position: absolute;
  top: -4px;
  right: -8px;
  background: #ff4444;
  color: white;
  font-size: 0.7rem;
  padding: 2px 5px;
  border-radius: 50%;
}

.profile-menu-wrapper {
  position: relative;
}

.profile-menu {
  position: absolute;
  width: 240px;
  right: 0;
  top: 44px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  z-index: 2000;
}

.profile-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  gap: 10px;
}

.avatar-wrapper {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  font-size: 25px;
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.email {
  font-weight: 600;
  font-size: 0.95rem;
  color: #333;
  word-break: break-all;
}

.divider {
  border: none;
  border-top: 1px solid #eee;
  margin: 0;
}

.menu-item {
  padding: 10px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: 0.2s;
  font-size: 0.95rem;
  color: #333;
}

.menu-item:hover {
  background: #f2f2f2;
}
</style>
