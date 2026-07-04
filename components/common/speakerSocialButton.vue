<template>
  <div class="mt-4">
    
    <v-btn
      v-for="(link, index) in props.socialLinks"
      :key="index"
      class="mr-1 mb-1"
      :icon="getIcon(link?.linkType)"
      :href="link.url"
      target="_blank"
      size="small"
      :color="dark ? 'white' : ''"
      variant="text"
    ></v-btn>
  </div>
</template>

<script setup>
const props = defineProps({
  socialLinks: {
    type: Array,
    default: [],
  },
  dark: {
    type: Boolean,
    default: false,
  },
});

function getIcon(linkType) {
  switch (linkType?.toLowerCase()) {
    case 'linkedin':
      return 'mdi-linkedin';
    case 'github':
      return 'mdi-github';
    case 'twitter':
    case 'x (twitter)':
      return 'mdi-twitter';
    case 'instagram':
      return 'mdi-instagram';
    case 'web':
      return 'mdi-web';
    case 'youtube':
      return 'mdi-youtube';
    default:
      return 'mdi-link'; // default icon for any other link type
  }
}
</script>

<style></style>
