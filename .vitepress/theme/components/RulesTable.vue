<script setup lang="ts">
import rules from "@data/rules.json";
import { VPButton } from "vitepress/theme";
import { computed, onMounted, ref, watch } from "vue";
import { fixes } from "./utils/fixEmoji";

type Rule = (typeof rules)[number];

const columns = [
  { key: "name", label: "Rule name", sortValue: (rule: Rule) => rule.value },
  { key: "category", label: "Category", sortValue: (rule: Rule) => rule.category },
  { key: "default", label: "Default", sortValue: (rule: Rule) => (rule.default ? 0 : 1) },
  { key: "fix", label: "Fixable?", sortValue: (rule: Rule) => fixes[rule.fix].icon },
  { key: "version", label: "Version", sortValue: (rule: Rule) => versionOrder(rule.version) },
];

/** Pads each number, so that comparing the text puts 0.9.0 before 0.10.0. */
function versionOrder(version: string): string {
  return version.replace(/\d+/g, (number) => number.padStart(5, "0"));
}

const categories = [...new Set(rules.map((rule) => rule.category))].sort();

const sort = ref("name");
const descending = ref(false);
const category = ref("all");
const onlyFixable = ref(false);

const rows = computed(() => {
  const { sortValue } = columns.find((column) => column.key === sort.value)!;
  const order = descending.value ? -1 : 1;
  return rules
    .filter((rule) => category.value === "all" || rule.category === category.value)
    .filter((rule) => !onlyFixable.value || rule.fix !== "none")
    .sort((a, b) => {
      const [left, right] = [sortValue(a), sortValue(b)];
      return left === right ? 0 : left < right ? -order : order;
    });
});

function sortBy(key: string) {
  descending.value = sort.value === key && !descending.value;
  sort.value = key;
}

function resetFilters() {
  category.value = "all";
  onlyFixable.value = false;
}

// The server renders the page without a query, so the address is read once that markup is hydrated.
onMounted(() => {
  const query = new URLSearchParams(location.search);
  const isColumn = columns.some((column) => column.key === query.get("sort"));
  if (isColumn) sort.value = query.get("sort")!;
  descending.value = query.get("dir") === "desc";
  if (categories.includes(query.get("category")!)) category.value = query.get("category")!;
  onlyFixable.value = query.get("has_fix") === "true";
});

watch([sort, descending, category, onlyFixable], () => {
  const url = new URL(location.href);
  const update = (name: string, value: string, isInitial: boolean) =>
    isInitial ? url.searchParams.delete(name) : url.searchParams.set(name, value);
  update("sort", sort.value, sort.value === "name");
  update("dir", "desc", !descending.value);
  update("category", category.value, category.value === "all");
  update("has_fix", "true", !onlyFixable.value);
  history.replaceState(history.state, "", url);
});
</script>

<template>
  <div class="filters">
    <label class="category">
      Category
      <select v-model="category">
        <option value="all">All</option>
        <option v-for="name in categories" :key="name" :value="name">
          {{ name[0].toUpperCase() + name.slice(1) }}
        </option>
      </select>
    </label>
    <VPButton theme="alt" text="Reset filters" @click="resetFilters" />
    <label class="fixable">
      <input v-model="onlyFixable" type="checkbox" />
      Only rules with a fix
    </label>
  </div>

  <table>
    <thead>
      <tr>
        <th
          v-for="{ key, label } in columns"
          :key="key"
          :aria-sort="sort !== key ? undefined : descending ? 'descending' : 'ascending'"
        >
          <button type="button" @click="sortBy(key)">
            {{ label }}
            <span v-if="sort === key" aria-hidden="true">{{ descending ? "▼" : "▲" }}</span>
          </button>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="rule in rows" :key="rule.value">
        <td>
          <a :href="`/docs/guide/usage/linter/rules/${rule.value}`">{{ rule.value }}</a>
        </td>
        <td>{{ rule.category }}</td>
        <td class="mark">{{ rule.default ? "✅" : "" }}</td>
        <td class="mark" :title="fixes[rule.fix].title">{{ fixes[rule.fix].icon }}</td>
        <td :title="`Added in ${rule.version}`">v{{ rule.version }}</td>
      </tr>
      <tr v-if="rows.length === 0">
        <td :colspan="columns.length">No rule matches these filters.</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: 12px;
}

.category {
  flex: 1;
}

select {
  display: block;
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
  background: var(--vp-c-bg-elv);
}

.fixable {
  flex-basis: 100%;
}

th button {
  font-weight: inherit;
  white-space: nowrap;
}

.mark {
  text-align: center;
  white-space: nowrap;
}
</style>
