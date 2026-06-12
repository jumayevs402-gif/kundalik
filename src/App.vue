<template>
  <div class="kundalik-app-wrapper">
    <template v-if="isLoggedIn">
      <TeacherSidebar v-if="userRole === 'teacher'" @logout="handleLogout" />
      <StudentSidebar v-else-if="userRole === 'student'" @logout="handleLogout" />
    </template>
    
    <main class="main-content-viewport" :class="{ 'full-width': !isLoggedIn }">
      <div v-if="isLoggedIn" class="top-session-bar">
        <div class="session-info">
          <span class="pulse-indicator"></span>
          <p>Tizimda faol rol: <strong>{{ displayRole }}</strong></p>
        </div>
        <div class="time-clock">{{ currentSystemTime }}</div>
      </div>
      
      <router-view v-slot="{ Component }" @login-success="syncUserSession">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRouter } from 'vue-router'
import StudentSidebar from './components/student/Sidebar.vue'
import TeacherSidebar from './components/teacher/Sidebar.vue'

const router = useRouter()
const isLoggedIn = ref(false)
const userRole = ref('')
const currentSystemTime = ref('')
let timeInterval = null

const displayRole = computed(() => {
  if (userRole.value === 'teacher') return "O'qituvchi (Ustoz)"
  if (userRole.value === 'student') return "O'quvchi"
  return "Kiritilmagan"
})

const syncUserSession = () => {
  const token = localStorage.getItem('kundalik_token')
  isLoggedIn.value = !!token
  userRole.value = localStorage.getItem('user_role') || ''
}

const handleLogout = () => {
  if (confirm("Tizimdan chiqishni tasdiqlaysizmi?")) {
    localStorage.removeItem('kundalik_token')
    localStorage.removeItem('user_role')
    syncUserSession()
    router.push('/login')
  }
}

// 1. Sahifa birinchi marta yuklanganda
onMounted(() => {
  syncUserSession()
  timeInterval = setInterval(() => {
    currentSystemTime.value = new Date().toLocaleTimeString('uz-UZ')
  }, 1000)
})

// 2. Har qanday navigatsiyadan so'ng sessiyani yangilash
router.afterEach(() => {
  syncUserSession()
})

onBeforeUnmount(() => clearInterval(timeInterval))
</script>

<style scoped>
/* Asosiy layout */
.kundalik-app-wrapper { display: flex; min-height: 100vh; }
.main-content-viewport { flex: 1; padding: 24px; overflow-y: auto; }
.full-width { padding: 0; }
</style>