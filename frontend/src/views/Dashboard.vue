<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import StatusHeader from '../components/StatusHeader.vue'
import EnvironmentalGauges from '../components/EnvironmentalGauges.vue'
import DeepLearningCard from '../components/DeepLearningCard.vue'
import FiltrationStatus from '../components/FiltrationStatus.vue'
import EnergyMonitoring from '../components/EnergyMonitoring.vue'
import LiveLogs from '../components/LiveLogs.vue'
import { mockDataGenerator } from '../lib/mock-data'

const sensorData = ref(null)
let interval = null

onMounted(() => {
  sensorData.value = mockDataGenerator.getSensorData()
  interval = setInterval(() => {
    sensorData.value = mockDataGenerator.getSensorData()
  }, 1000)
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})
</script>

<template>
  <div class="min-h-screen bg-[#020617] text-slate-200">
    <div v-if="!sensorData" class="flex items-center justify-center h-screen">
      <div class="text-center">
        <div class="inline-block">
          <div class="animate-spin rounded-full h-10 w-10 border-2 border-emerald-500/30 border-t-emerald-500"></div>
        </div>
        <p class="mt-4 text-slate-400 font-medium tracking-wide">Initializing Decarbonized System...</p>
      </div>
    </div>

    <div v-else class="max-w-[1600px] mx-auto px-4 py-6 md:px-8 space-y-6">

      <div class="mb-8 animate-slide-in">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-2 h-8 bg-gradient-to-b from-cyan-500 to-blue-600 rounded-full"></div>
          <h1 class="text-2xl md:text-4xl font-black text-white tracking-tight uppercase">
            Decarbonized-Smoker <span class="text-cyan-500">Monitor</span>
          </h1>
        </div>
        <p class="text-slate-400 text-sm md:text-base ml-5">Real-time IoT environmental monitoring with AI-powered predictions</p>
      </div>

      <div class="animate-slide-in stagger-1">
        <StatusHeader :sensor-data="sensorData" />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">

        <div class="md:col-span-12 animate-slide-in stagger-2">
          <EnvironmentalGauges :sensor-data="sensorData" />
        </div>

        <div class="md:col-span-12 lg:col-span-8 animate-slide-in stagger-3">
          <DeepLearningCard />
        </div>

        <div class="md:col-span-12 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">

          <div class="animate-slide-in stagger-4">
            <FiltrationStatus />
          </div>

          <div class="animate-slide-in stagger-5">
            <EnergyMonitoring :sensor-data="sensorData" />
          </div>

        </div>

        <div class="md:col-span-12 animate-slide-in stagger-6">
          <LiveLogs />
        </div>
      </div>
    </div>
  </div>
</template>

