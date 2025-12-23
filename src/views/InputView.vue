<script setup>
import TabbableTextarea from '@/components/TabbableTextarea.vue'
import { ref } from 'vue'

let textarea = ref('This is a textarea')
</script>

<template>
  <div style="display: grid; place-items: center; height: 100vh">
    <TabbableTextarea v-model="textarea" style="width: 50%; height: 50vh" />
  </div>
</template>
