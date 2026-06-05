export default function ReservationModal(reservation = null) {
  const isEdit = !!reservation;

  const workspaces = ["Sala A", "Sala B", "Oficina Privada", "Coworking", "Auditorio"];

  const optionsHTML = workspaces
    .map(
      (ws) =>
        `<option value="${ws}" ${isEdit && reservation.workspace === ws ? "selected" : ""}>${ws}</option>`
    )
    .join("");

  return `
    <div
      id="reservationModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4">

        <div class="flex justify-between items-center mb-5">
          <h2 class="text-xl font-bold text-slate-800">
            ${isEdit ? "Editar Reserva" : "Nueva Reserva"}
          </h2>
          <button
            id="closeModal"
            class="text-slate-400 hover:text-slate-600 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <div class="space-y-4">

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">
              Espacio
            </label>
            <select
              id="modalWorkspace"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              ${optionsHTML}
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">
              Fecha
            </label>
            <input
              type="date"
              id="modalDate"
              value="${isEdit ? reservation.date : ""}"
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
          </div>

          <div class="flex gap-3">
            <div class="flex-1">
              <label class="block text-sm font-medium text-slate-700 mb-1">
                Hora inicio
              </label>
              <input
                type="time"
                id="modalStartHour"
                value="${isEdit ? reservation.startHour : ""}"
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
            </div>
            <div class="flex-1">
              <label class="block text-sm font-medium text-slate-700 mb-1">
                Hora fin
              </label>
              <input
                type="time"
                id="modalEndHour"
                value="${isEdit ? reservation.endHour : ""}"
                class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">
              Motivo
            </label>
            <textarea
              id="modalReason"
              rows="3"
              placeholder="Describe el motivo de la reserva..."
              class="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            >${isEdit ? reservation.reason : ""}</textarea>
          </div>

          <div class="flex gap-3 pt-2">
            <button
              id="cancelModal"
              class="flex-1 border border-slate-300 text-slate-600 py-2 rounded-lg text-sm hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              id="submitModal"
              data-id="${isEdit ? reservation.id : ""}"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium"
            >
              ${isEdit ? "Guardar cambios" : "Crear reserva"}
            </button>
          </div>

        </div>
      </div>
    </div>
  `;
}
