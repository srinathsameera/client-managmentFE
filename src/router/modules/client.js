const clientRoutes = [
  {
    path: "/client",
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
