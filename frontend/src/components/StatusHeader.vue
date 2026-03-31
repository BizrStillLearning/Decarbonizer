<script setup>
import { computed } from 'vue';
import { Signal, Battery, Brain } from 'lucide-vue-next';

const props = defineProps({
  sensorData: {
    type: Object,
    required: true
  }
});

const isOnline = true;
const aiActive = true;

const batteryPercent = computed(() => {
  return props.sensorData ? Math.round(props.sensorData.batteryLevel) : 0;
});

const batteryColor = computed(() => {
  const p = batteryPercent.value;
  if (p > 50) return '#10B981';
  if (p > 20) return '#f59e0b';
  return '#ef4444';
});

const formattedTime = computed(() => {
  if (!props.sensorData?.timestamp) return '--:--:--';
  return new Date(props.sensorData.timestamp).toLocaleTimeString();
});
</script>

<template>
  <div class="w-full bg-[#0f172a]/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">

      <div class="flex items-center justify-between md:justify-start gap-4">
        <div class="flex-shrink-0">
          <Signal class="w-6 h-6 text-[#06B6D4]" />
        </div>
        <div>
          <p class="text-xs uppercase font-medium text-muted-foreground tracking-wider">System</p>
          <div class="flex items-center gap-2 mt-1">
            <div
                :class="[
                'inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition-all',
                isOnline ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-gray-500/10 text-gray-400'
              ]"
            >
              <span
                  :class="['inline-block w-2 h-2 rounded-full', isOnline ? 'bg-[#10B981] animate-pulse shadow-[0_0_8px_#10B981]' : 'bg-gray-500']"
              ></span>
              {{ isOnline ? 'ONLINE' : 'OFFLINE' }}
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between md:justify-start gap-4">
        <div class="flex-shrink-0">
          <Battery class="w-6 h-6 text-amber-500" />
        </div>
        <div>
          <p class="text-xs uppercase font-medium text-muted-foreground tracking-wider">Battery</p>
          <div class="mt-1 flex items-center gap-2">
            <div class="w-16 h-2 rounded-full overflow-hidden bg-[#374151]">
              <div
                  class="h-full transition-all duration-500"
                  :style="{
                  width: `${batteryPercent}%`,
                  backgroundColor: batteryColor
                }"
              />
            </div>
            <span class="text-sm font-semibold text-foreground">{{ batteryPercent }}%</span>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between md:justify-start gap-4">
        <div class="flex-shrink-0">
          <Brain class="w-6 h-6 text-[#a78bfa]" />
        </div>
        <div>
          <p class="text-xs uppercase font-medium text-muted-foreground tracking-wider">AI Model</p>
          <div class="flex items-center gap-2 mt-1">
            <div
                class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition-all"
                :style="{
                backgroundColor: aiActive ? 'rgba(167, 139, 250, 0.1)' : 'rgba(107, 114, 128, 0.1)',
                color: aiActive ? '#a78bfa' : '#9ca3af',
                border: aiActive ? '1px solid rgba(167, 139, 250, 0.2)' : 'none'
              }"
            >
              <span
                  :class="['inline-block w-2 h-2 rounded-full', aiActive ? 'bg-[#a78bfa] shadow-[0_0_8px_#a78bfa]' : 'bg-gray-500']"
              ></span>
              {{ aiActive ? 'ACTIVE v2.1' : 'INACTIVE' }}
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between md:justify-start gap-4">
        <div class="flex-shrink-0">
          <div class="w-6 h-6 rounded border border-cyan-500/50 flex items-center justify-center">
            <span class="text-[10px] text-cyan-400">⏱</span>
          </div>
        </div>
        <div>
          <p class="text-xs uppercase font-medium text-muted-foreground tracking-wider">Last Update</p>
          <p class="text-sm font-mono text-foreground mt-1">{{ formattedTime }}</p>
        </div>
      </div>

    </div>
  </div>
</template>

