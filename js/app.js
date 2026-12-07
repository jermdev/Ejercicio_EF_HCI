(() => {
  "use strict";

  const STORAGE_KEY_ITEMS = "reservas_proto_items_v1";
  const STORAGE_KEY_BOOKINGS = "reservas_proto_bookings_v1";

  // Estado global de la aplicación
  const state = {
    items: [],
    bookings: [],
    filters: {
      category: "cubiculo",
      pabellon: "todos",
      piso: "todos",
      tipoEquipo: "todos"
    },
    activeItemId: null,
    selectedHour: null,
    lastTriggerElement: null
  };

  // Referencias DOM
  const dom = {
    filterCategory: document.getElementById("filter-category"),
    filterPabellon: document.getElementById("filter-pabellon"),
    filterPiso: document.getElementById("filter-piso"),
    filterTipoEquipo: document.getElementById("filter-tipo-equipo"),
    wrapperPabellon: document.getElementById("wrapper-pabellon"),
    wrapperPiso: document.getElementById("wrapper-piso"),
    wrapperTipoEquipo: document.getElementById("wrapper-tipo-equipo"),
    resultsStatus: document.getElementById("results-status"),
    catalogList: document.getElementById("catalog-list"),
    bookingsList: document.getElementById("bookings-list"),
    bookingsCount: document.getElementById("bookings-count"),
    resetDemoBtn: document.getElementById("reset-demo-btn"),

    // Modal (Frame 2)
    modal: document.getElementById("reservation-modal"),
    modalBadge: document.getElementById("modal-badge"),
    modalTitle: document.getElementById("modal-title"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalCancelBtn: document.getElementById("modal-cancel-btn"),
    reservationForm: document.getElementById("reservation-form"),
    infoNombre: document.getElementById("info-nombre"),
    infoSede: document.getElementById("info-sede"),
    infoExtraLabel: document.getElementById("info-extra-label"),
    infoExtraValue: document.getElementById("info-extra-value"),

    // Línea de tiempo desplegable
    timelineSection: document.getElementById("timeline-section"),
    timelineToggle: document.getElementById("timeline-toggle"),
    timelinePanel: document.getElementById("timeline-panel"),
    timelineGrid: document.getElementById("timeline-grid"),
    selectedSlotPill: document.getElementById("selected-slot-pill"),
    errorTimeline: document.getElementById("error-timeline"),

    // Campos del alumno
    inputNombre: document.getElementById("student-nombre"),
    inputApellido: document.getElementById("student-apellido"),
    inputCodigo: document.getElementById("student-codigo"),
    errorNombre: document.getElementById("error-nombre"),
    errorApellido: document.getElementById("error-apellido"),
    errorCodigo: document.getElementById("error-codigo"),

    toast: document.getElementById("toast-notification")
  };

  /* ========================================================================
     Inicialización y Persistencia Local
     ======================================================================== */
  function loadState() {
    try {
      const savedItems = localStorage.getItem(STORAGE_KEY_ITEMS);
      const savedBookings = localStorage.getItem(STORAGE_KEY_BOOKINGS);

      state.items = savedItems
        ? JSON.parse(savedItems)
        : structuredClone(window.INITIAL_CATALOG_DATA);

      state.bookings = savedBookings ? JSON.parse(savedBookings) : [];
    } catch {
      state.items = structuredClone(window.INITIAL_CATALOG_DATA);
      state.bookings = [];
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(state.items));
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(state.bookings));
    } catch {
      // Ignorar si el navegador bloquea storage en modo privado estricto
    }
  }

  function isItemAvailable(item) {
    if (item.categoria === "cubiculo") {
      return Array.isArray(item.horarios) && item.horarios.some((slot) => slot.disponible);
    }
    return Boolean(item.disponible);
  }

  /* ========================================================================
     Filtros Dinámicos (Cubículo vs Equipo)
     ======================================================================== */
  function populateDynamicFilterOptions() {
    const cubiculos = state.items.filter((i) => i.categoria === "cubiculo");
    const pabellones = [...new Set(cubiculos.map((c) => c.pabellon))].sort();
    const pisos = [...new Set(cubiculos.map((c) => c.piso))].sort();

    dom.filterPabellon.innerHTML =
      `<option value="todos">Todos los pabellones</option>` +
      pabellones.map((p) => `<option value="${p}">${p}</option>`).join("");

    dom.filterPiso.innerHTML =
      `<option value="todos">Todos los pisos</option>` +
      pisos.map((p) => `<option value="${p}">${p}</option>`).join("");
  }

  function syncFilterControlsState() {
    const isCubiculo = state.filters.category === "cubiculo";

    // Habilitar Pabellón y Piso para Cubículo; deshabilitar Tipo de equipo
    dom.filterPabellon.disabled = !isCubiculo;
    dom.filterPiso.disabled = !isCubiculo;
    dom.wrapperPabellon.classList.toggle("is-disabled", !isCubiculo);
    dom.wrapperPiso.classList.toggle("is-disabled", !isCubiculo);

    // Habilitar Tipo de equipo para Equipo; deshabilitar Pabellón y Piso
    dom.filterTipoEquipo.disabled = isCubiculo;
    dom.wrapperTipoEquipo.classList.toggle("is-disabled", isCubiculo);
  }

  function getFilteredItems() {
    return state.items.filter((item) => {
      if (item.categoria !== state.filters.category) return false;

      if (state.filters.category === "cubiculo") {
        if (state.filters.pabellon !== "todos" && item.pabellon !== state.filters.pabellon) {
          return false;
        }
        if (state.filters.piso !== "todos" && item.piso !== state.filters.piso) {
          return false;
        }
      } else {
        if (state.filters.tipoEquipo !== "todos" && item.tipoEquipo !== state.filters.tipoEquipo) {
          return false;
        }
      }

      return true;
    });
  }

  /* ========================================================================
     Renderizado del Catálogo (Frame 1)
     ======================================================================== */
  function renderCatalog() {
    const filtered = getFilteredItems();
    const categoryLabel = state.filters.category === "cubiculo" ? "cubículos" : "equipos";

    dom.resultsStatus.textContent = `Mostrando ${filtered.length} ${categoryLabel}`;
    dom.catalogList.innerHTML = "";

    if (filtered.length === 0) {
      dom.catalogList.innerHTML = `
        <li class="empty-catalog">
          No se encontraron ${categoryLabel} con los filtros seleccionados.
        </li>
      `;
      return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((item) => {
      const available = isItemAvailable(item);
      const li = document.createElement("li");

      const button = document.createElement("button");
      button.type = "button";
      button.className = "catalog-item-btn";
      button.dataset.itemId = item.id;

      // Accesibilidad: los ítems en rojo (no disponibles) se marcan con aria-disabled
      if (!available) {
        button.setAttribute("aria-disabled", "true");
      }

      const metaText =
        item.categoria === "cubiculo"
          ? `${item.sede} · ${item.pabellon} · ${item.piso}`
          : `${item.sede} · Tipo: ${item.tipoEquipo}`;

      const statusText = available ? "Disponible" : "Ocupado";
      const statusClass = available ? "is-available" : "is-unavailable";

      button.innerHTML = `
        <span class="item-info">
          <span class="item-name">${escapeHtml(item.nombre)}</span>
          <span class="item-meta">${escapeHtml(metaText)}</span>
        </span>
        <span class="status-rectangle ${statusClass}" aria-label="Estado: ${statusText}">
          ${statusText}
        </span>
      `;

      // Solo abrir el modal si el ítem NO está en rojo (está disponible)
      button.addEventListener("click", () => {
        if (!isItemAvailable(item)) return;
        openReservationModal(item, button);
      });

      li.appendChild(button);
      fragment.appendChild(li);
    });

    dom.catalogList.appendChild(fragment);
  }

  function renderBookingsHistory() {
    dom.bookingsCount.textContent = String(state.bookings.length);

    if (state.bookings.length === 0) {
      dom.bookingsList.innerHTML = `<p class="empty-bookings">Aún no has realizado reservas en esta sesión.</p>`;
      return;
    }

    dom.bookingsList.innerHTML = state.bookings
      .slice()
      .reverse()
      .map(
        (b) => `
        <article class="booking-card">
          <strong>${escapeHtml(b.itemNombre)}</strong>
          <p>Sede: ${escapeHtml(b.sede)}</p>
          ${b.horario ? `<p>Horario: <strong>${escapeHtml(b.horario)}</strong></p>` : ""}
          <p>Alumno: ${escapeHtml(b.nombre)} ${escapeHtml(b.apellido)} (${escapeHtml(b.codigo)})</p>
        </article>
      `
      )
      .join("");
  }

  /* ========================================================================
     Modal de Reserva y Línea de Tiempo Desplegable (Frame 2)
     ======================================================================== */
  function openReservationModal(item, triggerEl) {
    state.activeItemId = item.id;
    state.selectedHour = null;
    state.lastTriggerElement = triggerEl || document.activeElement;

    clearFormErrors();
    dom.reservationForm.reset();

    // Datos generales del ítem y sede de origen
    const isCubiculo = item.categoria === "cubiculo";
    dom.modalBadge.textContent = isCubiculo ? "Cubículo de Estudio" : `Equipo · ${item.tipoEquipo}`;
    dom.modalTitle.textContent = item.nombre;
    dom.infoNombre.textContent = item.nombre;
    dom.infoSede.textContent = item.sede;

    if (isCubiculo) {
      dom.infoExtraLabel.textContent = "Ubicación:";
      dom.infoExtraValue.textContent = `${item.pabellon} · ${item.piso} (${item.capacidad})`;
      dom.timelineSection.hidden = false;
      setTimelineExpanded(true);
      updateSelectedSlotPill(null);
      renderTimeline(item);
    } else {
      dom.infoExtraLabel.textContent = "Categoría:";
      dom.infoExtraValue.textContent = item.tipoEquipo;
      dom.timelineSection.hidden = true;
      dom.timelineGrid.innerHTML = "";
    }

    dom.modal.showModal();
    dom.modalCloseBtn.focus();
  }

  function closeReservationModal() {
    if (dom.modal.open) {
      dom.modal.close();
    }
    state.activeItemId = null;
    state.selectedHour = null;

    if (state.lastTriggerElement && typeof state.lastTriggerElement.focus === "function") {
      state.lastTriggerElement.focus();
    }
  }

  function setTimelineExpanded(expanded) {
    dom.timelineToggle.setAttribute("aria-expanded", String(expanded));
    dom.timelinePanel.hidden = !expanded;
  }

  function updateSelectedSlotPill(hora) {
    if (hora) {
      dom.selectedSlotPill.textContent = hora;
      dom.selectedSlotPill.classList.add("has-selection");
    } else {
      dom.selectedSlotPill.textContent = "Seleccione una hora";
      dom.selectedSlotPill.classList.remove("has-selection");
    }
  }

  function renderTimeline(cubiculo) {
    dom.timelineGrid.innerHTML = "";
    const fragment = document.createDocumentFragment();

    cubiculo.horarios.forEach((slot) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = slot.hora;

      if (slot.disponible) {
        btn.className = "time-slot-btn slot-available";
        const isSelected = state.selectedHour === slot.hora;
        btn.setAttribute("aria-pressed", String(isSelected));
        btn.setAttribute("aria-label", `${slot.hora}, disponible`);

        btn.addEventListener("click", () => {
          state.selectedHour = slot.hora;
          dom.errorTimeline.textContent = "";
          updateSelectedSlotPill(slot.hora);
          renderTimeline(cubiculo);
        });
      } else {
        btn.className = "time-slot-btn slot-unavailable";
        btn.disabled = true;
        btn.setAttribute("aria-label", `${slot.hora}, ocupado`);
      }

      fragment.appendChild(btn);
    });

    dom.timelineGrid.appendChild(fragment);
  }

  /* ========================================================================
     Validación y Confirmación de Reserva
     ======================================================================== */
  function clearFormErrors() {
    dom.errorTimeline.textContent = "";
    dom.errorNombre.textContent = "";
    dom.errorApellido.textContent = "";
    dom.errorCodigo.textContent = "";
    [dom.inputNombre, dom.inputApellido, dom.inputCodigo].forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  }

  function handleReservationSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    const item = state.items.find((i) => i.id === state.activeItemId);
    if (!item) return;

    const nombre = dom.inputNombre.value.trim();
    const apellido = dom.inputApellido.value.trim();
    const codigo = dom.inputCodigo.value.trim();

    let isValid = true;
    let firstInvalidEl = null;

    if (item.categoria === "cubiculo" && !state.selectedHour) {
      dom.errorTimeline.textContent = "Por favor, selecciona una franja horaria disponible (en verde).";
      setTimelineExpanded(true);
      isValid = false;
      firstInvalidEl = dom.timelineToggle;
    }

    if (!nombre) {
      dom.errorNombre.textContent = "Ingresa el nombre del alumno.";
      dom.inputNombre.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidEl) firstInvalidEl = dom.inputNombre;
    }

    if (!apellido) {
      dom.errorApellido.textContent = "Ingresa el apellido del alumno.";
      dom.inputApellido.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidEl) firstInvalidEl = dom.inputApellido;
    }

    if (!codigo || codigo.length < 4) {
      dom.errorCodigo.textContent = "Ingresa un código de alumno válido (mínimo 4 caracteres).";
      dom.inputCodigo.setAttribute("aria-invalid", "true");
      isValid = false;
      if (!firstInvalidEl) firstInvalidEl = dom.inputCodigo;
    }

    if (!isValid) {
      if (firstInvalidEl) firstInvalidEl.focus();
      return;
    }

    // Actualizar disponibilidad del recurso
    if (item.categoria === "cubiculo") {
      const slot = item.horarios.find((h) => h.hora === state.selectedHour);
      if (slot) slot.disponible = false;
    } else {
      item.disponible = false;
    }

    // Registrar reserva
    state.bookings.push({
      id: `res-${Date.now()}`,
      itemId: item.id,
      itemNombre: item.nombre,
      sede: item.sede,
      horario: item.categoria === "cubiculo" ? state.selectedHour : null,
      nombre,
      apellido,
      codigo
    });

    saveState();
    renderCatalog();
    renderBookingsHistory();

    const horarioMsg = item.categoria === "cubiculo" ? ` (${state.selectedHour})` : "";
    showToast(`Reserva confirmada: ${item.nombre}${horarioMsg} para ${nombre} ${apellido}.`);
    closeReservationModal();
  }

  /* ========================================================================
     Utilidades y Eventos
     ======================================================================== */
  let toastTimeout = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      dom.toast.hidden = true;
    }, 4500);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function bindEvents() {
    dom.filterCategory.addEventListener("change", (e) => {
      state.filters.category = e.target.value;
      syncFilterControlsState();
      renderCatalog();
    });

    dom.filterPabellon.addEventListener("change", (e) => {
      state.filters.pabellon = e.target.value;
      renderCatalog();
    });

    dom.filterPiso.addEventListener("change", (e) => {
      state.filters.piso = e.target.value;
      renderCatalog();
    });

    dom.filterTipoEquipo.addEventListener("change", (e) => {
      state.filters.tipoEquipo = e.target.value;
      renderCatalog();
    });

    // Acordeón línea de tiempo
    dom.timelineToggle.addEventListener("click", () => {
      const isExpanded = dom.timelineToggle.getAttribute("aria-expanded") === "true";
      setTimelineExpanded(!isExpanded);
    });

    // Cierre y envío del modal
    dom.modalCloseBtn.addEventListener("click", closeReservationModal);
    dom.modalCancelBtn.addEventListener("click", closeReservationModal);
    dom.reservationForm.addEventListener("submit", handleReservationSubmit);

    // Cerrar al hacer clic fuera del cuadro del modal (backdrop)
    dom.modal.addEventListener("click", (e) => {
      if (e.target === dom.modal) {
        closeReservationModal();
      }
    });

    // Restaurar foco cuando se cierra mediante tecla Escape
    dom.modal.addEventListener("close", () => {
      state.activeItemId = null;
      state.selectedHour = null;
    });

    // Reiniciar datos de demostración
    dom.resetDemoBtn.addEventListener("click", () => {
      state.items = structuredClone(window.INITIAL_CATALOG_DATA);
      state.bookings = [];
      saveState();
      populateDynamicFilterOptions();
      renderCatalog();
      renderBookingsHistory();
      showToast("Catálogo restaurado a su estado inicial.");
    });
  }

  // Arranque
  loadState();
  populateDynamicFilterOptions();
  syncFilterControlsState();
  renderCatalog();
  renderBookingsHistory();
  bindEvents();
})();