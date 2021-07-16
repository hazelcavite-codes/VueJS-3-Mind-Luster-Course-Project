<template>
  <h1>{{ title }}</h1>
  <teleport to=".modals" v-if="showModal">
    <Modal :theme="theme" @close="toggleModal">
      <template v-slot:links>
        <a href="#">Sign Up</a>
        <a href="#">More Info</a>
        <a href="#" @click="toggleModalTwo">Click Me!</a>
      </template>
      <h1>HazelChuuu Giveaway!</h1>
      <p>Grab your hazelnut swag for half price!</p>
    </Modal>
  </teleport>
  <teleport to=".modals" v-if="showModalTwo">
    <Modal @close="toggleModalTwo">
      <template v-slot:family>
        <h1>Cavite Fam</h1>
        <div v-for="name in caviteNames" :key="name">
          <p>{{ name }}</p>
        </div>
      </template>
      <h1>Doki Doki Fam</h1>
      <div v-for="name in dokiNames" :key="name">
        <p>{{ name }}</p>
      </div>
    </Modal>
  </teleport>
  <br />
  <button @click.alt="toggleModal">Open Modal (Alt)</button>
</template>

<script>
import Modal from "./components/Modal.vue";

export default {
  name: "App",
  components: { Modal },
  data() {
    return {
      title: "My first Vue App",
      theme: "",
      showModal: false,
      showModalTwo: false,
      caviteNames: [
        "Hazel Cavite",
        "Ariane Cavite",
        "Anacorina Cavite",
        "Bong Cavite",
      ],
      dokiNames: [
        "Hazel Cavite",
        "Mark Uypuanco",
        "Jay Uypuanco",
        "Maureen Mantos",
        "Niel Bryan Sebastian",
        "Benhur Puyao",
        "Aldren Sanchez",
        "Erickson de Gracia",
        "Peter Busque",
        "Emil Peter Ranara",
      ],
    };
  },
  methods: {
    handleClick() {
      console.log(this.$refs.name);
      this.$refs.name.classList.add("active");
      this.$refs.name.focus();
    },
    toggleModal() {
      this.showModal = !this.showModal;
    },
    toggleModalTwo() {
      this.showModal = this.$emit("close");
      this.showModalTwo = !this.showModalTwo;
    },
  },
};
</script>

<style>
#app, .modals {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
h1 {
  border-bottom: 1px solid #ddd;
  display: inline-block;
  padding-bottom: 10px;
}
</style>
