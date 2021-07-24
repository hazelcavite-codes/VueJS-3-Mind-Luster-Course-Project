<template>
  <div class="home">
    Home
    <p ref="p">My name is {{ name }}. {{ age }} years old.</p>
    <button @click="handleClick">Click Me</button>
    <button @click="age++">Add Age</button>
    <input type="text" v-model="name">
  </div>
</template>

<script>
import { ref } from "vue";
export default {
  name: "Home",
  setup() {
    // const p = ref(null);

    console.log("setup");

    let name = ref("Hazel");
    let age = ref(22);

    const handleClick = () => {
      name.value = "Lea";
      age.value = 23;
    };

    return { name, age, handleClick, p };
  },
};
</script>
