<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Brain } from 'lucide-vue-next';
import { mockDataGenerator } from '../lib/mock-data';

const rawData = ref([]);
let interval = null;

onMounted(() => {
  rawData.value = mockDataGenerator.getPredictionData();
  interval = setInterval(() => {
    rawData.value = mockDataGenerator.getPredictionData();
  }, 1000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});

const formattedData = computed(() => {
  return rawData.value.map((point) => ({
    time: new Date(point.timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }),
    current: Number(point.current.toFixed(1)),
    predicted: Number(point.predicted.toFixed(1)),
  }));
});

const chartOptions = computed(() => ({
  chart: {
    id: 'ann-chart',
    toolbar: { show: false },
    animations: {
      enabled: true,
      easing: 'linear',
      dynamicAnimation: { speed: 1000 }
    },
    background: 'transparent',
    sparkline: { enabled: false }
  },
  theme: { mode: 'dark' },
  stroke: {
    curve: 'smooth',
    width: [2, 2],
    dashArray: [0, 6]
  },
  colors: ['#06B6D4', '#10B981'],
  grid: {
    borderColor: 'rgba(6, 182, 212, 0.1)',
    strokeDashArray: 4,
    padding: { left: 10, right: 10 }
  },
  xaxis: {
    categories: formattedData.value.map(d => d.time),
    labels: {
      show: true,
      style: { colors: '#94a3b8', fontSize: '9px' },
      rotate: -45,
      hideOverlappingLabels: true
    },
    axisBorder: { show: false },
    axisTicks: { show: false }
  },
  yaxis: {
    labels: {
      style: { colors: '#94a3b8', fontSize: '10px' },
      formatter: (val) => val.toFixed(0) + '°'
    }
  },
  tooltip: { theme: 'dark' },
  legend: {
    position: 'top',
    fontSize: '11px',
    horizontalAlign: 'center',
    labels: { colors: '#f8fafc' },
    markers: { width: 8, height: 8 }
  }
}));

const chartSeries = computed(() => [
  { name: 'Current', data: formattedData.value.map(d => d.current) },
  { name: 'Predicted', data: formattedData.value.map(d => d.predicted) }
]);

const avgCurrent = computed(() => {
  if (rawData.value.length === 0) return 0;
  const sum = rawData.value.reduce((acc, p) => acc + p.current, 0);
  return (sum / rawData.value.length).toFixed(1);
});

const avgPredicted = computed(() => {
  if (rawData.value.length === 0) return 0;
  const sum = rawData.value.reduce((acc, p) => acc + p.predicted, 0);
  return (sum / rawData.value.length).toFixed(1);
});

const isSafe = computed(() => parseFloat(avgPredicted.value) < 80);
</script>

<template>
  <div class="w-full bg-[#0f172a]/40 backdrop-blur-md p-4 md:p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">
    <div class="space-y-4 md:space-y-6">

      <div class="flex flex-col sm:flex-row items-start justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2">
            <Brain class="w-5 h-5 text-[#a78bfa]" />
            <h2 class="text-base md:text-lg font-bold text-white tracking-tight uppercase">ANN Prediction</h2>
          </div>
          <p class="text-xs text-slate-400 max-w-xs leading-relaxed">
            Deep learning temperature forecast with historical window.
          </p>
        </div>

        <div
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-bold tracking-widest transition-all"
            :style="{
            backgroundColor: isSafe ? 'rgba(16, 185, 129, 0.1)' : 'rgba(251, 146, 60, 0.1)',
            borderColor: isSafe ? 'rgba(16, 185, 129, 0.3)' : 'rgba(251, 146, 60, 0.3)',
            color: isSafe ? '#10B981' : '#fb923c'
          }"
        >
          <span class="w-1.5 h-1.5 rounded-full animate-pulse" :style="{ backgroundColor: isSafe ? '#10B981' : '#fb923c' }"></span>
          {{ isSafe ? 'SYSTEM SAFE' : 'WARNING RISK' }}
        </div>
      </div>

      <div class="rounded-2xl p-1 md:p-3 bg-black/30 border border-white/5 min-h-[250px] md:min-h-[300px]">
        <apexchart
            v-if="formattedData.length > 0"
            type="line"
            :height="windowWidth < 640 ? 240 : 300"
            :options="chartOptions"
            :series="chartSeries"
        ></apexchart>
        <div v-else class="h-[250px] flex items-center justify-center text-slate-500 italic text-xs">
          Syncing data...
        </div>
      </div>

      <div class="grid grid-cols-1 xs:grid-cols-2 gap-3 md:gap-4">
        <div class="bg-cyan-500/10 rounded-2xl p-3 md:p-4 border border-cyan-500/20">
          <p class="text-[10px] uppercase font-black text-slate-500 tracking-widest">Avg Current</p>
          <p class="text-lg md:text-2xl font-black text-cyan-400 mt-1">{{ avgCurrent }}<span class="text-xs ml-0.5">°C</span></p>
        </div>
        <div class="bg-emerald-500/10 rounded-2xl p-3 md:p-4 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
          <p class="text-[10px] uppercase font-black text-slate-500 tracking-widest">AI Predicted</p>
          <p class="text-lg md:text-2xl font-black text-emerald-400 mt-1">{{ avgPredicted }}<span class="text-xs ml-0.5">°C</span></p>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
@media (max-width: 400px) {
  .xs\:grid-cols-2 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
}
</style>