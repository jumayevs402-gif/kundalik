<template>
  <div class="schedule-architecture-view">
    <header class="section-identity-bar">
      <h2>📅 Haftalik O'quv Jadvali (To'liq)</h2>
      <p>9-"A" Sinf | O'quv yili 2026 | Barcha fanlar bo'yicha dars taqsimoti</p>
    </header>

    <div class="schedule-grid">
      <div v-for="(lessons, day) in structuredScheduleData" :key="day" class="day-column">
        <div class="day-header">{{ localizeDayName(day) }}</div>
        
        <div class="lessons-container">
          <div v-for="(lesson, index) in lessons" :key="index" class="lesson-card">
            <span class="lesson-num">{{ index + 1 }}</span>
            <div class="lesson-info">
              <h4>{{ lesson.subject }}</h4>
              <p class="time">🕒 {{ lesson.time }}</p>
              <div class="tags">
                <span class="room">{{ lesson.room }}</span>
                <span class="type">{{ lesson.type }}</span>
              </div>
            </div>
          </div>
          
          <div v-if="lessons.length === 0" class="empty-state">Dars yo'q</div>
        </div>
      </div>
    </div>

    <div class="schedule-summary">
      <div class="summary-item">Jami darslar: {{ totalLessonCount }}</div>
      <div class="summary-item">Eng ko'p dars: Dushanba</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const structuredScheduleData = ref({
  monday: [
    { subject: 'Algebra va Analiz', time: '08:00', room: '304', type: 'Nazariya' },
    { subject: 'Ona tili', time: '08:50', room: '102', type: 'Amaliy' },
    { subject: 'Kimyo', time: '09:50', room: 'Lab-A', type: 'Laboratoriya' },
    { subject: 'Tarix', time: '10:40', room: '205', type: 'Ma\'ruza' }
  ],
  tuesday: [
    { subject: 'Ingliz tili', time: '08:00', room: '401', type: 'C1 guruh' },
    { subject: 'Geometriya', time: '08:50', room: '304', type: 'Amaliy' },
    { subject: 'Fizika', time: '09:50', room: '201', type: 'Nazariya' }
  ],
  wednesday: [
    { subject: 'Fizika', time: '08:00', room: '201', type: 'Nazariya' },
    { subject: 'Informatika', time: '08:50', room: 'Komp-Zal', type: 'Kodlash' },
    { subject: 'Huquq asoslari', time: '09:50', room: '110', type: 'Amaliy' }
  ],
  thursday: [
    { subject: 'Biologiya', time: '08:00', room: '108', type: 'Amaliy' },
    { subject: 'Geografiya', time: '08:50', room: '210', type: 'Nazariya' }
  ],
  friday: [
    { subject: 'Tarix', time: '08:50', room: '205', type: 'Ma\'ruza' },
    { subject: 'Adabiyot', time: '09:40', room: '102', type: 'Tahlil' }
  ],
  saturday: [
    { subject: 'Sport va Sog\'lom turmush', time: '09:00', room: 'Stadion', type: 'Amaliy' }
  ]
})

const totalLessonCount = computed(() => {
  return Object.values(structuredScheduleData.value).flat().length
})

const localizeDayName = (key) => {
  const map = { monday: 'Dushanba', tuesday: 'Seshanba', wednesday: 'Chorshanba', thursday: 'Payshanba', friday: 'Juma', saturday: 'Shanba' }
  return map[key]
}
</script>

<style scoped>
.schedule-architecture-view { padding: 20px; display: flex; flex-direction: column; gap: 20px; }
.schedule-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 15px; }
.day-column { background: #fff; padding: 15px; border-radius: 12px; border: 1px solid #e2e8f0; }
.day-header { font-weight: 800; color: #1e293b; margin-bottom: 15px; text-align: center; border-bottom: 2px solid #3b82f6; padding-bottom: 5px; }
.lesson-card { background: #f8fafc; padding: 10px; margin-bottom: 8px; border-radius: 8px; display: flex; gap: 10px; border-left: 3px solid #3b82f6; }
.lesson-num { font-weight: 700; color: #94a3b8; font-size: 12px; }
.lesson-info h4 { margin: 0; font-size: 13px; font-weight: 700; color: #0f172a; }
.time { font-size: 11px; color: #64748b; }
.tags { display: flex; gap: 5px; margin-top: 5px; }
.room, .type { font-size: 9px; padding: 2px 5px; border-radius: 4px; background: #e2e8f0; }
.schedule-summary { display: flex; gap: 15px; margin-top: 10px; }
.summary-item { background: #334155; color: white; padding: 10px 20px; border-radius: 8px; font-size: 13px; font-weight: 600; }
</style>