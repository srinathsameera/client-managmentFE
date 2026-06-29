<template>
  <div class="client_view_model">
    <v-dialog
      model-value
      :max-width="$vuetify.display.smAndDown ? '100%' : '560'"
      @update:model-value="$emit('close')"
    >
      <v-card rounded="lg">
        <!-- header -->
        <v-card-title class="heder">
          <div class="d-flex align-center">
            <!-- avatar -->
            <v-avatar color="white" size="42" class="mr-3">
              <span class="text-h6 font-weight-bold" style="color: #1e40af">{{
                initials
              }}</span>
            </v-avatar>
            <div>
              <!-- full name -->
              <div class="text-h6 font-weight-bold text-white">
                {{ client.name }}
              </div>

              <!-- company name -->
              <div
                class="text-caption"
                style="color: rgba(255, 255, 255, 0.75)"
              >
                {{ client.company }}
              </div>
            </div>
          </div>

          <!-- close button -->
          <v-btn
            icon
            variant="text"
            size="small"
            color="white"
            @click="$emit('close')"
          >
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>

        <v-card-text class="pa-4">
          <!-- contact info -->
          <div
            class="text-caption font-weight-bold text-medium-emphasis text-uppercase mb-2"
          >
            Contact Info
          </div>
          <v-row dense>
            <!-- email -->
            <v-col cols="12" sm="6">
              <div class="d-flex align-center mb-3">
                <v-icon size="18" color="primary" class="mr-2"
                  >mdi-email</v-icon
                >
                <div style="min-width: 0">
                  <div class="text-caption text-medium-emphasis">Email</div>
                  <div class="text-body-2 font-weight-medium text-truncate">
                    {{ client.email }}
                  </div>
                </div>
              </div>
            </v-col>

            <!-- phone number -->
            <v-col cols="12" sm="6">
              <div class="d-flex align-center mb-3">
                <v-icon size="18" color="primary" class="mr-2"
                  >mdi-phone</v-icon
                >
                <div>
                  <div class="text-caption text-medium-emphasis">Phone</div>
                  <div class="text-body-2 font-weight-medium">
                    {{ client.phone }}
                  </div>
                </div>
              </div>
            </v-col>

            <!-- employee count -->
            <v-col cols="12" sm="6">
              <div class="d-flex align-center mb-3">
                <v-icon size="18" color="primary" class="mr-2"
                  >mdi-account-group</v-icon
                >
                <div>
                  <div class="text-caption text-medium-emphasis">Employees</div>
                  <div class="text-body-2 font-weight-medium">
                    {{ client.employee_count }}
                  </div>
                </div>
              </div>
            </v-col>

            <!-- address -->
            <v-col cols="12" sm="6">
              <div class="d-flex align-center mb-3">
                <v-icon size="18" color="primary" class="mr-2"
                  >mdi-map-marker</v-icon
                >
                <div>
                  <div class="text-caption text-medium-emphasis">Address</div>
                  <div class="text-body-2 font-weight-medium">
                    {{ client.address || "—" }}
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>

          <v-divider class="my-3" />

          <!-- financials -->
          <div
            class="text-caption font-weight-bold text-medium-emphasis text-uppercase mb-3"
          >
            Financials
          </div>
          <v-row dense>
            <!-- project budget -->
            <v-col cols="12">
              <v-card
                color="blue-lighten-5"
                rounded="lg"
                flat
                class="pa-3 d-flex align-center justify-space-between"
              >
                <div class="text-caption text-medium-emphasis">
                  Project Budget
                </div>
                <div class="text-body-2 font-weight-bold text-blue-darken-2">
                  {{ formatCurrency(client.project_budget) }}
                </div>
              </v-card>
            </v-col>

            <!-- discount value -->
            <v-col cols="12">
              <v-card
                color="red-lighten-5"
                rounded="lg"
                flat
                class="pa-3 d-flex align-center justify-space-between"
              >
                <div class="text-caption text-medium-emphasis">Discount</div>
                <div class="text-body-2 font-weight-bold text-red-darken-2">
                  - {{ formatCurrency(client.discount_value) }}
                </div>
              </v-card>
            </v-col>

            <!-- service charge -->
            <v-col cols="12">
              <v-card
                color="orange-lighten-5"
                rounded="lg"
                flat
                class="pa-3 d-flex align-center justify-space-between"
              >
                <div class="text-caption text-medium-emphasis">
                  Service Charge
                </div>
                <div class="text-body-2 font-weight-bold text-orange-darken-2">
                  {{ formatCurrency(client.service_charge) }}
                </div>
              </v-card>
            </v-col>

            <!-- final project value -->
            <v-col cols="12">
              <v-card
                color="green-lighten-5"
                rounded="lg"
                flat
                class="pa-3 d-flex align-center justify-space-between"
              >
                <div class="text-caption text-medium-emphasis">Final Value</div>
                <div class="text-body-2 font-weight-bold text-green-darken-2">
                  {{ formatCurrency(client.final_project_value) }}
                </div>
              </v-card>
            </v-col>
          </v-row>

          <v-divider class="my-3" />

          <!-- create date -->
          <div class="d-flex align-center">
            <v-icon size="16" color="grey" class="mr-1"
              >mdi-clock-outline</v-icon
            >
            <span class="text-caption text-medium-emphasis"
              >Created {{ formatDate(client.created_at) }}</span
            >
          </div>
        </v-card-text>

        <!-- close button -->
        <v-card-actions class="pa-4 pt-0">
          <v-spacer />
          <v-btn variant="elevated" rounded="lg" block @click="$emit('close')"
            >Close</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: "ClientView",
  emits: ["close"],

  props: {
    client: { type: Object, required: true },
  },

  computed: {
    initials() {
      return this.client.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    },
  },

  methods: {
    // currency formatting
    formatCurrency(value) {
      if (!value) return "—";
      return new Intl.NumberFormat("en-LK", {
        style: "currency",
        currency: "LKR",
      }).format(value);
    },

    // date formatting
    formatDate(value) {
      if (!value) return "—";
      return new Date(value).toLocaleString("en-LK", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
  },
};
</script>
