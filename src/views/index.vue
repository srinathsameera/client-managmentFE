<template>
  <v-main>
    <ClientListTable :clients="clientList" />
  </v-main>
</template>

<script>
import ClientListTable from "../components/ClientList.vue";
import clientApi from "../Api/modules/clientApi";

export default {
  name: "Home",

  data() {
    return {
      clientList: [],
    };
  },

  components: {
    ClientListTable,
  },

  created() {
    this.loadClientList();
  },

  methods: {
    // get client list
    async loadClientList() {
      const response = await clientApi.getClient();
      this.clientList = response.data.data;
      console.log(this.clientList);
    },
  },
};
</script>
