<template>
  <div class="profile-menu" @click="toggle">
    <div class="profile-avatar">
      <img v-if="avatar" :src="avatar" alt="avatar" />
      <span v-else>{{ initials }}</span>
    </div>
    <div class="name">{{ adminName }}</div>

    <div v-if="open" class="dropdown">
      <a class="dropdown-item" @click="goto('settings')">โปรไฟล์</a>
      <a class="dropdown-item" @click="goto('account')">บัญชี</a>
      <a class="dropdown-item" @click="logout">ออกจากระบบ</a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProfileMenu',
  data() {
    return {
      open: false,
      adminName: localStorage.getItem('adminName') || 'Admin',
      avatar: localStorage.getItem('adminAvatar') || null
    };
  },
  computed: {
    initials() {
      return this.adminName ? this.adminName.charAt(0).toUpperCase() : 'A';
    }
  },
  methods: {
    toggle() { this.open = !this.open },
    goto(page) {
      this.open = false;
      if (page === 'settings') this.$router.push({ name: 'settings' });
      else if (page === 'account') this.$router.push({ name: 'adminAccount' });
    },
    logout() {
      this.open = false;
      alert('✅ ออกจากระบบเรียบร้อย');
      this.$router.push({ name: 'login' });
    }
  },
  mounted() {
    document.addEventListener('click', e => {
      if (!this.$el.contains(e.target)) this.open = false;
    });
    // อัปเดตชื่อและรูปเมื่อแก้ไขในหน้า AdminAccount.vue
    window.addEventListener('storage', () => {
      this.adminName = localStorage.getItem('adminName') || 'Admin';
      this.avatar = localStorage.getItem('adminAvatar') || null;
    });
  }
};
</script>

<style scoped>
.profile-menu { position: relative; display: flex; align-items: center; gap: 8px; cursor: pointer; }
.profile-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-color, #6366f1);
  color: #fff;
  font-weight: 600;
}
.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.dropdown {
  position: absolute;
  right: 0;
  top: 48px;
  background: var(--card-bg, #fff);
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  min-width: 160px;
  overflow: hidden;
  z-index: 100;
}
.dropdown-item { padding: 10px 12px; display: block; cursor: pointer; border-bottom: 1px solid rgba(0,0,0,0.04); }
.dropdown-item:last-child { border-bottom: 0; }
.dropdown-item:hover { background: rgba(0,0,0,0.05); }
.name { font-size: 14px; font-weight: 600; }
</style>
