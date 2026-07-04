<template>
  <client-only>
    <v-dialog v-model="dialog" width="900" persistent>
      <template v-slot:activator="{ props: activatorProps }">
        <div
          style="cursor: pointer"
          v-bind="activatorProps"
          class="text-center image-container"
        >
          <v-img
            class="avatar"
            aspect-ratio="1"
            cover
            :alt="props.data.name"
            :src="props.data.profilePicture"
          ></v-img>
          <h3 class="mt-n1">{{ props.data.fullName }}</h3>
          <p style="font-size: 90%">{{ props.data.tagLine }}</p>
        </div>
      </template>

      <v-card
        max-width="800"
        rounded="xl"
        class="pa-4"
        style="border: 2px solid black"
      >
        <v-container fluid>
          <v-row>
            <v-col md="4" cols="12">
              <div class="text-center image-container">
                <v-img
                  class="avatar"
                  :alt="props.data.fullName"
                  aspect-ratio="1"
                  cover
                  :src="props.data.profilePicture"
                ></v-img>
              </div>
            </v-col>
            <v-col md="8" cols="12">
              <h1 class="mt-3 mb-0">{{ props.data.fullName }}</h1>
              <p style="font-weight: 500" class="mt-n1">
                {{ props.data.tagLine }}
              </p>
              <p style="font-weight: 600" class="mt-n1 pt-4">
                {{ props.data.sessions[0].name }}
              </p>

              <p class="mt-4">{{ props.data.bio }}</p>

              <common-speaker-social-button :socialLinks="props.data.links" />
            </v-col>
          </v-row>
        </v-container>
        <template v-slot:actions>
          <v-btn text @click="dialog = false">Close</v-btn>
        </template>
      </v-card>
    </v-dialog>
  </client-only>
</template>

<script setup>
// Props
const props = defineProps({
  data: {
    type: Object,
    default: {},
  },
});

// Reactive variables
const dialog = ref(false);
</script>

<style scoped>
.image-container {
  position: relative;
  width: 80%;
  margin-top: 20px;
}

.avatar {
  width: 100%;
  height: auto;
  position: relative;
  margin-bottom : 10px;
  border-radius: 50%;
  display: flex; 
  justify-content: center; 
  align-items: center; 
}

.frame {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 5;

}

h4,
p {
  position: relative;
  z-index: 10;
}
</style>
