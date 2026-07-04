<template>
  <v-container fluid id="sponsors">
    <v-row>
      <v-col>
        <h1>Become a Sponsor</h1>
        <p class="mt-4" :style="{ maxWidth: '90%' }">
          {{ mainData.eventInfo.description.short }}
        </p>
        <p class="mt-4" :style="{ maxWidth: '90%' }">
          {{ mainData.eventInfo.description.additionalText }}
        </p>
      </v-col>
      <v-col>
        
        <p class="mt-4" :style="{ maxWidth: '90%' }">
          As a DevFest Pune Sponsor, you’ll gain direct access to a highly engaged audience of technology professionals,
          providing the perfect opportunity to:
        </p>
        <br>
        <ul :style="{ maxWidth: '90%', listStyleType: 'none', paddingLeft: '0' }">
          <li>✅ Connect with top-tier talent and decision-makers</li>
          <li>✅ Showcase your technology and thought leadership</li>
          <li>✅ Generate meaningful leads in a dynamic, innovation-driven environment</li>
        </ul>
        <p class="mt-4" :style="{ maxWidth: '90%' }">
          With flexible sponsorship options tailored to your company’s goals, we’ll help you maximize your presence and
          impact.
        </p>

        <p class="mt-4" :style="{ maxWidth: '90%' }">
          Join us in shaping the future of software development at DevFest Pune! 🚀
        </p>

        <p class="mt-4" :style="{ maxWidth: '90%' }">
          Interested in becoming a DevFest Pune 2025 partner? <br>
          Write us an email at <a href="mailto:connect@gdgpune.in">connect@gdgpune.in</a>
        </p>
      </v-col>
    </v-row>

    <v-row>
      <v-col md="12">
        <!-- <h1>Previous year sponsors</h1>
        <p>Sponsors dedicated to building a remarkable experience!</p> -->

        <v-container fluid class="pa-0 mt-4">
          <!-- <CommonSponsorInfo /> -->
          <CommonSponsorInfo />
        </v-container>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const { mainData } = useJSONData();
</script>

<style></style>