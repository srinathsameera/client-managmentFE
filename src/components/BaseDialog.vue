<template>
  <v-dialog :model-value="modelValue" :max-width="maxWidth" :fullscreen="fullscreen"
    @update:model-value="$emit('update:modelValue', $event)">
    <v-card class="base-dialog-card">
      <!-- fixed header -->
      <v-card-title class="base-dialog-header d-flex justify-space-between align-center">
        {{ title }}
        <v-btn icon variant="text" @click="close">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>

      <v-divider />

      <!-- scrollable body -->
      <v-card-text class="base-dialog-body">
        <slot />
      </v-card-text>

      <!-- actions -->
      <v-card-actions v-if="$slots.actions">
        <slot name="actions" />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "BaseDialog",
  emits: ["update:modelValue", "closed"],
  props: {
    modelValue: { type: Boolean, default: false, required: true },
    title: { type: String, default: "" },
    maxWidth: { type: String, default: "600px" },
    fullscreen: { type: Boolean, default: false },
  },

  methods: {
    close() {
      this.$emit("update:modelValue", false);
      this.$emit("closed");
    },
  },
};


</script>
