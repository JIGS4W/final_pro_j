<template>
  <section class="banner-section">
    <div class="banner-container">
      <div v-for="(banner, index) in banners" :key="index" class="banner-slide" :class="{ active: index === current }">
        <img :src="banner" alt="Banner" />
      </div>
    </div>
    <button class="banner-btn prev" @click="change(-1)">
      <i class="fa-solid fa-angle-left"></i>
    </button>
    <button class="banner-btn next" @click="change(1)">
      <i class="fa-solid fa-angle-right"></i>
    </button>
  </section>
</template>

<script>
export default {
  data() {
    return {
      current: 0,
      banners: [
        "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/banner/1.png",
        "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/banner/2.png",
        "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/banner/3.png",
        "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/banner/4.png",
        "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/banner/5.png",
        "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/banner/6.png",
      ],
    };
  },
  methods: {
    change(dir) {
      this.current = (this.current + dir + this.banners.length) % this.banners.length;
    },
  },
  mounted() {
    this.timer = setInterval(() => this.change(1), 5000);
  },
  beforeUnmount() {
    clearInterval(this.timer);
  }
};
</script>
