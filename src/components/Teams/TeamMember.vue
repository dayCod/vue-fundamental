<script setup>
let props = defineProps({
  name: String,
  email: String,
  status: String,
})
</script>

<template>
  <tr>
    <td>{{ props.name }}</td>
    <td>{{ props.email }}</td>
    <td>{{ props.status }}</td>
  </tr>
</template>
