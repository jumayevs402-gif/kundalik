<template>
  <aside class="sidebar-container student-theme">
    <div class="sidebar-brand">
      <div class="logo-box">💎</div>
      <h2>KUNDALIK PRO</h2>
    </div>

    <div class="student-profile-card">
      <div class="avatar-ring">👨‍🎓</div>
      <div class="info">
        <h3>{{ studentName }}</h3>
        <span class="class-badge">9 - "A" sinf o'quvchisi</span>
      </div>
    </div>

    <nav class="sidebar-menu">
      <router-link to="/" class="menu-item" active-class="active">
        <span class="m-icon">🎯</span> Panel boshqaruvi
      </router-link>
      <router-link to="/grades" class="menu-item" active-class="active">
        <span class="m-icon">💯</span> Mening Baholarim
      </router-link>
      <router-link to="/schedule" class="menu-item" active-class="active">
        <span class="m-icon">📅</span> Dars Jadvali
      </router-link>
      <router-link to="/tasks" class="menu-item" active-class="active">
        <span class="m-icon">📋</span> Uy Vazifalari
      </router-link>
      <router-link to="/messages" class="menu-item" active-class="active">
        <span class="m-icon">💬</span> Xabarlashuv tizimi
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <button @click="$emit('logout')" class="logout-btn">🚪 Tizimdan chiqish</button>
    </div>
  </aside>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['logout'])
const studentName = ref('Foydalanuvchi')

onMounted(() => {
  // LocalStorage dan login qilingan foydalanuvchi nomini o'qiymiz
  const savedUser = localStorage.getItem('user_login')
  if (savedUser) {
    studentName.value = savedUser
  }
})
</script>

<style scoped>
.sidebar-container { width: 280px; background: #1e293b; color: #fff; display: flex; flex-direction: column; padding: 24px; box-sizing: border-box; border-right: 1px solid #334155; }
.sidebar-brand { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
.logo-box { font-size: 24px; background: #3b82f6; padding: 6px; border-radius: 10px; }
.sidebar-brand h2 { font-size: 18px; margin: 0; font-weight: 900; letter-spacing: 0.5px; color: #f8fafc; }
.student-profile-card { display: flex; align-items: center; gap: 12px; padding: 14px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; margin-bottom: 24px; }
.avatar-ring { font-size: 24px; background: rgba(59, 130, 246, 0.2); padding: 6px; border-radius: 50%; }
.student-profile-card h3 { margin: 0; font-size: 14px; color: #f1f5f9; font-weight: 600; }
.class-badge { font-size: 11px; color: #94a3b8; font-weight: 500; }
.sidebar-menu { display: flex; flex-direction: column; gap: 6px; flex: 1; }
.menu-item { display: flex; align-items: center; gap: 12px; padding: 12px 14px; color: #94a3b8; text-decoration: none; font-weight: 600; font-size: 14px; border-radius: 10px; transition: all 0.2s; }
.m-icon { font-size: 16px; }
.menu-item:hover { color: #f1f5f9; background: rgba(255, 255, 255, 0.05); }
.menu-item.active { background: #3b82f6; color: #fff; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.25); }
.logout-btn { width: 100%; padding: 12px; background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.15); color: #f87171; border-radius: 10px; cursor: pointer; font-weight: 700; font-size: 13px; transition: all 0.2s; }
.logout-btn:hover { background: #ef4444; color: white; border-color: #ef4444; }
</style>