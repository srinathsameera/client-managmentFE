<template>
  <v-dialog model-value max-width="400" persistent>
    <v-card rounded="lg">
      <v-card-text class="pa-6 text-center">
        <v-icon size="56" color="red" class="mb-3">mdi-alert-circle</v-icon>
        <div class="text-h6 font-weight-bold mb-2">Delete Client</div>
        <div class="text-body-2 text-medium-emphasis">
          Are you sure you want to delete
          <span class="font-weight-bold text-high-emphasis">{{
            clientName
          }}</span
          >? <br />This action cannot be undone.
        </div>
      </v-card-text>
      <v-divider />
      <v-card-actions class="pa-4">
        <v-spacer />

        <!-- close button -->
        <v-btn variant="text" @click="$emit('close')">Cancel</v-btn>

        <!-- confirm button -->
        <v-btn
          color="red"
          variant="elevated"
          rounded="lg"
          prepend-icon="mdi-delete"
          :loading="loading"
          @click="confirm"
        >
          Delete
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "DeleteConfirmation",
  emits: ["confirm", "close"],

  props: {
    clientName: { type: String, default: "" },
  },

  data() {
    return { loading: false };
  },

  methods: {
    async confirm() {
      this.loading = true;
      await this.$emit("confirm");
      this.loading = false;
    },
  },
};
</script>
