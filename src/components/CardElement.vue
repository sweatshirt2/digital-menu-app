<script lang="ts" setup></script>

<template>
  <div class="bg-white/5 rounded-lg p-6">
    <div class="mb-4" v-if="$slots.header">
      <slot name="header" />
    </div>

    <div>
      <slot />
    </div>

    <div class="mt-4 text-sm text-gray-400" v-if="$slots.footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped></style>
