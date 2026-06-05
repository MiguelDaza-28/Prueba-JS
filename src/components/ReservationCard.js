export default function ReservationCard(reservation, userRole) {
  const { id, userId, workspace, date, startHour, endHour, reason, status } = reservation;

  const statusColors = {
    pending:  "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
    cancelled:"bg-slate-100 text-slate-500",
  };

  const statusLabels = {
    pending:  "Pendiente",
    approved: "Aprobada",
    rejected: "Rechazada",
    cancelled:"Cancelada",
  };

  const colorClass = statusColors[status] || "bg-slate-100 text-slate-500";
  const statusLabel = statusLabels[status] || status;

  // Botones según rol
  const adminActions = userRole === "admin" ? `
    <div class="flex gap-2 mt-4 flex-wrap">
      ${status === "pending" ? `
        <button
          data-approve="${id}"
          class="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
        >
          Aprobar
        </button>
        <button
          data-reject="${id}"
          class="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Rechazar
        </button>
      ` : ""}
      <button
        data-edit="${id}"
        class="text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
      >
        Editar
      </button>
      <button
        data-delete="${id}"
        class="text-xs bg-slate-400 hover:bg-slate-500 text-white px-3 py-1 rounded"
      >
        Eliminar
      </button>
    </div>
  ` : "";

  // el suario solo puede editar/cancelar
  const userActions = userRole === "user" ? `
    <div class="flex gap-2 mt-4">
      ${status === "pending" ? `
        <button
          data-edit="${id}"
          class="text-xs bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
        >
          Editar
        </button>
        <button
          data-cancel="${id}"
          class="text-xs bg-red-400 hover:bg-red-500 text-white px-3 py-1 rounded"
        >
          Cancelar
        </button>
      ` : ""}
    </div>
  ` : "";

  return `
    <article
      class="bg-white border border-slate-200 rounded-lg p-4 shadow-sm"
      data-id="${id}"
    >
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-lg text-slate-800">
          ${workspace}
        </h3>
        <span class="text-xs font-semibold px-2 py-1 rounded-full ${colorClass}">
          ${statusLabel}
        </span>
      </div>

      <div class="text-sm text-slate-600 space-y-1">
        <p><span class="font-medium">Fecha:</span> ${date}</p>
        <p><span class="font-medium">Horario:</span> ${startHour} - ${endHour}</p>
        <p><span class="font-medium">Motivo:</span> ${reason}</p>
      </div>

      ${adminActions}
      ${userActions}
    </article>
  `;
}
