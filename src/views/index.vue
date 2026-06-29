<template>
  <v-container fluid class="pa-6">

    <!-- page header -->
    <v-row align="center" class="mb-4">
      <v-col>
        <div class="text-h5 font-weight-bold">Clients</div>
        <div class="text-caption text-medium-emphasis">Manage your client records</div>
      </v-col>
      <v-col cols="auto">
        <v-btn color="primary" prepend-icon="mdi-plus" rounded="lg" elevation="1" @click="showForm = true">
          Add Client
        </v-btn>
      </v-col>
    </v-row>

    <!-- search bar -->
    <v-row class="mb-4">
      <v-col cols="12" md="5">
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Search by phone number"
          hide-details
          density="compact"
          variant="outlined"
          rounded="lg"
          clearable
          @update:model-value="onSearch"
        />
      </v-col>
    </v-row>

    <!-- table -->
    <ClientListTable
      :clients="clientList"
      :search="search"
      @refresh="loadClientList"
      @edit="onEdit"
    />

    <!-- add / edit form -->
    <ClientForm
      v-if="showForm"
      :client="editClient"
      @submit="onSubmit"
      @close="closeForm"
    />
  </v-container>
</template>

<script>
import ClientListTable from '../components/ClientList.vue'
import clientApi from '../Api/modules/clientApi.js'
import ClientForm from '@/components/ClientForm.vue'

export default {
  name: 'Home',

  components: { ClientListTable, ClientForm },

  data() {
    return {
      clientList: [],
      search: '',
      showForm: false,
      editClient: null,
      searchTimeout: null,
    }
  },

  created() {
    this.loadClientList()
  },

  methods: {

    // get all clients
    async loadClientList() {
      const response = await clientApi.getClient()
      this.clientList = response.data.data
    },

    // search client by phone number
    onSearch(value) {
      clearTimeout(this.searchTimeout)
      this.searchTimeout = setTimeout(async () => {
        if (value && value.trim() !== '') {
          const response = await clientApi.searchClient(value.trim())
          this.clientList = response.data.data
        } else {
          this.loadClientList()
        }
      }, 500)
    },

    // submit client form 
    async onSubmit(form) {
      if (form.id) {
        await clientApi.editClient(form.id, form)
      } else {
        await clientApi.storeClient(form)
      }
      this.loadClientList()
      this.closeForm()
    },

    // open edit client model
    onEdit(client) {
      this.editClient = client
      this.showForm = true
    },

    // close client form
    closeForm() {
      this.showForm = false
      this.editClient = null
    },
  },
}
</script>
