import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import LoginPage from '@/views/LoginPage.vue'
import NavBar from '@/views/NavBar.vue'
import ChatPage from '@/views/ChatPage.vue'
import { isRouterAnimating, nextThemeColor } from "@/stores/status"


const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    components: {
      default: HomePage,
      nav_bar: NavBar,
    },
    meta: { 
      layout: 'default',
      themeColor: "var(--bg-primary)"
    }
  },
  {
    path: '/login',
    name: 'Login',
    components: {
      default: LoginPage,
      nav_bar: NavBar,
    },
    meta: { 
      layout: 'default',
      themeColor: "var(--bg-primary)"
    }
  },
  {
    path: '/chat',
    name: 'Chat',
    components: {
      default: ChatPage,
      nav_bar: NavBar,
    },
    meta: { 
      layout: 'default', 
      themeColor: "var(--bg-primary)"
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, _from) => {
  nextThemeColor.value = (to.meta.themeColor as string) || '#ffffff';

  if (isRouterAnimating.value) {
    return false;
  }
});

export default router
