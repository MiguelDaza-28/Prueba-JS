import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import { isAuthenticated } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");

  let path = window.location.pathname;

  // Si ya está autenticado y quiere ir al login, redirigir a la pag correspondiente
  if (path === "/" && isAuthenticated()) {
    history.replaceState({}, "", "/home");
    path = "/home";
  }

  // Si intenta acceder a una ruta privada sin estar autenticado, redirigir al login
  if (path !== "/" && !isAuthenticated()) {
    history.replaceState({}, "", "/");
    path = "/";
  }

  const view = routes[path] || loginView;

  app.innerHTML = view();
};

window.addEventListener("popstate", router);
