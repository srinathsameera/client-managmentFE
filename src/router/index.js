import { createRouter, createWebHistory } from "vue-router";
import Client from "./modules/client";

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/client/index' },
    ...Client
  ],
});
