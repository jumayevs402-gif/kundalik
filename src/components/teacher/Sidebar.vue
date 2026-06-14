<template>
  <nav class="top-nav-menu teacher-theme">
    <div class="sidebar-brand">
      <div class="logo-box-green">⚡</div>
      <h2>USTOZ INTEGRAL</h2>
    </div>

    <div class="sidebar-menu">
      <router-link to="/" class="menu-item" active-class="active">
        <span class="m-icon"></span> Analitika
      </router-link>
      <router-link to="/teacher/journal" class="menu-item" active-class="active">
        <span class="m-icon"></span> Jurnal
      </router-link>
      <router-link to="/teacher/assign-task" class="menu-item" active-class="active">
        <span class="m-icon"></span> Vazifalar
      </router-link>
      <router-link to="/messages" class="menu-item" active-class="active">
        <span class="m-icon"></span> Chat
      </router-link>
    </div>

    <div class="user-control-zone">
      <div class="profile-card">
        <div class="avatar-crown"></div>
        <div class="info">
          <h3>{{ teacherName }}</h3>
          <span class="role-badge">9 - A sinf rahbari</span>
        </div>
      </div>
    
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'

defineEmits(['logout'])
const teacherName = ref('O\'qituvchi')

onMounted(() => {
  const savedUser = localStorage.getItem('user_login')
  if (savedUser) {
    teacherName.value = savedUser
  }
})
</script>

<style scoped>
/* Yopiq Yashil mavzusi va gorizontal layout */
.top-nav-menu { 
  display: flex; 
  align-items: center; 
  gap: 20px; 
  width: 100%; 
  padding: 10px 20px;
  background: #0a241a; 
}

.sidebar-brand { display: flex; align-items: center; gap: 10px; }
.logo-box-green { font-size: 18px; background: #10b981; padding: 5px; border-radius: 8px; }
.sidebar-brand h2 { font-size: 15px; margin: 0; color: #10b981; }

.sidebar-menu { display: flex; gap: 5px; flex: 1; }
.menu-item { display: flex; align-items: center; gap: 8px; padding: 8px 12px; color: #94a3b8; text-decoration: none; font-weight: 600; font-size: 13px; border-radius: 8px; transition: 0.2s; }
.menu-item:hover { background: rgba(16, 185, 129, 0.1); color: #fff; }
.menu-item.active { background: #10b981; color: white; }

.user-control-zone { display: flex; align-items: center; gap: 15px; }
.profile-card { display: flex; align-items: center; gap: 8px; padding: 5px 12px; background: rgba(16, 185, 129, 0.06); border: 1px solid rgba(16, 185, 129, 0.15); border-radius: 8px; }
.avatar-crown { font-size: 16px; }
.info h3 { margin: 0; font-size: 12px; color: #f8fafc; }
.role-badge { font-size: 10px; color: #10b981; font-weight: 700; }
.logout-btn { padding: 8px 15px; background: #7f1d1d; border: none; color: #f87171; border-radius: 8px; cursor: pointer; font-weight: 700; font-size: 12px; }
.logout-btn:hover { background: #ef4444; color: white; }
</style>