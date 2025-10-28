// src/stores/userStore.js
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { supabase } from '@/lib/supabase'

export const useUserStore = defineStore('user', () => {
  const user = ref({
    id: null,
    email: '',
    full_name: '',
    phone: '',
    avatar_url: null,
  })

  const isLoggedIn = ref(false)

  const setUser = (data) => {
    user.value = {
      id: data.id || null,
      email: data.email || '',
      full_name: data.full_name || '',
      phone: data.phone || '',
      avatar_url: data.avatar_url || null,
    }
    isLoggedIn.value = !!data?.id
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user.value))
    }
  }

  const loadFromStorage = () => {
    if (typeof window === 'undefined') return
    const u = localStorage.getItem('user')
    if (u) setUser(JSON.parse(u))
  }

  const loadFromSupabase = async () => {
    const { data: { user: supaUser }, error } = await supabase.auth.getUser()
    if (error || !supaUser) {
      await logout()
      return
    }

    const { data: profile } = await supabase
      .from('users')
      .select('full_name, phone, avatar_url')
      .eq('user_id', supaUser.id)
      .single()

    setUser({
      id: supaUser.id,
      email: supaUser.email,
      full_name: profile?.full_name || '',
      phone: profile?.phone || '',
      avatar_url: profile?.avatar_url || null,
    })
  }

  // ✅ ฟังก์ชันอัปเดต Avatar
  const updateAvatar = (url) => {
    user.value.avatar_url = url
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user.value))
    }
  }

  // ✅ ฟังก์ชันอัปเดตข้อมูลผู้ใช้ (ชื่อ, เบอร์, ที่อยู่, avatar)
  const updateProfile = async (data) => {
    const { data: { user: supaUser } } = await supabase.auth.getUser()
    if (!supaUser) return alert('กรุณาเข้าสู่ระบบก่อน')

    const updates = {
      full_name: data.full_name,
      phone: data.phone,
      address: data.address,
      avatar_url: data.avatar_url,
      updated_at: new Date(),
    }

    const { error } = await supabase.from('users').update(updates).eq('user_id', supaUser.id)
    if (error) throw error

    // อัปเดตใน store
    setUser({ ...user.value, ...updates })
  }

  const logout = async () => {
    await supabase.auth.signOut()
    user.value = { id: null, email: '', full_name: '', phone: '', avatar_url: null }
    isLoggedIn.value = false
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user')
    }
  }

  return {
    user,
    isLoggedIn,
    setUser,
    loadFromStorage,
    loadFromSupabase,
    updateAvatar,
    updateProfile,
    logout,
  }
})
