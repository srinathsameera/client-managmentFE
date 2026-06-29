<template>
  <v-app-bar color="primary" flat>
    <v-app-bar-title>Client Management</v-app-bar-title>
    <v-btn
      :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
      @click="toggleTheme"
    />
  </v-app-bar>
</template>

<script>
import { computed } from "vue";
import { useTheme } from "vuetify";

export default {
  name: "Navbar",
  setup() {
    const theme = useTheme();
    const isDark = computed(() => theme.global.name.value === "dark");
    function toggleTheme() {
      theme.global.name.value = isDark.value ? "light" : "dark";
    }
    return { isDark, toggleTheme };
  },
};
</script>
