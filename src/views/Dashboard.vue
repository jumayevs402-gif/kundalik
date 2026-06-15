<template>
  <div class="analytics-dashboard-view">
    
    <header class="view-title-segment">
      <div class="txt-group">
        <h1>Boshqaruv va Monitoring Markazi</h1>
        <p>Xush kelibsiz, <strong>{{ userName }}</strong>! Tizim ko'rsatkichlari, sinf reytingi dinamikasi va ma'muriy xabarlar boshqaruvi</p>
      </div>
      <div class="action-cluster">
        <button @click="refreshDashboardMetrics" class="refresh-action-btn" :class="{ spinning: isRefreshing }">
          🔄 Ma'lumotlarni Yangilash
        </button>
      </div>
    </header>

    <section class="metrics-infographics-grid">
      <div class="infographic-card blue-gradient">
        <div class="meta-info">
          <span class="tag">Muvaffaqiyat ko'rsatkichi</span>
          <h3>GPA Ko'rsatkich</h3>
          <p class="num">4.92 / 5.0</p>
        </div>
        <div class="card-icon-illustration">📈</div>
        <div class="card-footer-trend">↗ Yangilanish: +0.12% bu oyda</div>
      </div>

      <div class="infographic-card green-gradient">
        <div class="meta-info">
          <span class="tag">Sinf davomomati</span>
          <h3>Faol Ishtirok</h3>
          <p class="num">98.4%</p>
        </div>
        <div class="card-icon-illustration">⚡</div>
        <div class="card-footer-trend">✓ Tasdiqlangan dars qoldirishlar: 0</div>
      </div>

      <div class="infographic-card purple-gradient">
        <div class="meta-info">
          <span class="tag">Xavfsizlik & Tizim</span>
          <h3>Sessiya Himoyasi</h3>
          <p class="num">TLS 1.3</p>
        </div>
        <div class="card-icon-illustration">🛡️</div>
        <div class="card-footer-trend">🔐 Shifrlangan JWT faol</div>
      </div>
    </section>

    <div class="dashboard-double-layout">
      
      <div class="feed-section-card">
        <div class="card-header-with-actions">
          <h3>📢 Ma'muriy E'lonlar va Bildirishnomalar</h3>
          <span class="count-indicator">Jami: {{ operationalBulletins.length }} ta faol e'lon</span>
        </div>

        <div class="bulletins-stack">
          <div 
            v-for="bulletin in operationalBulletins" 
            :key="bulletin.id" 
            class="bulletin-node" 
            :class="{ highlight: bulletin.priority === 'high' }"
          >
            <div class="node-top-meta">
              <span class="node-badge" :class="bulletin.priority">{{ bulletin.badgeText }}</span>
              <span class="node-time">{{ bulletin.timestamp }}</span>
            </div>
            <h4>{{ bulletin.title }}</h4>
            <p>{{ bulletin.description }}</p>
            
            <div class="node-footer">
              <div class="author-info">
                <span>Yuboruvchi: <strong>{{ bulletin.author }}</strong></span>
              </div>
              <button @click="archiveBulletin(bulletin.id)" class="archive-action-node-btn">Yopish ✕</button>
            </div>
          </div>
        </div>
      </div>

      <div class="side-widgets-column">
        <HelloWorld />

        <div class="interactive-mini-calendar">
         <div class="cal-header">
  <h4>📅 Reja Taqvim - Iyun 2026</h4>
  <button @click="addNewEvent" style="cursor: pointer; background: #10b981; color: white; border: none; padding: 2px 8px; border-radius: 4px;">+ Qo'shish</button>
</div>
          <div class="cal-grid-days">
            <span class="grid-head">Du</span><span class="grid-head">Se</span><span class="grid-head">Cho</span>
            <span class="grid-head">Pa</span><span class="grid-head">Ju</span><span class="grid-head">Sha</span>
            <span class="grid-head">Ya</span>
            
            <span v-for="day in 30" 
                  :key="day" 
                  class="day-cell" 
                  :class="{ current: day === 13, event: hasEvent(day) }"
                  :title="getEventTitle(day)">
              {{ day }}
            </span>
          </div>
          <div class="cal-legend">
            <div><span class="legend-dot current"></span> Bugun</div>
            <div><span class="legend-dot event"></span> Rejam</div>
          </div>
        </div>

        <div class="system-logs-widget">
          <h4>⚙️ Real-time Activity Stream</h4>
          <div class="logs-container">
            <p class="log-entry"><code>[19:20:11]</code> LocalStorage sinxronizatsiyasi muvaffaqiyatli yakunlandi.</p>
            <p class="log-entry"><code>[19:15:04]</code> JWT sessiya token muddati tekshirildi (OK).</p>
            <p class="log-entry"><code>[19:02:40]</code> Foydalanuvchi interfeysi muvaffaqiyatli yuklandi.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import HelloWorld from '../components/HelloWorld.vue'

const isRefreshing = ref(false)
const userName = ref('Foydalanuvchi')
const events = ref([
  { date: 15, title: 'Matematika imtihoni' },
  { date: 18, title: 'Taqdirlash marosimi' }
]);

onMounted(() => {
  const savedUser = localStorage.getItem('user_login')
  if (savedUser) userName.value = savedUser
})

const addNewEvent = () => {
  const day = prompt("Kunni kiriting (1-30):");
  const title = prompt("Reja nomini kiriting:");
  if (day && title && parseInt(day) >= 1 && parseInt(day) <= 30) {
    events.value.push({ date: parseInt(day), title: title });
  }
};

const hasEvent = (day) => events.value.some(e => e.date === day);
const getEventTitle = (day) => events.value.find(e => e.date === day)?.title || '';

const operationalBulletins = ref([
  { id: 1, priority: 'high', badgeText: 'Muhim', timestamp: 'Bugun, 09:12', title: 'Yakuniy Davlat Attestatsiyasi Tartibi', description: '9-sinf bitiruvchilari uchun yakuniy nazorat ishlari va imtihon biletlari tasdiqlandi.', author: 'Maktab Ma\'muriyati' },
  { id: 2, priority: 'normal', badgeText: 'Eslatma', timestamp: 'Kecha, 14:00', title: 'Yozgi Ta\'mirlash Ishlari', description: 'Maktab hududida yozgi rekonstruksiya ishlari ketayotganligi munosabati bilan ehtiyot bo\'ling.', author: 'Xavfsizlik bo\'limi' }
])

const refreshDashboardMetrics = () => {
  isRefreshing.value = true
  setTimeout(() => { isRefreshing.value = false }, 1000)
}

const archiveBulletin = (id) => {
  operationalBulletins.value = operationalBulletins.value.filter(b => b.id !== id)
}
</script>

<style scoped>
/* Avvalgi stillar... */
.add-event-btn { background: #10b981; color: white; border: none; padding: 2px 8px; border-radius: 4px; cursor: pointer; font-size: 10px; font-weight: bold; margin-left: 10px; }
.analytics-dashboard-view { display: flex; flex-direction: column; gap: 28px; font-family: 'Inter', sans-serif; }
/* (Qolgan stillar o'zgarishsiz qoldi) */
.view-title-segment { display: flex; justify-content: space-between; align-items: center; background: white; padding: 20px 24px; border-radius: 16px; border: 1px solid #e2e8f0; }
.view-title-segment h1 { margin: 0; font-size: 24px; color: #0f172a; font-weight: 800; letter-spacing: -0.5px; }
.view-title-segment p { margin: 4px 0 0 0; color: #64748b; font-size: 14px; }
.refresh-action-btn { background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1; padding: 10px 18px; border-radius: 10px; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
.refresh-action-btn:hover { background: #e2e8f0; color: #0f172a; }
.refresh-action-btn.spinning { animation: spin 1s linear infinite; pointer-events: none; opacity: 0.6; }
@keyframes spin { 100% { transform: rotate(360deg); } }
.metrics-infographics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
.infographic-card { border-radius: 24px; padding: 24px; color: white; display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05); min-height: 140px; }
.blue-gradient { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); }
.green-gradient { background: linear-gradient(135deg, #10b981 0%, #047857 100%); }
.purple-gradient { background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%); }
.meta-info { display: flex; flex-direction: column; gap: 4px; z-index: 2; }
.meta-info .tag { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.75px; opacity: 0.85; }
.meta-info h3 { margin: 0; font-size: 18px; font-weight: 600; }
.meta-info .num { margin: 6px 0 0 0; font-size: 28px; font-weight: 900; letter-spacing: -0.5px; }
.card-icon-illustration { font-size: 48px; opacity: 0.15; position: absolute; right: 20px; top: 20px; user-select: none; }
.card-footer-trend { font-size: 11px; font-weight: 600; opacity: 0.9; margin-top: 14px; background: rgba(255,255,255,0.12); padding: 4px 10px; border-radius: 6px; width: max-content; }
.dashboard-double-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
@media (max-width: 1024px) { .dashboard-double-layout { grid-template-columns: 1fr; } }
.feed-section-card { background: white; padding: 28px; border-radius: 20px; border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 20px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02); }
.card-header-with-actions { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 14px; }
.card-header-with-actions h3 { margin: 0; font-size: 16px; color: #0f172a; font-weight: 800; }
.count-indicator { font-size: 12px; color: #64748b; font-weight: 600; background: #f1f5f9; padding: 4px 10px; border-radius: 8px; }
.bulletins-stack { display: flex; flex-direction: column; gap: 16px; }
.bulletin-node { background: #f8fafc; padding: 20px; border-radius: 14px; border-left: 5px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; transition: all 0.2s; }
.bulletin-node.highlight { border-left-color: #ef4444; background: #fff5f5; }
.node-top-meta { display: flex; justify-content: space-between; align-items: center; }
.node-badge { padding: 3px 8px; font-size: 10px; font-weight: 700; border-radius: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
.node-badge.high { background: #fee2e2; color: #991b1b; }
.node-badge.normal { background: #e0f2fe; color: #0369a1; }
.node-badge.low { background: #f3e8ff; color: #6b21a8; }
.node-time { font-size: 11px; color: #94a3b8; font-weight: 500; }
.bulletin-node h4 { margin: 0; font-size: 15px; color: #111827; font-weight: 700; }
.bulletin-node p { margin: 0; font-size: 13px; color: #374151; line-height: 1.6; }
.node-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; border-top: 1px dashed #e2e8f0; padding-top: 10px; font-size: 12px; }
.author-info { color: #64748b; }
.author-info strong { color: #334155; }
.archive-action-node-btn { background: transparent; border: none; color: #94a3b8; cursor: pointer; font-weight: 600; font-size: 11px; transition: color 0.2s; }
.archive-action-node-btn:hover { color: #ef4444; }
.side-widgets-column { display: flex; flex-direction: column; gap: 24px; }
.interactive-mini-calendar { background: white; padding: 20px; border-radius: 16px; border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02); }
.interactive-mini-calendar h4 { margin: 0; font-size: 14px; color: #0f172a; font-weight: 800; }
.cal-grid-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center; }
.grid-head { font-size: 11px; font-weight: 700; color: #94a3b8; padding-bottom: 4px; }
.day-cell { padding: 8px 0; font-size: 12px; font-weight: 600; color: #334155; border-radius: 8px; display: inline-block; transition: all 0.2s; }
.day-cell:hover { background: #f1f5f9; cursor: pointer; }
.day-cell.current { background: #2563eb; color: white; font-weight: 700; box-shadow: 0 4px 10px rgba(37, 99, 235, 0.3); }
.day-cell.event { border: 1px solid #7c3aed; color: #7c3aed; background: #f5f3ff; }
.cal-legend { display: flex; gap: 14px; font-size: 11px; color: #64748b; font-weight: 600; margin-top: 6px; }
.legend-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
.legend-dot.current { background: #2563eb; }
.legend-dot.event { background: #7c3aed; }
.system-logs-widget { background: #0f172a; padding: 20px; border-radius: 16px; color: #94a3b8; display: flex; flex-direction: column; gap: 10px; }
.system-logs-widget h4 { margin: 0; font-size: 12px; color: #f1f5f9; text-transform: uppercase; letter-spacing: 0.5px; }
.logs-container { display: flex; flex-direction: column; gap: 6px; font-family: monospace; font-size: 11px; }
.log-entry { margin: 0; line-height: 1.4; white-space: normal; word-break: break-all; }
.log-entry code { color: #38bdf8; }
</style>