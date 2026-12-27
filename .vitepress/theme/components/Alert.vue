<script setup lang="ts">
defineProps<{ icon: string }>();
</script>

<template>
  <p class="note">
    <span aria-hidden="true">{{ icon }}</span>
    <slot />
  </p>
</template>

<style scoped>
.note {
  display: flex;
  gap: 8px;
  padding: 11px 13px;
  border-radius: 8px;
  background: var(--vp-c-default-soft);
}
</style>
