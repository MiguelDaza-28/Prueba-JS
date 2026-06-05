import ReservationCard from "@components/ReservationCard";
import ReservationModal from "@components/ReservationModal";
import {
  getReservations,
  createReservation,
  updateReservation,
  deleteReservation,
} from "@services/reservation.service";
import { getSession } from "@/utils";

// Renderiza la lista de reservas en la pagina
const renderReservations = async () => {
  const container = document.querySelector("#reservationsContainer");
  const user = getSession();
  const reservations = await getReservations();

  const filtered =
    user.role === "admin"
      ? reservations
      : reservations.filter((r) => r.userId === user.id);

  container.innerHTML = filtered.length
    ? filtered.map((r) => ReservationCard(r, user.role)).join("")
    : `
      <div class="w-full text-center py-8 col-span-2">
        <p class="text-slate-500">No hay reservas disponibles</p>
      </div>
    `;

  attachCardListeners();
};

// Abre el modal (crear o editar)
const openModal = (reservation = null) => {
  const existing = document.querySelector("#reservationModal");
  if (existing) existing.remove();

  document.body.insertAdjacentHTML("beforeend", ReservationModal(reservation));

  const closeModal = () => {
    document.querySelector("#reservationModal")?.remove();
  };

  document.querySelector("#closeModal").addEventListener("click", closeModal);
  document.querySelector("#cancelModal").addEventListener("click", closeModal);

  document.querySelector("#reservationModal").addEventListener("click", (e) => {
    if (e.target.id === "reservationModal") closeModal();
  });

  document.querySelector("#submitModal").addEventListener("click", async () => {
    const workspace = document.querySelector("#modalWorkspace").value;
    const date      = document.querySelector("#modalDate").value;
    const startHour = document.querySelector("#modalStartHour").value;
    const endHour   = document.querySelector("#modalEndHour").value;
    const reason    = document.querySelector("#modalReason").value.trim();
    const submitBtn = document.querySelector("#submitModal");
    const editId    = submitBtn.dataset.id;

    // Validaciones
    if (!date || !startHour || !endHour || !reason) {
      errorEl.textContent = "Por favor completa todos los campos.";
      errorEl.classList.remove("hidden");
      return;
    }

    const user = getSession();

    try {
      submitBtn.disabled = true;
      submitBtn.textContent = "Guardando...";

      if (editId) {
        // Editar — solo se actualiza workspace, date, startHour, endHour, reason
        await updateReservation(editId, { workspace, date, startHour, endHour, reason });
      } else {
        // Crear
        await createReservation({
          userId: user.id,
          workspace,
          date,
          startHour,
          endHour,
          reason,
          status: "pending",
        });
      }

      closeModal();
      await renderReservations();
    } catch (err) {
      errorEl.textContent = "Error al guardar la reserva. Intenta de nuevo.";
      errorEl.classList.remove("hidden");
      submitBtn.disabled = false;
      submitBtn.textContent = editId ? "Guardar cambios" : "Crear reserva";
    }
  });
};

// Escucha los botones dentro de las cards
const attachCardListeners = () => {
  const user = getSession();
  const container = document.querySelector("#reservationsContainer");

  container.addEventListener("click", async (e) => {
    // Aprobar (admin)
    if (e.target.dataset.approve) {
      const id = e.target.dataset.approve;
      await updateReservation(id, { status: "approved" });
      await renderReservations();
    }

    // Rechazar (admin)
    if (e.target.dataset.reject) {
      const id = e.target.dataset.reject;
      await updateReservation(id, { status: "rejected" });
      await renderReservations();
    }

    // Eliminar (admin)
    if (e.target.dataset.delete) {
      const id = e.target.dataset.delete;
      const confirmed = confirm("¿Estás seguro de eliminar esta reserva?");
      if (!confirmed) return;
      await deleteReservation(id);
      await renderReservations();
    }

    // Editar (admin y user con reservas pendientes)
    if (e.target.dataset.edit) {
      const id = e.target.dataset.edit;
      const reservations = await getReservations();
      const reservation = reservations.find((r) => String(r.id) === String(id));

      // Guard: usuario solo puede editar sus propias reservas pendientes
      if (user.role === "user" && (reservation.userId !== user.id || reservation.status !== "pending")) {
        alert("No tienes permiso para editar esta reserva.");
        return;
      }

      openModal(reservation);
    }

    // Cancelar (user — reservas propias pendientes)
    if (e.target.dataset.cancel) {
      const id = e.target.dataset.cancel;
      const confirmed = confirm("¿Deseas cancelar esta reserva?");
      if (!confirmed) return;
      await updateReservation(id, { status: "cancelled" });
      await renderReservations();
    }
  });
};

export const homeController = async () => {
  await renderReservations();

  // Botón Nueva Reserva (user)
  document.querySelector("#btnNewReservation")?.addEventListener("click", () => {
    openModal();
  });

  // Botón Gestionar Reservas (admin) — abre modal de nueva reserva también
  document.querySelector("#btnManageReservations")?.addEventListener("click", () => {
    openModal();
  });
};