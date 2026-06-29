<template>
  <div class="add_client">
    <v-dialog model-value max-width="500" persistent attach=".add_client">
      <v-card rounded="lg">
        <!-- card title and colour -->
        <v-card-title>
          <v-icon :color="client ? 'orange' : 'primary'">
            {{ client ? "mdi-pencil-circle" : "mdi-account-plus" }}
          </v-icon>
          <span>{{ client ? "Edit Client" : "Add Client" }}</span>

          <!-- close button -->
          <v-btn icon variant="text" size="small" @click="$emit('close')">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>

        <v-divider class="client-form-divider" />

        <v-card-text class="client-form-body">
          <v-form v-model="isFormValid" @submit.prevent="submit">
            <!-- add mode only -->
            <template v-if="!client">
              <v-row dense>
                <!-- full name -->
                <v-col cols="12">
                  <v-text-field
                    v-model="form.name"
                    label="Full Name"
                    prepend-inner-icon="mdi-account"
                    :rules="[required]"
                    variant="outlined"
                    density="compact"
                  />
                </v-col>

                <!-- email -->
                <v-col cols="12">
                  <v-text-field
                    v-model="form.email"
                    label="Email"
                    type="email"
                    prepend-inner-icon="mdi-email"
                    :rules="[required]"
                    variant="outlined"
                    density="compact"
                  />
                </v-col>

                <!-- company name -->
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.company"
                    label="Company"
                    prepend-inner-icon="mdi-domain"
                    :rules="[required]"
                    variant="outlined"
                    density="compact"
                  />
                </v-col>

                <!-- employee count -->
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.employee_count"
                    label="Employee Count"
                    type="number"
                    prepend-inner-icon="mdi-account-group"
                    :rules="[required]"
                    variant="outlined"
                    density="compact"
                  />
                </v-col>
              </v-row>
              <v-divider class="my-3" />
            </template>

            <!-- always visible -->
            <v-row dense>
              <!-- phone number -->
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="form.phone"
                  label="Phone"
                  prepend-inner-icon="mdi-phone"
                  :rules="[required]"
                  variant="outlined"
                  density="compact"
                />
              </v-col>

              <!-- project budget -->
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="form.project_budget"
                  label="Project Budget"
                  type="number"
                  prepend-inner-icon="mdi-currency-usd"
                  :rules="[required]"
                  variant="outlined"
                  density="compact"
                />
              </v-col>

              <!-- address -->
              <v-col cols="12">
                <v-text-field
                  v-model="form.address"
                  label="Address"
                  prepend-inner-icon="mdi-map-marker"
                  variant="outlined"
                  density="compact"
                />
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>

        <v-divider />
        <v-card-actions class="client-form-actions">
          <v-spacer />
          <!-- close button -->
          <v-btn variant="text" @click="$emit('close')">Cancel</v-btn>

          <!-- save button -->
          <v-btn
            :color="client ? 'orange' : 'primary'"
            variant="elevated"
            rounded="lg"
            :disabled="!isFormValid"
            :prepend-icon="client ? 'mdi-check' : 'mdi-content-save'"
            @click="submit"
          >
            {{ client ? "Update" : "Save" }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  props: ["client"],
  emits: ["submit", "close"],

  data() {
    return {
      isFormValid: false,
      form: {
        name: this.client?.name || "",
        email: this.client?.email || "",
        phone: this.client?.phone || "",
        address: this.client?.address || "",
        project_budget: this.client?.project_budget || "",
        company: this.client?.company || "",
        employee_count: this.client?.employee_count || "",
      },
    };
  },

  methods: {
    // submit form data to parent component
    async submit() {
      const payload = this.client
        ? {
            id: this.client.id,
            phone: this.form.phone,
            address: this.form.address,
            project_budget: this.form.project_budget,
          }
        : { ...this.form };
      this.$emit("submit", payload);
    },

    required(v) {
      return !!v || "This field is required";
    },
  },
};
</script>
