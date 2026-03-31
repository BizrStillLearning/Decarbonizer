<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Filter } from 'lucide-vue-next';
import { mockDataGenerator } from '../lib/mock-data';

const filterHealth = ref({ zeolite: 92, activeCarbon: 88 });
const todayDate = new Date().toLocaleDateString();
let interval = null;

const getFilterColor = (health) => {
  if (health > 75) return '#10B981';
  if (health > 50) return '#f59e0b';
  return '#ef4444';
};

onMounted(() => {
  filterHealth.value = mockDataGenerator.getFilterHealth();

  interval = setInterval(() => {
    filterHealth.value = mockDataGenerator.getFilterHealth();
  }, 5000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});
</script>

<template>
  <div class="w-full bg-[#0f172a]/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">    <div class="space-y-6">
      <div class="flex items-center gap-2">
        <Filter class="w-5 h-5 text-[#06B6D4]" />
        <h2 class="text-lg font-semibold text-foreground ">Filter Status</h2>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <label class="text-sm font-medium text-slate-200">Zeolite Filter</label>
          <span
              class="text-sm font-bold"
              :style="{ color: getFilterColor(filterHealth.zeolite) }"
          >
            {{ Math.round(filterHealth.zeolite) }}%
          </span>
        </div>
        <div class="w-full h-2 rounded-full overflow-hidden border border-slate-600 bg-[#374151]">
          <div
              class="h-full transition-all duration-1000 ease-in-out"
              :style="{
              width: `${filterHealth.zeolite}%`,
              backgroundColor: getFilterColor(filterHealth.zeolite)
            }"
          />
        </div>

        <p v-if="filterHealth.zeolite > 80" class="text-xs text-emerald-500">
          ✓ Healthy - No maintenance needed
        </p>
        <p v-else-if="filterHealth.zeolite > 40" class="text-xs text-amber-500">
          ⚠ Monitor - Consider replacement soon
        </p>
        <p v-else class="text-xs text-red-500">
          ✕ Critical - Replace immediately
        </p>
      </div>

      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <label class="text-sm font-medium text-slate-200">Active Carbon</label>
          <span
              class="text-sm font-bold"
              :style="{ color: getFilterColor(filterHealth.activeCarbon) }"
          >
            {{ Math.round(filterHealth.activeCarbon) }}%
          </span>
        </div>
        <div class="w-full h-2 rounded-full overflow-hidden border border-slate-600 bg-[#374151]">
          <div
              class="h-full transition-all duration-1000 ease-in-out"
              :style="{
              width: `${filterHealth.activeCarbon}%`,
              backgroundColor: getFilterColor(filterHealth.activeCarbon)
            }"
          />
        </div>

        <p v-if="filterHealth.activeCarbon > 80" class="text-xs text-emerald-500">
          ✓ Healthy - No maintenance needed
        </p>
        <p v-else-if="filterHealth.activeCarbon > 40" class="text-xs text-amber-500">
          ⚠ Monitor - Consider replacement soon
        </p>
        <p v-else class="text-xs text-red-500">
          ✕ Critical - Replace immediately
        </p>
      </div>

      <div class="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50 text-center">
        <p class="text-xs text-slate-400 uppercase tracking-wider">Last Maintenance</p>
        <p class="text-sm font-mono text-white mt-2">{{ todayDate }}</p>
      </div>
    </div>
  </div>
</template>

