<script setup>
import RadialGauge from './RadialGauge.vue';

const props = defineProps({
  sensorData: {
    type: Object,
    required: true,
    default: () => ({
      temperature: 0,
      smokeVOC: 0,
      humidity: 0
    })
  }
});
</script>

<template>
  <div class="w-full bg-[#0f172a]/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">
    <div class="flex items-center gap-3 mb-10">
      <div class="w-1.5 h-6 bg-cyan-500 rounded-full shadow-[0_0_12px_#06b6d4]"></div>
      <h2 class="text-lg font-bold text-white tracking-widest uppercase italic">
        Environmental Sensors
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-2 lg:gap-8 items-center justify-items-center w-full">

      <div class="w-full flex justify-center scale-90 md:scale-75 lg:scale-100">
        <RadialGauge
            label="Temperature"
            :value="sensorData.temperature"
            unit="°C"
            :min="60"
            :max="95"
            :target="{ min: 70, max: 90 }"
            arc-color="#06B6D4"
        />
      </div>

      <div class="w-full flex justify-center scale-90 md:scale-75 lg:scale-100">
        <RadialGauge
            label="Smoke VOC"
            :value="sensorData.smokeVOC"
            unit="PPM"
            :min="0"
            :max="100"
            :target="{ min: 0, max: 60 }"
            arc-color="#10B981"
        />
      </div>

      <div class="w-full flex justify-center scale-90 md:scale-75 lg:scale-100">
        <RadialGauge
            label="Humidity"
            :value="sensorData.humidity"
            unit="%"
            :min="0"
            :max="100"
            :target="{ min: 40, max: 80 }"
            arc-color="#3b82f6"
        />
      </div>

    </div>
  </div>
</template>