<template>
  <aside class="sidebar-container teacher-theme">
    <div class="sidebar-brand">
      <div class="logo-box-green">⚡</div>
      <h2>USTOZ INTEGRAL</h2>
    </div>

    <div class="profile-card">
      <div class="avatar-crown">👩‍🏫</div>
      <div class="info">
        <h3>{{ teacherName }}</h3>
        <span class="role-badge">9 - A sinf rahbari</span>
      </div>
    </div>

    <nav class="sidebar-menu">
      <router-link to="/" class="menu-item" active-class="active">
        <span class="m-icon">📈</span> Global Analitika
      </router-link>
      <router-link to="/teacher/journal" class="menu-item" active-class="active">
        <span class="m-icon">📓</span> Elektron Jurnal
      </router-link>
      <router-link to="/teacher/assign-task" class="menu-item" active-class="active">
        <span class="m-icon">📤</span> Vazifalar Moduli
      </router-link>
      <router-link to="/messages" class="menu-item" active-class="active">
        <span class="m-icon">💬</span> Hamkorlik Chati
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <button @click="$emit('logout')" class="logout-btn">🚪 Tizimni Yopish</button>
    </div>
  </aside>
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
.sidebar-container { width: 280px; background: #0f172a; color: #fff; display: flex; flex-direction: column; padding: 24px; box-sizing: border-box; border-right: 1px solid #1e293b; }
.sidebar-brand { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
.logo-box-green { font-size: 24px; background: #10b981; padding: 6px; border-radius: 10px; }
.sidebar-brand h2 { font-size: 18px; margin: 0; font-weight: 900; color: #10b981; letter-spacing: 0.5px; }
.profile-card { display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(16, 185, 129, 0.06); border: 1px solid rgba(16, 185, 129, 0.15); border-radius: 12px; margin-bottom: 24px; }
.avatar-crown { font-size: 24px; background: rgba(16, 185, 129, 0.15); padding: 6px; border-radius: 50%; }
.profile-card h3 { margin: 0; font-size: 14px; color: #f8fafc; }
.role-badge { font-size: 11px; color: #10b981; font-weight: 700; }
.sidebar-menu { display: flex; flex-direction: column; gap: 6px; flex: 1; }
.menu-item { display: flex; align-items: center; gap: 12px; padding: 12px 14px; color: #94a3b8; text-decoration: none; font-weight: 600; border-radius: 10px; transition: all 0.2s; font-size: 14px; }
.m-icon { font-size: 16px; }
.menu-item:hover { color: #f1f5f9; background: rgba(255, 255, 255, 0.03); }
.menu-item.active { background: #10b981; color: #fff; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25); }
.logout-btn { width: 100%; padding: 12px; background: rgba(239, 68, 68, 0.08); border: none; color: #f87171; border-radius: 10px; cursor: pointer; font-weight: 700; font-size: 13px; }
.logout-btn:hover { background: #ef4444; color: white; }
</style>