<template>
  <v-card rounded="lg" elevation="1">
    <!-- desktop table -->
    <v-data-table
      v-if="!$vuetify.display.smAndDown"
      :headers="headers"
      :items="clients"
      hover
      class="rounded-lg"
    >
      <template v-slot:[`item.project_budget`]="{ item }">
        {{ formatCurrency(item.project_budget) }}
      </template>

      <template v-slot:[`item.actions`]="{ item }">

        <!-- view -->
        <v-btn
          size="x-small"
          color="blue"
          variant="tonal"
          class="mr-1"
          icon
          @click="onView(item)"
        >
          <v-icon size="16">mdi-eye</v-icon>
        </v-btn>

        <!-- edit -->
        <v-btn
          size="x-small"
          color="orange"
          variant="tonal"
          class="mr-1"
          icon
          @click="$emit('edit', item)"
        >
          <v-icon size="16">mdi-pencil</v-icon>
        </v-btn>

        <!-- delete -->
        <v-btn
          size="x-small"
          color="red"
          variant="tonal"
          icon
          @click="onDelete(item)"
        >
          <v-icon size="16">mdi-delete</v-icon>
        </v-btn>
      </template>

      <!-- no data template -->
      <template #no-data>
        <div class="text-center pa-6">
          <v-icon size="48" color="grey-lighten-1">mdi-account-off</v-icon>
          <div class="text-body-2 text-medium-emphasis mt-2">
            No clients found
          </div>
        </div>
      </template>
    </v-data-table>

    <!-- mobile card list -->
    <template v-else>
      <!-- no data  -->
      <div v-if="clients.length === 0" class="text-center pa-6">
        <v-icon size="48" color="grey-lighten-1">mdi-account-off</v-icon>
        <div class="text-body-2 text-medium-emphasis mt-2">
          No clients found
        </div>
      </div>

      <v-list v-else lines="two" class="pa-2">
        <v-card
          v-for="client in clients"
          :key="client.id"
          rounded="lg"
          variant="outlined"
          class="mb-3"
        >
          <v-card-text class="pa-3">
            <div class="d-flex align-center justify-space-between">
              <div class="d-flex align-center">
                <!-- icon -->
                <v-avatar color="primary" size="38" class="mr-3">
                  <span class="text-body-2 font-weight-bold text-white">{{
                    getInitials(client.name)
                  }}</span>
                </v-avatar>
                <div>

                  <!-- full name -->
                  <div class="text-body-1 font-weight-bold">
                    {{ client.name }}
                  </div>

                  <!-- phone number -->
                  <div class="text-caption text-medium-emphasis">
                    {{ client.phone }}
                  </div>
                </div>
              </div>
              <div class="d-flex gap-1">

                <!-- view btn -->
                <v-btn
                  size="x-small"
                  color="blue"
                  variant="tonal"
                  icon
                  @click="onView(client)"
                >
                  <v-icon size="14">mdi-eye</v-icon>
                </v-btn>

                <!-- edit btn -->
                <v-btn
                  size="x-small"
                  color="orange"
                  variant="tonal"
                  icon
                  @click="$emit('edit', client)"
                >
                  <v-icon size="14">mdi-pencil</v-icon>
                </v-btn>

                <!-- delete btn -->
                <v-btn
                  size="x-small"
                  color="red"
                  variant="tonal"
                  icon
                  @click="onDelete(client)"
                >
                  <v-icon size="14">mdi-delete</v-icon>
                </v-btn>
              </div>
            </div>

            <v-divider class="my-2" />

            <v-row dense class="mt-1">

              <!-- email -->
              <v-col cols="6">
                <div class="text-caption text-medium-emphasis">Email</div>
                <div class="text-caption font-weight-medium text-truncate">
                  {{ client.email }}
                </div>
              </v-col>

              <!-- budget -->
              <v-col cols="6">
                <div class="text-caption text-medium-emphasis">Budget</div>
                <div class="text-caption font-weight-bold text-primary">
                  {{ formatCurrency(client.project_budget) }}
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-list>
    </template>

    <!-- view model -->
    <ClientView
      v-if="showView"
      :client="viewTarget"
      @close="showView = false"
    />

    <!-- delete confirmation dialog -->
    <DeleteConfirmation
      v-if="showDelete"
      :client-name="deleteTarget?.name"
      @confirm="confirmDelete"
      @close="showDelete = false"
    />
  </v-card>
</template>

<script>
import clientApi from "../Api/modules/clientApi.js";
import DeleteConfirmation from "./DeleteConfirmation.vue";
import ClientView from "./ClientView.vue";

export default {
  name: "ClientList",

  components: { DeleteConfirmation, ClientView },

  emits: ["edit", "refresh"],

  props: {
    clients: { type: Array, default: () => [] },
    search: { type: String, default: "" },
  },

  data() {
    return {
      showDelete: false,
      deleteTarget: null,
      showView: false,
      viewTarget: null,
      headers: [
        { title: "Name", key: "name" },
        { title: "Email", key: "email" },
        { title: "Phone", key: "phone" },
        { title: "Budget (LKR)", key: "project_budget" },
        { title: "Actions", key: "actions", sortable: false, align: "center" },
      ],
    };
  },

  methods: {
    // open view model
    onView(item) {
      this.viewTarget = item;
      this.showView = true;
    },

    // open delete model 
    onDelete(item) {
      this.deleteTarget = item;
      this.showDelete = true;
    },

    // delete client --call api
    async confirmDelete() {
      await clientApi.deleteClient(this.deleteTarget.id);
      this.showDelete = false;
      this.deleteTarget = null;
      this.$emit("refresh");
    },

    // get initials from name
    getInitials(name) {
      return name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    },

    // format currency to LKR
    formatCurrency(value) {
      if (!value) return "—";
      return new Intl.NumberFormat("en-LK", {
        style: "currency",
        currency: "LKR",
      }).format(value);
    },
  },
};
</script>
