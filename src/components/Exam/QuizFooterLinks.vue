<script setup>
import { inject } from 'vue'

let quiz = inject('quiz')
</script>

<template>
  <h3>{{ quiz.name }}</h3>
</template>
