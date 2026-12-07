/*========== IMPORTS ==========*/
import { createRouter, createWebHistory } from 'vue-router'

import Frontpage from '../pages/Frontpage.vue'
import NotFound from '@/pages/NotFound.vue'

/*========== ROUTER ==========*/
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    /*========== FRONTPAGE ==========*/
    {
      path: '/',
      name: 'home',
      component: Frontpage
    },
    /*========== 404-PAGE ==========*/
    {
      path: '/:pathMatch(.*)*',
      name: '404',
      meta: { showOnList: false },
      component: NotFound
    }
  ],
})

export default router
