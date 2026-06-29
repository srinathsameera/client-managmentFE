<template>
  <v-container>
    <v-row class="mb-2" align="center">
      <v-col>
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Search"
          hide-details
          density="compact"
          variant="outlined"
        />
      </v-col>
      <v-col cols="auto">
        <v-btn color="primary" prepend-icon="mdi-plus" @click="showForm = true"
          >Add Client</v-btn
        >
      </v-col>
    </v-row>

    <v-card>
      <v-data-table :headers="headers" :items="clients" :search="search" hover>
        <template v-slot:[`item.actions`]="{ item }">

          <!-- view details -->
          <v-icon
            size="small"
            color="blue"
            class="mr-2"
            @click="
              editClient = item;
              showForm = true;
            "
            >mdi-eye</v-icon
          >
          <!-- edit  -->
          <v-icon
            size="small"
            color="orange"
            class="mr-2"
            @click="
              editClient = item;
              showForm = true;
            "
            >mdi-pencil</v-icon
          >
          <!-- delete -->
          <v-icon size="small" color="red" @click="deleteClient(item.id)"
            >mdi-delete</v-icon
          >
        </template>
      </v-data-table>
    </v-card>

    <ClientForm
      v-if="showForm"
      :client="editClient"
      @save="onSave"
      @close="closeForm"
    />
  </v-container>
</template>

<script>
export default {
  name: "ClientList",
  data() {
    return {
      search: "",
      showForm: false,
      editClient: null,
      headers: [
        { title: "Name", key: "name" },
        { title: "Email", key: "email" },
        { title: "Phone", key: "phone" },
        { title: "Budget", key: "project_budget" },
        { title: "Actions", key: "actions", sortable: false },
      ],
      clients: [
        {
          id: 1,
          name: "John Doe",
          email: "johndoe@example.com",
          phone: "071 2982050",
          project_budget: "100,000",
        },
        {
          id: 2,
          name: "Jane Smith",
          email: "janesmith@example.com",
          phone: "098-765-4321",
          project_budget: "200,000",
        },
      ],
    };
  },
  methods: {
    // delete client
    deleteClient(id) {
      this.clients = this.clients.filter((client) => client.id !== id);
    },

    // save client
    onSave(client) {
      if (client.id) {
        // Update existing client
        const index = this.clients.findIndex((c) => c.id === client.id);
        this.clients.splice(index, 1, client);
      } else {
        // Add new client
        client.id = this.clients.length + 1;
        this.clients.push(client);
      }
      this.closeForm();
    },

    // close form
    closeForm() {
      this.showForm = false;
      this.editClient = null;
    },
  },
};
</script>
