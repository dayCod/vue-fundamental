<script setup>
import Card from '@/components/Card.vue'
import Quiz from '@/components/Exam/Quiz.vue'
import { state } from '@/stores/quizStore'
</script>

<template>
  <div style="display: grid; place-items: center; height: 100vh">
    <Card>
      <Quiz :quiz="state" />
    </Card>
  </div>
</template>
