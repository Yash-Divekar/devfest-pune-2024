<template>
  <NuxtLayout name="default">
    <v-container fluid>
      <v-row justify="center" align="center" style="max-width: 1400px; margin-left: auto; margin-right: auto;">
        <section class="page-hero-section">
          <h1 class="title page-title text-center">
            <span class="text-7xl font-bold">
              <!-- <span class="text-3xl font-bold flex items-center heading">Grab your ticket(s)</span> -->
            </span>
          </h1>
        </section>
      </v-row>

      <v-row justify="center" align="center">
        <div class="konfhub-responsive-wrapper">
          <iframe
            src="https://konfhub.com/widget/devfestpune2025?desc=true&secondaryBg=F7F7F7&ticketBg=F7F7F7&borderCl=F7F7F7&bg=FFFFFF&fontColor=1e1f24&ticketCl=1e1f24&btnColor=002E6E&fontFamily=Hind&borderRadius=10&widget_type=standard&tickets=63180%2C63181%2C63182%2C63183%2C63185&ticketId=63180%7C%3B63181%7C%3B63182%7C%3B63183%7C%3B63185%7C"
            id="konfhub-widget" title="Register for Google Developer Groups DevFest Pune 2025" width="100%" height="500"
            class="konfhub-iframe"></iframe>
        </div>
      </v-row>

    </v-container>
  </NuxtLayout>
</template>

<script setup>
const { mainData } = useJSONData();
definePageMeta({
  layout: false,
});

useSeoMeta({
  contentType: "text/html; charset=utf-8",
  title: "Registration - " + mainData.eventInfo.name + " | " + mainData.communityName,
  description: mainData.eventInfo.description.short,
  keywords: mainData.seo.keywords,
  ogLocale: "en_US",
  author: "Gdg Pune",
  creator: "Gdg Pune",
  viewport: "width=device-width, initial-scale=1.0",
  ogTitle: "Registration - " + mainData.eventInfo.name + " | " + mainData.communityName,
  ogDescription: mainData.eventInfo.description.short,
  ogImage: `${mainData.seo.hostUrl}/thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  ogUrl: mainData.seo.hostUrl,
  ogType: "website",
  twitterTitle: "Registration - " + mainData.eventInfo.name + " | " + mainData.communityName,
  twitterDescription: mainData.eventInfo.description.short,
  twitterImage: `${mainData.seo.hostUrl}/thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  twitterCard: "summary_large_image",
});
</script>

<style scoped>
.register-page {
  width: 100%;
  min-width: 70%;
  padding: 20px;
}

h1 {

  text-align: center;
}

.iframe {
  width: 800px;
  height: 600px;
}

.register-image {
  width: 1000px;
  height: auto;
  margin: 40px auto;
}

.konfhub-responsive-wrapper {
  width: 70vw;
  height: 100%;
  aspect-ratio: 15 / 16;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20px auto;
  border-radius: 12px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.06);
}

.konfhub-iframe {
  border: none;
  width: 100% !important;
  height: 100% !important;
}

#konfhub-widget,
#konfhub-widget * {
  width: 100% !important;
  max-width: 100% !important;
}

/* Better on mobile: use most of viewport width and constrain height */
@media (max-width: 768px) {
  .konfhub-responsive-wrapper {
    width: 95vw;
    height: 70vh;
    max-width: 95vw;
    aspect-ratio: auto;
  }

  .konfhub-iframe {
    height: 100% !important;
  }
}

@media (max-width: 1024px) {
  .register-image {
    width: 900px;
  }
}

@media (max-width: 600px) {
  .register-image {
    width: 400px;
  }
}


@media (max-width: 600px) {
  .iframe {
    max-width: 100%;
    height: 600px;
  }

  .heading {
    font-size: 20px;
    text-align: center;
  }
}

.page-hero-section {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  text-align: justify;
  padding: 20px;
}
</style>
