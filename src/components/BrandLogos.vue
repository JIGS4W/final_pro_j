<template>
  <section class="brand-section">
    <h2>Brand Crazy Deals</h2>
    <div class="brand-logos">
      <div
        v-for="brand in brands"
        :key="brand.id"
        class="brand-logo"
        @click="$emit('filter', brand.name)"
      >
        <img
          :src="brand.logo"
          :alt="brand.name"
          class="brand-img"
        />
        <!-- <p class="brand-name">{{ brand.name }}</p> -->
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "BrandSection",
  data() {
    return {
      brands: [
        {
          id: 1,
          logo:
            "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/nk.png",
        },
        {
          id: 2,
          logo:
            "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/ad.png",
        },
        {
          id: 3,
          logo:
            "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/pm.png",
        },
        {
          id: 4,
          logo:
            "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/nb.png",
        },
        {
          id: 5,
          logo:
            "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/cv.png",
        },
        {
          id: 6,
          logo:
            "https://uneddpklgxugfvttvawe.supabase.co/storage/v1/object/public/brand/vn.png",
        },
      ],
    };
  },
};
</script>

<style scoped>
.brand-section {
  text-align: center;
  padding: 40px 0;
  background: transparent; /* เอาพื้นหลังออก */
}

.brand-section h2 {
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 30px;
  color: #333;
}

.brand-logos {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 60px; /* เพิ่มช่องว่างระหว่างโลโก้ */
}

.brand-logo {
  cursor: pointer;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.brand-logo:hover {
  transform: scale(1.08);
}

.brand-img {
  width: 100px;
  height: auto;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}


</style>
