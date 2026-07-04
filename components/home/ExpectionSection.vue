<template>
  <v-container fluid>
    <v-row>
      <v-col md="12" sm="12">
        <h1>What to Expect</h1>
        <div>
          <v-col md="12" sm="12" cols="12">
        <v-container fluid class="px-0">
          <v-row>
            <v-col
              md="2"
              v-for="(item, index) in mainData.eventInfo.expectation"
              :key="index"
              cols="6"
            >
              <div
                class="text-center py-3"
                :style="{
                  backgroundColor: `${colors[index]}`,
                  borderTopLeftRadius: index == 0 ? '23px' : '',
                  borderBottomLeftRadius: index == 0 ? '23px' : '',
                  borderTopRightRadius:
                    index == mainData.eventInfo.expectation.length - 1
                      ? '23px'
                      : '',
                  borderBottomRightRadius:
                    index == mainData.eventInfo.expectation.length - 1
                      ? '23px'
                      : '',
                }"
              >
                <h3>{{ item }}</h3>
                
              </div>
            </v-col>
          </v-row>
        </v-container>
      </v-col>
        </div>
        <p>
          An annual event hosted by the Google Developers Group across the world
          to bring the technology closer to the developers. It is an all day
          developer conference where we aim to focus on multiple technologies
          through lightning talks, sessions, workshops, etc.
        </p>
      </v-col>
      <v-col
      md="4"
      sm="4"
      cols="12"
      v-for="(item, index) in mainData.eventInfo.whatToExpect"
      :key="index"
    >
      <div
        class="d-flex flex-column justify-space-between"
        style="
          background-color: #eeeeee;
          border-radius: 20px;
          border: 1.5px solid black;
          height: 100%;
        "
      >
        <div>
          <v-img
            :src="getImage(index + 1)"
            width="140"
            alt="image"
            class="float-right mr-5"
          ></v-img>
          <div class="pa-8">

            <h2>{{ item.title }}</h2>
            <p style="font-size: 95%">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import img1 from "@/assets/img/section-elements/se-1.svg";
import img2 from "@/assets/img/section-elements/se-2.svg";
import img3 from "@/assets/img/section-elements/se-3.svg";

const colors = ref(["#C3ECF6", "#F8D8D8", "#FFE7A5", "#CCF6C5","#C3ECF6","#F8D8D8"]);

const { mainData } = useJSONData();
const getImage = (index) => {
  if (index == 1) return img1;
  if (index == 2) return img2;
  if (index == 3) return img3;
};
</script>

<style>
</style>
