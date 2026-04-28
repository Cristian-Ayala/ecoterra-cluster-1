import { createRouter, createWebHistory } from "vue-router";
import EcoterraPol from "@/components/EcoterraPol.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: EcoterraPol,
    },
  ],
});

export default router;
