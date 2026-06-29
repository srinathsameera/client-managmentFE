import DefaultLayout from '@/layouts/DefaultLayout.vue'

const clientRoutes = [
  {
    path: "/client",
    component: DefaultLayout,
    children: [
      {
        path: "index",
        name: "Index",
        component: () => import("@/views/index.vue"),
      },
    ],
  },
];

export default clientRoutes;
