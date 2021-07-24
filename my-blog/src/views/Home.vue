<template>
  <div class="home">
    Home
    <h2>Refs</h2>
    <p>{{ dataOne.name }} - {{ dataOne.age }}</p>
    <button @click="updateDataOne">Update Age</button>
    <h2>Reactive</h2>
    <p>{{ dataTwo.name }} - {{ dataTwo.age }}</p>
    <button @click="updateDataTwo">Update Age</button>
  </div>
</template>

<script>
import { ref, reactive } from "vue";
export default {
  name: "Home",
  setup() {
    const dataOne = ref({
      name: "Hazel",
      age: 22,
    });
    const dataTwo = reactive({
      name: "Ariane",
      age: 19,
    });

    const updateDataOne = () => {
      dataOne.value.age = 23;
    };

    const updateDataTwo = () => {
      dataTwo.age = 20;
    };

    return { dataOne, updateDataOne, dataTwo, updateDataTwo };
  },
};
</script>
