<script setup lang="ts">
import { useData } from "vitepress";
import { computed } from "vue";
import Alert from "./Alert.vue";
import { fixes } from "./utils/fixEmoji";

const { frontmatter } = useData();
const fix = computed(() => fixes[frontmatter.value.fix]);
</script>

<template>
  <a class="overview" href="/docs/guide/usage/linter/rules">
    <span aria-hidden="true">←</span> Back to rules
  </a>
  <h1>
    {{ frontmatter.rule }}
    <Badge type="info">{{ frontmatter.category }}</Badge>
  </h1>
  <Alert v-if="frontmatter.default" icon="✅">This rule is turned on by default.</Alert>
  <Alert v-if="fix.icon" :icon="fix.icon">{{ fix.message }}</Alert>
</template>

<style scoped>
.overview {
  color: var(--vp-c-text-1);
  font-size: 15px;
  text-decoration: none;
}

.overview:hover {
  color: var(--vp-c-brand-1);
}

h1 {
  margin: 8px 0 16px;
}
</style>
