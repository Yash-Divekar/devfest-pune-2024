<template>
  <v-container fluid class="pa-0 ma-0">
    <v-row
      class="google-font mb-5 mt-0"
      align="center" justify="center"
    >
      <v-col
        v-for="(sponsor, indexp) in sponsorsData.pastSponsors"
        :key="indexp"
        cols="6" sm="4" md="2" lg="2" xl="2"
        class="d-flex justify-center"
      >
        <div
          style="background-color: #F3F3F3; border-radius: 15px; border: 1.5px solid black; width: 100%; padding: 10px;"
          class="text-center card-container"
        >
          <ClientOnly>
            <v-tooltip location="bottom" :key="indexp">
              <template v-slot:activator="{ props }">
                <v-img
                  alt="sponsor-logo"
                  :src="'/img/pastsponsors/' + sponsor.logo"
                  class="sponsor-img"
                  contain
                ></v-img>
              </template>
              <span>{{ sponsor.name }}</span>
            </v-tooltip>
          </ClientOnly>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const { sponsorsData } = useJSONData();
</script>

<style scoped>
.sponsor-img {
  width: 9rem;  /* Reduced image size */
  height: auto; /* Maintain equal height and width */
  object-fit: contain;
  margin: 0.2rem auto; /* Center the image horizontally */
  display: block; /* Ensures image block level for centering */
}

.v-col > div {
  height: 100%;
}

.card-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  min-height: 150px; /* Controls the overall card height */
}

@media (max-width: 600px) {
  .sponsor-img {
    width: 60px;
    height: 60px;
  }
}
</style>
