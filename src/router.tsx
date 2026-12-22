import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // Página única: se a pessoa já rolou antes da hidratação, não a devolve ao topo.
    scrollRestoration: () => typeof window === "undefined" || window.scrollY === 0,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
