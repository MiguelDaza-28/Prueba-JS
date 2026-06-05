import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";

export default function homeView() {
  const user = getSession();

  setTimeout(() => {
    homeController();
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 bg-slate-100 min-h-screen p-6">

        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-800">
            Bienvenido, ${user?.name}
          </h1>
          <p class="text-sm text-slate-500">
            Rol: <span class="font-medium capitalize">${user?.role}</span>
          </p>
        </div>

        ${
          user?.role === "admin"
            ? `
              <section class="bg-white p-5 rounded-lg shadow mb-6">
                <h2 class="font-bold text-xl mb-2 text-slate-800">
                  Panel Administrador
                </h2>
                <p class="text-slate-600 text-sm">
                  Puedes visualizar, aprobar, rechazar y gestionar todas las reservas.
                </p>
                <button
                  id="btnManageReservations"
                  class="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  + Nueva Reserva
                </button>
              </section>
            `
            : `
              <section class="bg-white p-5 rounded-lg shadow mb-6">
                <h2 class="font-bold text-xl mb-2 text-slate-800">
                  Panel Usuario
                </h2>
                <p class="text-slate-600 text-sm">
                  Puedes visualizar únicamente tus reservas y crear nuevas.
                </p>
                <button
                  id="btnNewReservation"
                  class="mt-3 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  + Nueva Reserva
                </button>
              </section>
            `
        }

        <section class="bg-white p-5 rounded-lg shadow">

          <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-xl text-slate-800">Reservas</h2>
            <span class="text-sm text-slate-500">
              ${
                user?.role === "admin"
                  ? "Mostrando todas las reservas"
                  : "Mostrando únicamente tus reservas"
              }
            </span>
          </div>

          <div
            id="reservationsContainer"
            class="grid gap-4 md:grid-cols-2"
          >
            <div class="w-full text-center py-8 col-span-2">
              <p class="text-emerald-800">Cargando reservas ...</p>
            </div>
          </div>

        </section>

      </main>

    </div>
  `;
}
