<template>
  <div class="card">
    <slot />
  </div>
</template>

<style scoped>
.card {
  width: 18rem;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  word-wrap: break-word;
  background-color: #fff;
  background-clip: border-box;
  border-radius: 0.25rem;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
  flex: 1 1 auto;
  padding: 1rem 1rem;
  gap: 20px;
}
</style>
