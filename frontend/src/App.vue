<script setup>
import { onMounted } from 'vue'
import { inject } from '@vercel/analytics'

onMounted(() => {
  inject()
})
</script>

<template>
  <div class="dark min-h-screen bg-[#0B1120] text-white">
    <main class="font-sans antialiased">
      <router-view />
    </main>
  </div>
</template>


