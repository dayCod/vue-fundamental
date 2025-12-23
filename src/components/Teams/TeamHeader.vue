<script setup>
defineProps({
  teams: Object,
})
</script>

<template>
  <div style="display: flex; justify-content: space-between; align-items: center; gap: 5px">
    <button :disabled="teams.members.length == teams.available_spots">
      Add Member ({{ teams.available_spots - teams.members.length }} Spots Left)
    </button>
    <h1>{{ teams.name }} Team</h1>
  </div>
</template>
