import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HomeIntro from '../views/HomeIntro.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'HomeIntro', component: HomeIntro },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
    },
    
  ],
})

export default router
