import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  {
    path: '/results',
    name: 'results',
    component: () => import('./views/ResultsView.vue')
  },
  {
    path: '/product/:id',
    name: 'product',
    component: () => import('./views/ProductView.vue')
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
