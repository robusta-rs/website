<script setup lang="ts">
defineProps<{ source: string }>();
</script>

<template>
  <ul>
    <li>
      <a :href="source" target="_blank" rel="noreferrer">Rule Source</a>
    </li>
  </ul>
</template>
