<script setup>
import { computed } from 'vue';

const props = defineProps({
  label: String,
  value: {
    type: Number,
    default: 0
  },
  unit: String,
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  target: {
    type: Object,
    default: () => ({ min: 0, max: 100 })
  },
  arcColor: {
    type: String,
    default: '#06B6D4'
  }
});

const circumference = 251.3;

const strokeDash = computed(() => {
  const range = props.max - props.min;
  const clampedValue = Math.min(Math.max(props.value, props.min), props.max);
  const percentage = (clampedValue - props.min) / range;

  const maxArc = 188.5;
  return percentage * maxArc;
});

const isInTarget = computed(() => {
  return props.value >= props.target.min && props.value <= props.target.max;
});
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <div class="relative w-40 h-40 flex items-center justify-center">

      <svg class="w-full h-full -rotate-225 transform" viewBox="0 0 100 100">
        <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#1e293b"
            stroke-width="8"
            stroke-dasharray="188.5 251.3"
            stroke-linecap="round"
            class="opacity-20"
        />

        <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            :stroke="arcColor"
            stroke-width="8"
            :stroke-dasharray="`${strokeDash} 251.3`"
            stroke-linecap="round"
            class="transition-all duration-1000 ease-out"
            :style="{ filter: `drop-shadow(0 0 8px ${arcColor}66)` }"
        />

        <g class="opacity-30">
          <line v-for="n in 11" :key="n"
                x1="50" y1="14" x2="50" y2="19"
                stroke="white" stroke-width="1.5"
                :transform="`rotate(${n * 18.8 - 9.4} 50 50)`"
          />
        </g>
      </svg>

      <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span class="text-4xl font-bold tracking-tighter text-white leading-none">
          {{ Math.round(value) }}
        </span>
        <span class="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-widest">
          {{ unit }}
        </span>
      </div>
    </div>

    <div class="mt-4 text-center">
      <p class="text-sm font-bold text-slate-200 tracking-tight mb-1">{{ label }}</p>
      <div class="flex items-center justify-center gap-2">
        <div
            class="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]"
            :class="isInTarget ? 'text-emerald-500 bg-current animate-pulse' : 'text-amber-500 bg-current'"
        ></div>
        <span
            class="text-[10px] font-black uppercase tracking-widest"
            :class="isInTarget ? 'text-emerald-500' : 'text-amber-500'"
        >
          {{ isInTarget ? 'OPTIMAL' : 'ADJUSTING' }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.-rotate-225 {
  transform: rotate(135deg);
}

circle {
  transition: stroke-dasharray 1s ease-in-out, stroke 0.3s ease;
}
</style>