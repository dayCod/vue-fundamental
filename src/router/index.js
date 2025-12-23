import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import InputView from '@/views/InputView.vue'
import ExamView from '@/views/ExamView.vue'
import CounterView from '@/views/CounterView.vue'
import TeamView from '@/views/TeamView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/input',
      name: 'input',
      component: InputView,
    },
    {
      path: '/exam',
      name: 'exam',
      component: ExamView,
    },
    {
      path: '/counter',
      name: 'counter',
      component: CounterView,
    },
    {
      path: '/team',
      name: 'team',
      component: TeamView,
    },
  ],
})

export default router
