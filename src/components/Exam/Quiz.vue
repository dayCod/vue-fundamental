<script setup>
import QuizFooter from './QuizFooter.vue'
import QuizHeader from './QuizHeader.vue'
import QuizQuestion from './QuizQuestion.vue'
import { provide } from 'vue'

let props = defineProps({ quiz: Object })

provide('quiz', props.quiz)
</script>

<template>
  <QuizHeader />
  <QuizQuestion />
  <QuizFooter />
</template>
