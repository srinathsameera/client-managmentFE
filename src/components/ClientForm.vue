<template>
  <v-dialog model-value max-width="480">
    //card title
    <v-card :title="client ? 'Edit Client' : 'Add Client'">
      <v-card-text>
        <v-form ref="formRef" @submit.prevent="submit">
          <!-- full name -->
          <v-text-field
            v-model="form.name"
            label="Full Name"
            :rules="[required]"
            variant="outlined"
            density="compact"
            class="mb-2"
          />

          <!-- email -->
          <v-text-field
            v-model="form.email"
            label="Email"
            type="email"
            :rules="[required]"
            variant="outlined"
            density="compact"
            class="mb-2"
          />

          <!-- phone -->
          <v-text-field
            v-model="form.phone"
            label="Phone"
            :rules="[required]"
            variant="outlined"
            density="compact"
            class="mb-2"
          />

          <!-- Address -->
          <v-text-field
            v-model="form.address"
            label="Address"
            variant="outlined"
            density="compact"
            class="mb-2"
          />

          <!-- company name -->
          <v-text-field
            v-model="form.company"
            label="Company"
            :rules="[required]"
            variant="outlined"
            density="compact"
            class="mb-2"
          />

          <!-- employee count -->
          <v-text-field
            v-model="form.employee_count"
            label="Company"
            :rules="[required]"
            variant="outlined"
            density="compact"
            class="mb-2"
          />
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn @click="$emit('close')">Cancel</v-btn>
        <v-btn color="primary" @click="submit">{{
          client ? "Update" : "Add"
        }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: ["client"],

  emits: ["submit", "close"],

  data() {
    return {
      formRef: null,
      form: {
        name: this.client?.name || "",
        email: this.client?.email || "",
        phone: this.client?.phone || "",
        company: this.client?.company || "",
        employee_count: this.client?.employee_count || "",
      },
    };
  },
  methods: {
    // save client
    async submit() {
      const { valid } = await this.formRef.validate();
      if (!valid) return;

      this.$emit("submit", { ...this.form });
    },
  },
};
</script>
