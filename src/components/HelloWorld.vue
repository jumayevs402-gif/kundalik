<template>
  <div class="diagnostic-box-wrapper">
    <div class="diag-header">
      <h4>💻 Tizim Holati Paneli (Telemetry)</h4>
      <span class="pulse-dot"></span>
    </div>
    <div class="diag-body">
      <div class="data-row"><span>Versiya:</span> <strong>v3.1.0-Stable</strong></div>
      <div class="data-row"><span>Engine:</span> <strong>Vue 3 + Vite Pro</strong></div>
      <div class="data-row"><span>Kesh statusi:</span> <strong class="green-text">Sinxronizatsiya faol</strong></div>
    </div>
  </div>
</template>

<style scoped>
.diagnostic-box-wrapper { padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; display: flex; flex-direction: column; gap: 10px; }
.diag-header { display: flex; justify-content: space-between; align-items: center; }
.diag-header h4 { margin: 0; font-size: 13px; color: #475569; font-weight: 700; }
.pulse-dot { width: 6px; height: 6px; background: #3b82f6; border-radius: 50%; }
.diag-body { display: flex; flex-direction: column; gap: 4px; }
.data-row { display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
.data-row strong { color: #1e293b; }
.green-text { color: #10b981 !important; }
</style>