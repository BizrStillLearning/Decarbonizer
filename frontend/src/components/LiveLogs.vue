<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue';
import { Terminal } from 'lucide-vue-next';
import { mockDataGenerator } from '../lib/mock-data';

const logs = ref([]);
const isAutoScroll = ref(true);
const logsContainerRef = ref(null);
let interval = null;

const clearLogs = () => {
  logs.value = [];
};

const getLevelClass = (level) => {
  switch (level) {
    case 'ERROR': return 'text-red-400';
    case 'WARN': return 'text-amber-400';
    case 'SYSTEM': return 'text-cyan-400';
    default: return 'text-emerald-400';
  }
};

const handleScroll = () => {
  if (!logsContainerRef.value) return;
  const { scrollTop, scrollHeight, clientHeight } = logsContainerRef.value;
  const isAtBottom = scrollHeight - scrollTop - clientHeight < 15;
  isAutoScroll.value = isAtBottom;
};

const scrollToBottom = async () => {
  if (isAutoScroll.value && logsContainerRef.value) {
    await nextTick();
    logsContainerRef.value.scrollTop = logsContainerRef.value.scrollHeight;
  }
};

watch(logs, () => {
  scrollToBottom();
}, { deep: true });

onMounted(() => {
  logs.value = mockDataGenerator.getLogs();

  interval = setInterval(() => {
    const newLog = mockDataGenerator.generateRandomLog();
    logs.value = [...logs.value.slice(-14), newLog];
  }, 2500 + Math.random() * 1000);
});

onUnmounted(() => {
  if (interval) clearInterval(interval);
});
</script>


<template>
  <div class="w-full bg-[#0f172a]/40 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">    <div class="space-y-4">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-2">
          <Terminal class="w-5 h-5 animate-pulse text-[#10B981]" />
          <h2 class="text-lg font-semibold text-white">Live ESP32 Logs</h2>
        </div>
        <div class="flex items-center gap-3">
          <span
              v-if="isAutoScroll"
              class="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] border animate-pulse bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
          >
            <span class="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Auto-scroll
          </span>

          <button
              @click="clearLogs"
              class="px-3 py-1 text-xs font-medium text-slate-400 hover:text-white transition-colors rounded border border-slate-700 hover:border-slate-600 hover:bg-slate-800"
          >
            Clear
          </button>
        </div>
      </div>

      <div
          ref="logsContainerRef"
          @scroll="handleScroll"
          class="max-h-72 overflow-y-auto space-y-0.5 font-mono text-xs md:text-sm bg-black/20 p-2 rounded border border-white/5"
      >
        <div v-if="logs.length === 0" class="flex items-center justify-center h-32 text-slate-600">
          <p>Waiting for logs...</p>
        </div>

        <template v-else>
          <div
              v-for="(log, index) in logs"
              :key="log.id"
              :class="[
              'whitespace-nowrap overflow-hidden text-ellipsis transition-opacity duration-300',
              getLevelClass(log.level)
            ]"
          >
            <span class="opacity-60 mr-2">[{{ log.timestamp }}]</span>
            <span class="font-bold mr-2">{{ log.level }}:</span>
            <span>{{ log.message }}</span>
          </div>
        </template>
      </div>

      <div class="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
        <div>
          <p class="text-[10px] text-slate-500 uppercase tracking-wider">Total Logs</p>
          <p class="text-sm font-semibold text-white mt-1">{{ logs.length }} entries</p>
        </div>
        <div>
          <p class="text-[10px] text-slate-500 uppercase tracking-wider">Update Rate</p>
          <p class="text-sm font-semibold text-white mt-1">~2.5s interval</p>
        </div>
      </div>

      <div class="bg-slate-900/30 rounded p-3 border border-slate-800 text-[11px] text-slate-400">
        <p>💡 <span class="font-medium text-slate-300">Live data stream:</span> Mock ESP32 sensor logs with real-time temperature, humidity, VOC, and ANN model predictions.</p>
      </div>
    </div>
  </div>
</template>
