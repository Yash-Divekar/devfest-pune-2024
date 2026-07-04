<template>
  <NuxtLayout name="default">
    <v-container fluid class="mt-5">
      <v-row>
        <v-col md="12">
          <h1>Organizing Team</h1>
          <p>
            Our mission is to equip our community members with practical skills,
            enabling them to communicate their insights and drive innovative
            solutions effectively. Whatever your challenge, these leaders on the
            front line of transformation, innovation, and exploration helped
            solve it with you.
          </p>
        </v-col>
      </v-row>
      <v-row>
        <v-col md="3" sm="6" cols="6" v-for="(item, index) in organizingTeamData" :key="index">
          <common-team-card :data="item" />
        </v-col>
      </v-row>
  
      <!-- <v-row class="mt-6">
        <v-col md="12">
          <h1>Team Leads</h1>
          <p>
            Our Team Leads are the guiding stars, illuminating the path for our community members. They inspire, motivate, and empower our teams to achieve extraordinary results. By leveraging their strategic thinking and problem-solving abilities, they empower our community members to overcome obstacles and achieve groundbreaking results. They empower our community members by providing the tools, resources, and mentorship needed to unlock their full potential.  </p>
        </v-col>
      </v-row>
      <v-row class="mb-4">
        <v-col md="3" sm="6" cols="6" v-for="(item, index) in teamLeadsData" :key="index">
          <common-team-card :data="item" />
        </v-col>
      </v-row>
      <v-row class="mt-6">
        <v-col md="12">
          <h1>Volunteer Team</h1>
          <p>
            Our volunteers are the heart of our community, offering their time, energy, and expertise to make a real difference. With passion and dedication, they support our mission and ensure that every initiative runs smoothly. Whether it's assisting with events, guiding participants, or lending a hand wherever needed, our volunteers are the unsung heroes who help create meaningful experiences and lasting impact. Together, they bring our vision to life and make every challenge an opportunity for growth.
          </p>
        </v-col>
      </v-row>
      <v-row class="mb-4">
        <v-col md="3" sm="6" cols="6" v-for="(item, index) in teamData" :key="index">
          <common-team-card :data="item" />
        </v-col>
      </v-row> -->
    </v-container>
  </NuxtLayout>
</template>

<script setup>
const { organizingTeamData, mainData, teamData, teamLeadsData } = useJSONData();
definePageMeta({
  layout: false,
});

console.log(teamData);

useSeoMeta({
  contentType: "text/html; charset=utf-8",
  title: "Team - " + mainData.eventInfo.name + " | " + mainData.communityName,
  description: mainData.eventInfo.description.short,
  keywords: mainData.seo.keywords,
  ogLocale:'en_US',
  author: "Gdg Pune",
  creator: "Gdg Pune",
  viewport: "width=device-width, initial-scale=1.0",
  ogTitle: "Team - " + mainData.eventInfo.name + " | " + mainData.communityName,
  ogDescription: mainData.eventInfo.description.short,
  ogImage: `${mainData.seo.hostUrl}/thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  ogUrl: mainData.seo.hostUrl,
  ogType: "website",
  twitterTitle:
    "Team - " + mainData.eventInfo.name + " | " + mainData.communityName,
  twitterDescription: mainData.eventInfo.description.short,
  twitterImage: `${mainData.seo.hostUrl}thumbnail.png?auto=format&fit=crop&frame=1&h=512&w=1024`,
  twitterCard: "summary_large_image",
});
</script>

<style scoped>
</style>
