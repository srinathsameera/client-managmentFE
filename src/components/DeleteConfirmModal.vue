<template>
  <v-dialog
    :model-value="deleteModel"
    max-width="400"
    @update:deleteModel="$emit('update:modelValue', $event)"
  >
    <v-card>
      <!-- modal title -->
      <v-card-title class="pa-4">
        <div>
          <v-icon color="error" class="mr-2">mdi-alert-circle</v-icon>
          Confirm Delete
        </div>
      </v-card-title>

      <v-divider />

      <!-- modal content -->
      <v-card-text class="pa-4">
        <p>
          Are you sure you want to  delete <strong>{{ itemName }}</strong
          >?
        </p>
      </v-card-text>

      <!-- modal buttons -->
      <v-card-actions class="pa-4 ga-2 justify-end">
        <v-btn variant="outlined" @click="$emit('update:modelValue', false)"
          >Cancel</v-btn
        >
        <v-btn color="error" variant="flat" @click="confirmDelete"
          >Delete</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "DeleteConfirmModal",

  props: {
    deleteModel: {
      type: Boolean,
      default: false,
    },
    itemName: {
      type: String,
      default: "this item",
    },
  },

  methods: {
    confirmDelete() {
      this.$emit("confirm");
      this.$emit("update:modelValue", false);
    },
  },
};
</script>
