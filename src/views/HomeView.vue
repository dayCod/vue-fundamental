<script>
import UnorderedList from '@/components/UnorderedList.vue'
import { useFlash } from '@/composables/useFlash.js'

export default {
  setup() {
    let { flash } = useFlash()
    return { flash }
  },

  components: { UnorderedList },
}
</script>

<template>
  <h1>Home Page</h1>
  <UnorderedList>
    <template #title>
      <h2>Unordered List Title</h2>
    </template>
    <template #items>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </template>
  </UnorderedList>
  <button @click="flash('Hi!', 'Hello World', 'info')">Click me</button>
</template>
