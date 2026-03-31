import { createApp } from 'vue'
import './style.css'
import router from "./router";
import App from './App.vue'
import VueApexCharts from "vue3-apexcharts";

createApp(App).use(VueApexCharts).use(router).mount('#app')