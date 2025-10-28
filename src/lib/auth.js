// src/lib/auth.js
import { supabase } from './supabase.js'

// ✅ สมัครสมาชิก
export async function registerWithEmail({ full_name, email, phone, password }) {
  try {
    // 1️⃣ สมัครผ่านระบบ Auth
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (signUpError) throw signUpError

    // 2️⃣ เมื่อสมัครสำเร็จ ให้เพิ่มข้อมูลในตาราง users (ถ้ายังไม่มี)
    const user = signUpData.user
    if (user) {
      const { data: existingUser } = await supabase
        .from('users')
        .select('user_id')
        .eq('email', email)
        .maybeSingle()

      if (!existingUser) {
        const { error: insertError } = await supabase.from('users').insert([
          {
            full_name,
            email,
            phone,
            status: 'active',
            role: 'user',
            total_spent: 0,
          },
        ])
        if (insertError) console.error('Insert user table error:', insertError)
      }
    }

    return { user: signUpData.user }
  } catch (err) {
    console.error('Register Error:', err.message)
    throw new Error(err.message)
  }
}

// ✅ เข้าสู่ระบบ
export async function loginWithEmail({ email, password }) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    return data
  } catch (err) {
    console.error('Login Error:', err.message)
    throw new Error(err.message)
  }
}
