import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// Mahalliy ma'lumotlar bazasini dastlabki ma'lumotlar bilan to'ldirish (Seeder)
const initializeDatabaseSeed = () => {
  if (!localStorage.getItem('global_students')) {
    const initialStudents = [
      { id: 1, fullname: 'Sardor Rahimov', scores: { algebra: 5, nativeLanguage: 5, chemistry: 4 } },
      { id: 2, fullname: 'Madina Ahrorova', scores: { algebra: 4, nativeLanguage: 5, chemistry: 5 } },
      { id: 3, fullname: 'Asilbek Olimov', scores: { algebra: 3, nativeLanguage: 4, chemistry: 3 } }
    ]
    localStorage.setItem('global_students', JSON.stringify(initialStudents))
  }
  
  if (!localStorage.getItem('global_tasks')) {
    const initialTasks = [
      { id: 101, subject: 'Algebra va Analiz', text: '45-betdagi 12 va 14-misollarni to\'liq daftarga ko\'chirib yechish.', date: '2026-06-15', status: false },
      { id: 102, subject: 'Ona tili va imlo', text: 'Kasblar mavzusida kamida 150 ta so\'zdan iborat insho tayyorlash.', date: '2026-06-18', status: true }
    ]
    localStorage.setItem('global_tasks', JSON.stringify(initialTasks))
  }
}

initializeDatabaseSeed()

const app = createApp(App)

app.config.errorHandler = (err, vm, info) => {
  console.group('%c ⚠️ KUNDALIK CRITICAL LOG', 'color: #ef4444; font-weight: bold; font-size: 14px;')
  console.error('Xatolik xabari:', err.message)
  console.error('Komponent interfeysi:', vm?.$options?.name || 'Noma\'lum')
  console.error('Trace detali:', info)
  console.groupEnd()
}

app.use(router)
app.mount('#app')