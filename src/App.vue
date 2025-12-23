<script>
import { RouterLink, RouterView } from 'vue-router'

export default {
  components: { RouterLink, RouterView },
}
</script>

<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink class="nav-items" to="/">Home</RouterLink>
        <RouterLink class="nav-items" to="/about">About</RouterLink>
        <RouterLink class="nav-items" to="/input">Input</RouterLink>
        <RouterLink class="nav-items" to="/exam">Exam</RouterLink>
        <RouterLink class="nav-items" to="/counter">Counter</RouterLink>
        <RouterLink class="nav-items" to="/team">Team</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>
