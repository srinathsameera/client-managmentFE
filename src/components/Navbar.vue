<template>
  <v-app-bar elevation="2" color="primary">
    <template #prepend>
      <v-icon class="ml-2" icon="mdi-account-group" size="28" />
    </template>

    <!-- title bar content -->
    <v-app-bar-title class="font-weight-bold text-h6">Client Management</v-app-bar-title>
    <template #append>

      <!-- dark / light mode toggle button -->
      <v-btn
        :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        variant="text"
        class="mr-1"
        @click="toggleTheme"
      />
    </template>
  </v-app-bar>
</template>

<script>
import { computed } from 'vue'
import { useTheme } from 'vuetify'

export default {
  name: 'Navbar',
  setup() {
    const theme = useTheme()
    const isDark = computed(() => theme.global.name.value === 'dark')
    function toggleTheme() {
      theme.global.name.value = isDark.value ? 'light' : 'dark'

      // set local storage
      localStorage.setItem('theme', theme.global.name.value)
    }
    return { isDark, toggleTheme }
  },
}
</script>
