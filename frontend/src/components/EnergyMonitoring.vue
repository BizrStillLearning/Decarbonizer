<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Zap } from 'lucide-vue-next';
import { mockDataGenerator } from '../lib/mock-data';

const props = defineProps({
  sensorData: {
    type: Object,
    required: true
  }
});

const energyHistory = ref([]);
let interval = null;

const efficiency = computed(() => {
  if (energyHistory.value.length === 0) return '0';
  const totalInput = energyHistory.value.reduce((sum, e) => sum + e.input, 0);
  const totalCons = energyHistory.value.reduce((sum, e) => sum + e.consumption, 0);
  return totalCons > 0 ? ((totalInput / totalCons) * 100).toFixed(1) : '0';
});

const avgInput = computed(() => {
  if (energyHistory.value.length === 0) return 0;
  const sum = energyHistory.value.reduce((acc, e) => acc + e.input, 0);
  return (sum / energyHistory.value.length).toFixed(0);
});

const avgConsumption = computed(() => {
  if (energyHistory.value.length === 0) return 0;
  const sum = energyHistory.value.reduce((acc, e) => acc + e.consumption, 0);
  return (sum / energyHistory.value.length).toFixed(0);
});

onMounted(() => {
  energyHistory.value = [{
    timestamp: Date.now(),
    input: props.sensorData.solarInput,
    consumption: props.sensorData.consumption
  }];

  interval = setInterval(() => {
    const latestSensor = mockDataGenerator.getSensorData();
    const newData = [
      ...energyHistory.value.slice(-29),
      {
        timestamp: Date.now(),
        input: latestSensor.solarInput,
        consumption: latestSensor.consumption,
      }
    ];
    energyHistory.value = newData;
  }, 1000);
});

onUnmounted(() => { if (interval) clearInterval(interval); });
</script>

<template>
  <div class="w-full bg-[#0f172a]/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-orange-500/10 rounded-lg shadow-[0_0_15px_rgba(251,146,60,0.2)]">
            <Zap class="w-5 h-5 text-[#fb923c]" />
          </div>
          <h2 class="text-lg font-bold text-white tracking-tight">Energy Monitoring</h2>
        </div>
        <div class="text-right">
          <p class="text-[10px] font-black text-slate-500 uppercase">Efficiency</p>
          <p class="text-2xl font-black text-[#10B981]">{{ efficiency }}%</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="rounded-2xl p-4 border border-orange-500/10 bg-orange-500/5 hover:bg-orange-500/10 transition-colors">
          <p class="text-[10px] font-bold tracking-widest text-[#fb923c] uppercase">Solar Input</p>
          <p class="text-2xl font-black mt-1 text-[#fb923c]">{{ avgInput }}<span class="text-xs ml-0.5">W</span></p>
          <p class="text-[10px] text-slate-500 mt-1 font-mono">LIVE: {{ sensorData.solarInput.toFixed(0) }}W</p>
        </div>
        <div class="rounded-2xl p-4 border border-red-500/10 bg-red-500/5 hover:bg-red-500/10 transition-colors">
          <p class="text-[10px] font-bold tracking-widest text-[#ef4444] uppercase">Consumption</p>
          <p class="text-2xl font-black mt-1 text-[#ef4444]">{{ avgConsumption }}<span class="text-xs ml-0.5">W</span></p>
          <p class="text-[10px] text-slate-500 mt-1 font-mono">LIVE: {{ sensorData.consumption.toFixed(0) }}W</p>
        </div>
      </div>

      <div class="rounded-xl p-3 h-24 bg-black/40 border border-white/5 flex items-end gap-1">
        <div v-for="n in 30" :key="n"
             class="flex-1 bg-cyan-500/20 rounded-t-sm transition-all duration-500"
             :style="{ height: Math.random() * 100 + '%' }"></div>
      </div>

      <div class="bg-emerald-500/5 rounded-xl p-3 border border-emerald-500/10 flex items-center justify-between">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-tighter">System Status</span>
        <span :class="['text-xs font-bold px-2 py-0.5 rounded-full', parseFloat(efficiency) > 100 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400']">
          {{ parseFloat(efficiency) > 100 ? '⚡ SURPLUS' : '⚡ STABLE' }}
        </span>
      </div>
    </div>
  </div>
</template>