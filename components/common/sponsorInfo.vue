<template>
  <v-container fluid class="main-container py-10">

    <!-- ░░█▀▀░█░█░█▀█░█▀▀░█░█░█▀▀░█░█░█▀▀░█░█░░ -->
    <!-- Previous Year Sponsors -->
    <!-- <div class="sponsor-section previous-box mb-16">
      <h2 class="text-center main-title">Previous year sponsors</h2>
      <p class="text-center subtitle">
        Sponsors dedicated to building remarkable experience!
      </p> -->

      <!-- <div class="previous-wrapper">
        <div class="previous-grid">
          <div v-for="(sponsor, index) in previousSponsors" :key="index">
            <a :href="sponsor.link" target="_blank">
              <v-img :src="getLogoPath(sponsor.logo)" :alt="sponsor.name" class="previous-logo" height="60" width="100"
                contain />
            </a>
          </div>
        </div>
      </div> -->
    <!-- </div> -->

    <!-- ░░█░█░█▀█░█▀▀░░█▀▀░█▀█░█▀▀░█▀█░█▄█░█▀▀░ -->

    <!-- Our Sponsors -->
    <div class="sponsor-section current-box">

      <h2 class="text-center main-title">Our Sponsors</h2>
      <p class="text-center subtitle">
        Sponsors dedicated to building remarkable experience!
      </p>

      <!-- Full-width categories -->
      <div v-for="(cat, index) in fullWidthSponsors" :key="index" class="category-block">

        <!-- Category Header Tab -->
        <div class="category-tab" :style="{ background: cat.color }">
          {{ cat.category }}
        </div>

        <!-- Category Box -->
        <div class="category-box">
          <div class="category-grid">
            <div v-for="(sponsor, idx) in cat.sponsors" :key="idx" class="category-item">
              <a :href="sponsor.link" target="_blank">
                <v-img :src="getLogoPath(sponsor.logo)" class="category-logo" height="100" width="140" contain />
              </a>
            </div>
          </div>
        </div>

      </div>

      <!-- Two-column categories -->
      <div class="two-column-wrapper">
        <div v-for="(cat, index) in twoColumnSponsors" :key="'two-col-' + index" class="two-column-block">

          <!-- Category Header Tab -->
          <div class="category-tab" :style="{ background: cat.color }">
            {{ cat.category }}
          </div>

          <!-- Category Box -->
          <div class="category-box">
            <div class="category-grid">
              <div v-for="(sponsor, idx) in cat.sponsors" :key="idx" class="category-item">
                <a :href="sponsor.link" target="_blank">
                  <v-img :src="getLogoPath(sponsor.logo)" class="category-logo" height="100" width="140" contain />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>

  </v-container>
</template>

<script setup>
import { computed } from "vue";
const { sponsorsData } = useJSONData(); // Ensure this loads the new JSON

/* Extract previous year sponsors */
const previousSponsors = computed(() => {
  return sponsorsData?.previousSponsors || [];
});

/* Extract current sponsors by category */
const currentSponsors = computed(() => {
  return sponsorsData?.currentSponsors || [];
});

/* Categories to display in two-column layout */
const twoColumnCategories = [
  "Communication Partner",
  "Podcast Partner",
  "Photography Partner",
  "Production Partner",
  "Swag Partner",
  "Knowledge Partner",
  "Sustainability Partner",
  "Ticketing Partner",
  "CFP Partner"
];

/* Separate full-width categories from two-column categories */
const fullWidthSponsors = computed(() => {
  return currentSponsors.value.filter(cat => !twoColumnCategories.includes(cat.category));
});

const twoColumnSponsors = computed(() => {
  return currentSponsors.value.filter(cat => twoColumnCategories.includes(cat.category));
});

/* Logo path */
function getLogoPath(logo) {
  return `/img/sponsors/${logo}`;
}
</script>

<style scoped>
.main-container {
  background: white;
}

/* Titles */
.main-title {
  font-size: 2rem;
  font-weight: 700;
}

.subtitle {
  color: #666;
  margin-bottom: 2rem;
}

/* Previous Year Grid */
.previous-wrapper {
  background: #f8f8f8;
  border-radius: 40px;
  border: 1.5px solid #ddd;
  padding: 3rem;
}

.previous-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 2rem;
}

.previous-logo {
  width: 140px;
  object-fit: contain;
}

/* Category Blocks */
.category-block {
  margin-bottom: 3rem;
}

.category-tab {
  font-size: 1.4rem;
  font-weight: 700;
  padding: 20px;
  border-radius: 40px;
  border: 1.5px solid #d0d0d0;
  margin-bottom: -10px;
}

.category-box {
  background: white;
  border: 1.5px solid #d0d0d0;
  border-radius: 40px;
  padding: 3rem;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 2rem;
}

.category-logo {
  width: 140px;
  object-fit: contain;
}


.main-container {
  background: white;
}

/* Titles */
.main-title {
  font-size: 2rem;
  font-weight: 700;
}

.subtitle {
  color: #666;
  margin-bottom: 2rem;
}

/* ---------- Previous Sponsors ---------- */
.previous-wrapper {
  background: #f8f8f8;
  border-radius: 40px;
  border: 1.5px solid #ddd;
  padding: 2.5rem 2rem;
}

.previous-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.8rem;
}

.previous-grid>div {
  flex: 0 1 18%;
  min-width: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.previous-logo {
  width: 100%;
  max-height: 60px;
  object-fit: contain;
  transition: 0.2s ease;
}

.previous-logo:hover {
  transform: scale(1.06);
}


/* ---------- Category Blocks ---------- */
.category-block {
  margin-bottom: 3rem;
}

/* Two-column wrapper */
.two-column-wrapper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.two-column-block {
  margin-bottom: 0;
}

.category-tab {
  font-size: 1.3rem;
  font-weight: 700;
  padding: 16px 20px;
  border-radius: 32px;
  border: 1.5px solid #d0d0d0;
  margin-bottom: -8px;
}

/* White content card */
.category-box {
  background: white;
  border: 1.5px solid #d0d0d0;
  border-radius: 32px;
  padding: 2rem 1.5rem;
}

/* Flexible grid for logos */
.category-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.8rem;
}

.category-item {
  flex: 0 1 22%;
  min-width: 140px;
  height: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Logo image */
.category-logo {
  width: 100%;
  height: 100%;
  max-height: 60px;
  object-fit: contain;
  transition: 0.2s ease;
}

.category-logo:hover {
  transform: scale(1.06);
}


/* ---------- Responsive ---------- */
@media (max-width: 1200px) {
  .category-item {
    flex: 0 1 28%;
  }

  .previous-grid>div {
    flex: 0 1 22%;
  }
}

@media (max-width: 1024px) {
  /* Show 2 columns on tablets */
  .two-column-wrapper {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 800px) {

  .category-item,
  .previous-grid>div {
    flex: 0 1 32%;
  }
}

@media (max-width: 768px) {
  /* Collapse to single column on mobile */
  .two-column-wrapper {
    grid-template-columns: 1fr;
  }

  .two-column-block {
    margin-bottom: 3rem;
  }
}

@media (max-width: 500px) {

  .category-item,
  .previous-grid>div {
    flex: 0 1 48%;
    min-width: 120px;
  }

  .category-logo,
  .previous-logo {
    max-height: 48px;
  }

  .main-title {
    font-size: 1.6rem;
  }
}
</style>
