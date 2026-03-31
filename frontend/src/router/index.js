import { createMemoryHistory, createRouter } from 'vue-router'
import Dashboard from "../views/Dashboard.vue";

const routes = [
    {
        path: '/',
        name: 'Dashboard',
        component: Dashboard
    },
]

const router = createRouter({
    history: createMemoryHistory(),
    routes,
})

export default router