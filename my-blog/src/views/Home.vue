<template>
  <div class="home">
    Home
    <input type="text" v-model="search" />
    <div v-for="name in matchingNames" :key="name">
      {{ name }}
    </div>
  </div>
</template>

<script>
import { computed, ref } from "vue";

export default {
  name: "Home",
  setup() {
    const search = ref("");
    const names = ref(["Hazel", "Ariane", "Clizen", "Mark"]);

    const matchingNames = computed(() => {
      return names.value.filter((name) => {
        name.includes(search.value);
      });
    });

    return { names, search, matchingNames };
  },
};
</script>
