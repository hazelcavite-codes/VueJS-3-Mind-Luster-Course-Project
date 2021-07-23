<template>
  <h1>Jobs</h1>
  <div v-for="job in jobs" :key="job.id">
    <router-link :to="{ name: 'JobDetails', params: { id: job.id } }">
      <h2>{{ job.title }}</h2>
    </router-link>
  </div>
</template>

<script>
export default {
  data() {
    return {
      jobs: [
        { title: "Web Developer", id: 1, details: "lorem" },
        { title: "Web Designer", id: 2, details: "lorem" },
        { title: "Project Manager", id: 3, details: "lorem" },
        { title: "Project Leader", id: 4, details: "lorem" },
        { title: "QA Tester", id: 5, details: "lorem" },
      ],
    };
  },
};
</script>

<style></style>
