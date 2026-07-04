<template>
  <NuxtLayout name="default">
    <v-container fluid class="mt-5">
      <!-- <HomeStats class="my-0 my-md-5" /> -->
      <HomeSponsorsSection />
    </v-container>
  </NuxtLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const { mainData } = useJSONData();

const loading = ref(true)
const speakersData = ref([])

onMounted(async () => {
  try {
    //TODO: Replace the URL with the actual API endpoint
    const response = await fetch('https://sessionize.com/api/v2/ljfgyppe/view/Speakers')
    const data = await response.json()
    console.log('Data:', data)
    speakersData.value = data
  } catch (error) {
    console.error('Error fetching data:', error)
  } finally {
    loading.value = false
  }
})

definePageMeta({
  layout: false,
});

useSeoMeta({
  contentType: "text/html; charset=utf-8",
  title:
    "Sponsors - " + mainData.eventInfo.name + " | " + mainData.communityName,
  description: mainData.eventInfo.description.short,
  keywords: mainData.seo.keywords,
  ogLocale:'en_US',
  author: "Gdg Pune",
  creator: "Gdg Pune",
  viewport: "width=device-width, initial-scale=1.0",
  ogTitle:
    "Sponsors - " + mainData.eventInfo.name + " | " + mainData.communityName,
  ogDescription: mainData.eventInfo.description.short,
  ogImage: `${mainData.seo.hostUrl}/thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  ogUrl: mainData.seo.hostUrl,
  ogType: "website",
  twitterTitle:
    "Sponsors - " + mainData.eventInfo.name + " | " + mainData.communityName,
  twitterDescription: mainData.eventInfo.description.short,
  twitterImage: `${mainData.seo.hostUrl}thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  twitterCard: "summary_large_image",
});
</script>

<style scoped></style>
