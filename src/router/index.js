import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Grades from '../views/Grades.vue'
import Messages from '../views/Messages.vue'
import Schedule from '../views/Schedule.vue'
import Tasks from '../views/Tasks.vue'
import Journal from '../views/teacher/Journal.vue'
import AssignTask from '../views/teacher/AssignTask.vue'

const routes = [
  { path: '/login', name: 'Login', component: Login, meta: { requiresAuth: false, title: 'Tizimga kirish', permissions: ['guest', 'student', 'teacher'] } },
  { path: '/', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true, title: 'Boshqaruv Paneli', permissions: ['student', 'teacher', 'admin'] } },
  { path: '/grades', name: 'Grades', component: Grades, meta: { requiresAuth: true, title: 'Baholar', permissions: ['student'] } },
  { path: '/schedule', name: 'Schedule', component: Schedule, meta: { requiresAuth: true, title: 'Jadval', permissions: ['student'] } },
  { path: '/tasks', name: 'Tasks', component: Tasks, meta: { requiresAuth: true, title: 'Vazifalar', permissions: ['student'] } },
  { path: '/messages', name: 'Messages', component: Messages, meta: { requiresAuth: true, title: 'Xabarlar', permissions: ['student', 'teacher'] } },
  { path: '/teacher/journal', name: 'TeacherJournal', component: Journal, meta: { requiresAuth: true, title: 'Jurnal', permissions: ['teacher'] } },
  { path: '/teacher/assign-task', name: 'AssignTask', component: AssignTask, meta: { requiresAuth: true, title: 'Vazifa berish', permissions: ['teacher'] } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('kundalik_token')
  const userRole = localStorage.getItem('user_role') || 'guest'
  
  // 1. Sahifa nomi
  document.title = to.meta.title || 'Kundalik Smart Pro'

  // 2. Himoyalangan sahifa va token yo'qligi
  if (to.meta.requiresAuth && !token) {
    return next('/login')
  }

  // 3. Login bo'lgan holda login sahifasiga kirish
  if (to.name === 'Login' && token) {
    return next('/')
  }

  // 4. Ruxsatlarni tekshirish (permissions massivi bo'yicha)
  if (to.meta.permissions && !to.meta.permissions.includes(userRole)) {
    console.error(`Ruxsat rad etildi: ${userRole} ushbu sahifaga kira olmaydi.`)
    return next('/') // Ruxsat bo'lmasa asosiy sahifaga qaytarish
  }

  next()
})

export default router