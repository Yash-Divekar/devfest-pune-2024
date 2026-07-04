<template>
  <NuxtLayout name="default">
    <v-container fluid class="mt-5">
      <v-row>
        <v-col md="12">
          <h1>Speakers</h1>
          <p>
            Our speakers are influential leaders and allies actively involved in
            various communities within their organizations, cities, countries,
            and beyond, making a significant impact through their contributions
            and support.
          </p>
        </v-col>
      </v-row>
      <v-row class="d-flex flex-wrap">

  <v-col cols="12">
    <common-loader v-if="loading"/>
    <!-- <h2 v-else>This year speakers</h2> -->
  </v-col>

  <v-col
    class="responsive-col"
    v-if="!loading"
    v-for="(item, index) in currentYearSpeakersData"
    :key="index"
  >
  <common-loader v-if="loading"/>
    <common-speaker-card :data="item" />
  </v-col>

  <!-- <v-col cols="12">
    <common-loader v-if="loading" />
    <h2 v-else>Previous year speakers</h2>
  </v-col>
  <v-col
    class="responsive-col"
    v-if="!loading"
    v-for="(item, index) in previousYearSpeakersData"
    :key="index"
  >
    <common-speaker-card :data="item" />
  </v-col> -->
</v-row>

    </v-container>
  </NuxtLayout>
</template>
<style scoped>

.responsive-col {
  flex: 0 0 20%;
  max-width: 20%;
}

@media (max-width: 768px) {
  .responsive-col {
    flex: 0 0 33.33%; 
    max-width: 33.33%;
  }
}

@media (max-width: 576px) {
  .responsive-col {
    flex: 0 0 50%; 
    max-width: 50%;
  }
}
</style>


<script setup>
import { ref, onMounted } from "vue";
import CommonLoader from "@/components/common/loader.vue";
const { mainData } = useJSONData();

const loading = ref(true);
const previousYearSpeakersData = ref([]);
const currentYearSpeakersData = ref([]);

onMounted(async () => {
  try {
    const previousYearResponse = await fetch(
      "https://sessionize.com/api/v2/ah5e4gan/view/Speakers"
    );
    const currentYearResponse = await fetch(
      "https://sessionize.com/api/v2/vxvx3idz/view/Speakers"
    );

    const currentYearData = await currentYearResponse.json();
    currentYearSpeakersData.value = currentYearData;

    const previousYearData = await previousYearResponse.json();
    previousYearSpeakersData.value = previousYearData;

  } catch (error) {
    console.error("Error fetching data:", error);
  } finally {
    loading.value = false;
  }
});

definePageMeta({
  layout: false,
});

useSeoMeta({
  contentType: "text/html; charset=utf-8",
  title:
    "Speakers - " + mainData.eventInfo.name + " | " + mainData.communityName,
  description: mainData.eventInfo.description.short,
  keywords: mainData.seo.keywords,
  ogLocale:'en_US',
  author: "Gdg Pune",
  creator: "Gdg Pune",
  viewport: "width=device-width, initial-scale=1.0",
  ogTitle:
    "Speakers - " + mainData.eventInfo.name + " | " + mainData.communityName,
  ogDescription: mainData.eventInfo.description.short,
  ogImage: `${mainData.seo.hostUrl}/thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  ogUrl: mainData.seo.hostUrl,
  ogType: "website",
  twitterTitle:
    "Speakers - " + mainData.eventInfo.name + " | " + mainData.communityName,
  twitterDescription: mainData.eventInfo.description.short,
  twitterImage: `${mainData.seo.hostUrl}thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  twitterCard: "summary_large_image",
});
</script>

<style scoped></style>
