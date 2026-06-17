import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import AppLayout from "@/components/AppLayout";
import Chat from "@/pages/Chat";
import Landing from "@/pages/Landing";
import NotFound from "@/pages/NotFound";

const validateDocIds = (
  search: Record<string, unknown>,
): { docIds?: string[] } => ({
  docIds: Array.isArray(search.docIds)
    ? (search.docIds.filter((x) => typeof x === "string") as string[])
    : undefined,
});

const rootRoute = createRootRoute({
  component: AppLayout,
  notFoundComponent: NotFound,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/welcome" });
  },
});

const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/welcome",
  component: Landing,
  validateSearch: validateDocIds,
});

const conversationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat/$chatId",
  component: Chat,
  validateSearch: validateDocIds,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  landingRoute,
  conversationRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default router;
