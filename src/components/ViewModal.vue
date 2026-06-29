<template>
  <v-dialog
    :model-value="modelValue"
    max-width="450"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-card class="view-modal">
      <!-- header -->
      <div class="modal-header">
        <div class="d-flex align-center ga-2">
          <v-icon color="white">mdi-information-outline</v-icon>
          <span class="modal-title">{{ title }}</span>
        </div>
        <v-btn
          icon
          variant="text"
          size="small"
          @click="$emit('update:modelValue', false)"
        >
          <v-icon color="white">mdi-close</v-icon>
        </v-btn>
      </div>

      <!-- fields -->
      <v-card-text class="pa-4">
        <div
          v-for="(field, index) in fields"
          :key="index"
          class="modal-field"
          :class="{ 'modal-field--last': index === fields.length - 1 }"
        >
          <span class="field-label">{{ field.label }}</span>
          <span class="field-value">{{ field.value ?? "-" }}</span>
        </div>
      </v-card-text>

      <!-- footer -->
      <v-card-actions class="pa-4 pt-0 justify-end">
        <v-btn
          variant="tonal"
          size="small"
          @click="$emit('update:modelValue', false)"
          >Close</v-btn
        >
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "ViewModal",
  emits: ["update:modelValue"],
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: "View Details" },
    fields: { type: Array, default: () => [] },
  },
};
</script>
