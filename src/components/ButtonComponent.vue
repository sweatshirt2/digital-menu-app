<script lang="ts" setup></script>

<template>
  <button class="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-500" v-bind="$attrs">
    <slot />
  </button>
</template>

<style scoped></style>