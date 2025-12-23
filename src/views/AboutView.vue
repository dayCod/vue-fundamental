<script>
import flash from '@/mixins/flash.js'
export default {
  mixins: [flash],
}
</script>

<template>
  <h1>About Page</h1>
  <button @click="flash('Hi!', 'Hello World')">Click for the about me informations</button>
</template>
