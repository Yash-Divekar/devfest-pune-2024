<template>
  <v-container fluid class="pt-0 mt-0">
    <div class="hero-media">
      <v-img class="left-hero" alt="logo" src="assets/img/left-hero.svg" lazy-src="assets/img/left-hero.svg"></v-img>
      <div class="iframe-wrap">
        <video src="/assets/img/hero-video-new.webm" autoplay muted loop playsinline aria-hidden="true"></video>
      </div>
      <div class="hero-btn-row">
        <v-btn rounded size="large" to="/sponsors" color="#FFD427" style="
          border: 1.5px solid #1e1e1e;
          color: black;
          text-transform: none;
        " variant="flat">Sponsors</v-btn>
        <v-btn v-if="
          mainData.eventInfo &&
          mainData.eventInfo.registeration.link.length &&
          new Date(mainData.eventInfo.registeration.end_date) > new Date()
        " rounded size="large" color="#FFD427" :to="'/register'"
          style="border: 1.5px solid #1e1e1e; color: black; text-decoration: none;" variant="flat" class="right-btn">
          Register Now
        </v-btn>
      </div>
    </div>
    <div class="date-location">
      <span class="mr-4">
        <v-icon class="mr-1" st>mdi-calendar-month</v-icon>
        {{ mainData.eventInfo.date }}
      </span>
      <span class="mr-4">
        <v-icon class="mr-1">mdi-map-legend</v-icon>
        <a :href="mainData.eventInfo.venue.map_link" target="_blank" style="color:black">
          {{ mainData.eventInfo.venue.address }}
        </a>
      </span>
    </div>
    <v-img rounded src="/assets/img/ai-impact-summit.png" alt="AI Impact Summit 2026" style="padding-top:15px;" class="summit-logo-standalone" contain></v-img>
    <div class="hero-text">
      <p class="mt-8" :style="{ maxWidth: '100%' }">
        {{ mainData.eventInfo.description.short }}
      </p>
      <p class="mt-2 mb-8" :style="{ maxWidth: '100%' }">
        {{ mainData.eventInfo.description.additionalText }}
      </p>
    </div>
  </v-container>
</template>

<script setup>
import { useDisplay } from "vuetify";
const { width, mobile } = useDisplay();
const screenWidth = ref(width);
const { mainData } = useJSONData();
</script>

<style scoped>
.responsive-h1 {
  font-size: 250%;
  line-height: 100%;
}

.header-img {
  right: 20px;
}

.v-container.my-md-10 {
  margin-top: 15px !important;
}


.hero-media {
  position: relative;
  width: 100%;
  max-width: 100%;
  margin-left: 0;
}

.left-hero {
  position: absolute;
  top: 10%;
  left: 0;
  width: 35vw;
  max-width: 420px;
  height: auto;
  object-fit: contain;

}

.iframe-wrap {
  width: 100%;
  height: 0;
  padding-bottom: 56.25%;
  /* 16:9 ratio */
  overflow: hidden;
}

.iframe-wrap video,
.iframe-wrap iframe {
  position: absolute;
  left: 0;
  top: 10%;
  width: 100%;
  height: 80%;
  object-fit: cover;
}

.iframe-wrap {
  -webkit-mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 906 403"><path d="M401 1H866C887.539 1 905 18.4609 905 40V287.5C905 309.039 887.539 326.5 866 326.5H487.25C465.849 326.5 448.5 343.849 448.5 365.25C448.5 385.546 432.046 402 411.75 402H288.946C268.65 402 252.196 385.546 252.196 365.25C252.196 343.849 234.847 326.5 213.446 326.5H40C18.4609 326.5 1 309.039 1 287.5V124C1 102.461 18.4609 85 40 85H321C343.644 85 362 66.6437 362 44V40C362 18.4609 379.461 1 401 1Z" fill="black"/></svg>');
  mask-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 906 403"><path d="M401 1H866C887.539 1 905 18.4609 905 40V287.5C905 309.039 887.539 326.5 866 326.5H487.25C465.849 326.5 448.5 343.849 448.5 365.25C448.5 385.546 432.046 402 411.75 402H288.946C268.65 402 252.196 385.546 252.196 365.25C252.196 343.849 234.847 326.5 213.446 326.5H40C18.4609 326.5 1 309.039 1 287.5V124C1 102.461 18.4609 85 40 85H321C343.644 85 362 66.6437 362 44V40C362 18.4609 379.461 1 401 1Z" fill="black"/></svg>');
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
}

.date-location {
  justify-content: center;
  padding: 10px 20px;
  border-radius: 8px;
  display: flex;
  gap: 20px;
  font-size: clamp(9px, 2vw, 25px);
  line-height: 1.3;
  font-weight: 700;
}

.date-location .v-icon {
  font-size: 1.2em;
  color: #4285F4;
}

.hero-text {
  text-align: center;
  margin-top: 30px;
}

/* Mobile */
@media (max-width: 600px) {
  .left-hero {
    top: 8%;
  }

  .hero-btn-row {
    position: absolute;
    width: 100%;
    bottom: 0;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 12px;
  }

  .hero-btn-row .v-btn {
    font-size: clamp(8px, 4vw, 12px);
    font-weight: 700;
    padding: 5px 15px;
  }

  .hero-btn-row .right-btn {
    margin-right: 12%;
  }

  .date-location {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
    padding: 15% 0 0 0;
    font-size: clamp(18px, 3.5vw, 24px);
  }

  .date-location span {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .hero-text {
    text-align: start;
    font-size: clamp(12px, 4vw, 15px);
    padding-left: 10px;
    margin-top: 30px;
  }
}

/* Tablet: horizontal layout with smaller padding */
@media (min-width: 600px) {
  .responsive-h1 {
    font-size: 300%;
  }

  .hero-btn-row {
    position: absolute;
    width: 100%;
    bottom: 15%;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0;
  }

  .hero-btn-row .v-btn {
    font-size: clamp(16px, 1.5vw, 24px);
    font-weight: 700;
    padding: 0px 50px;
  }

  .hero-btn-row .right-btn {
    margin-right: 15%;
  }
}

/* Desktop: keep larger padding/margins */
@media (min-width: 1200px) {
  .hero-btn-row .v-btn {
    padding: 0px 90px;
  }

  .hero-btn-row .right-btn {
    margin-right: 15%;
  }
}
</style>
