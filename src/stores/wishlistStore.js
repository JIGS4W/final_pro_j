import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { supabase } from '@/lib/supabase.js'

export const useWishlistStore = defineStore('wishlist', () => {
  const wishlist = ref([])

  const loadWishlist = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('wishlists')
      .select('product_id, products(*)')
      .eq('user_id', user.id)

    if (!error && data) {
      wishlist.value = data.map(w => ({ ...w.products }))
    }
  }

  const toggleWishlist = async (product) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return alert('กรุณาเข้าสู่ระบบก่อน')

    const index = wishlist.value.findIndex(p => p.product_id === product.product_id)
    if (index !== -1) {
      wishlist.value.splice(index, 1)
      await supabase
        .from('wishlists')
        .delete()
        .eq('user_id', user.id)
        .eq('product_id', product.product_id)
    } else {
      wishlist.value.push(product)
      await supabase
        .from('wishlists')
        .insert([{ user_id: user.id, product_id: product.product_id }])
    }
  }

  // ✅ ประกาศ isInWishlist ก่อน watch
  const isInWishlist = (id) => wishlist.value.some(p => p.product_id === id)

  // watch เพื่อเก็บ localStorage
  watch(
    wishlist,
    (newVal) => {
      localStorage.setItem('wishlist', JSON.stringify(newVal))
    },
    { deep: true }
  )

  return { wishlist, loadWishlist, toggleWishlist, isInWishlist } // ✅ return ทุกตัว
})
