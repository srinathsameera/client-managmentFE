<template>
  <v-app>
  

    <!-- CONTENT -->
    <v-main>
      <ClientList />
    </v-main>
  </v-app>
</template>

<script>
import ClientList from "../components/ClientList.vue";

export default {
  name: "Home",
  components: {
    ClientList,
  },
};
</script>
