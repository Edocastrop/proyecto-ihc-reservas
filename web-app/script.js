(function () {
  "use strict";

  if (!Element.prototype.closest) {
    Element.prototype.closest = function (s) {
      var el = this;
      while (el && el.nodeType === 1) {
        if (el.matches(s)) return el;
        el = el.parentElement || el.parentNode;
      }
      return null;
    };
  }

  var SVG = {
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    star: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    camera: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    cameraBig: '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    wifi: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    monitor: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    board: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    calendarBig: '<svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
  };

  var ROOMS = [
    {
      id: "A",
      name: "Sala A - “El Focus”",
      capacity: 4,
      location: "Piso 1, Ala Oeste",
      rating: 4.7,
      resources: { wifi: true, proyector: true, pizarra: false, silencio: true },
      free: [8, 9, 10, 11, 14, 16, 17]
    },
    {
      id: "B",
      name: "Sala B - “Brainstorm”",
      capacity: 8,
      location: "Piso 2, Ala Norte",
      rating: 4.8,
      resources: { wifi: true, proyector: false, pizarra: true, silencio: false },
      free: [8, 9, 11, 14, 16, 17]
    },
    {
      id: "C",
      name: "Sala C - “The Hub”",
      capacity: 6,
      location: "Piso 3, Ala Central",
      rating: 4.5,
      resources: { wifi: true, proyector: true, pizarra: true, silencio: false },
      free: [8, 10, 11, 15, 16, 17]
    }
  ];

  var RESOURCES_ICONS = {
    wifi: { svg: SVG.wifi, label: "Wifi" },
    proyector: { svg: SVG.monitor, label: "Proyector" },
    pizarra: { svg: SVG.board, label: "Pizarra" },
    silencio: { svg: SVG.moon, label: "Silencio" }
  };

  var SUGGESTIONS = [
    { label: "Hoy a las 16:00 hrs (Sala A)", hour: 16, date: "hoy" },
    { label: "Mañana a las 09:00 hrs (Sala B)", hour: 9, date: "manana" }
  ];

  var state = {
    reservations: [
      { roomId: "C", date: "hoy", start: 14, end: 15, code: "#C-2087" }
    ],
    stack: [],
    currentRoom: null,
    selectedHour: null,
    lastSearch: { start: 10, date: "hoy" }
  };

  function $(id) { return document.getElementById(id); }

  var SCREEN_CONFIG = {
    home: { back: false, nav: "home", title: "CO·HUB — Reserva de Espacios Coworking" },
    results: { back: true, nav: "search", title: "Salas Disponibles — CO·HUB" },
    "no-results": { back: true, nav: "search", title: "Búsqueda — CO·HUB" },
    detail: { back: true, nav: "search", title: "Detalle de Sala — CO·HUB" },
    confirm: { back: false, nav: "", title: "Reserva Confirmada — CO·HUB" },
    reservations: { back: false, nav: "res", title: "Mis Reservas — CO·HUB" }
  };

  function fmt(h) { return (h < 10 ? "0" : "") + h + ":00"; }
  function roomById(id) {
    for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].id === id) return ROOMS[i];
    return null;
  }
  function dateLabel(d) { return d === "manana" ? "MAÑANA" : "HOY"; }
  function dateLong(d) { return d === "manana" ? "Mañana 10 Dic" : "Hoy 9 Dic"; }

  function showScreen(id, push) {
    if (push === undefined) push = true;
    var screens = document.querySelectorAll(".screen");
    for (var i = 0; i < screens.length; i++) screens[i].classList.add("hidden");
    var target = $("screen-" + id);
    if (!target) return;
    target.classList.remove("hidden");
    if (push) state.stack.push(id);
    var cfg = SCREEN_CONFIG[id];
    $("backBtn").classList.toggle("hidden", !cfg.back);
    var links = document.querySelectorAll(".nav-link");
    for (var j = 0; j < links.length; j++) {
      links[j].classList.toggle("active", links[j].getAttribute("data-nav") === cfg.nav);
    }
    document.title = cfg.title;
    window.scrollTo(0, 0);
  }

  function goBack() {
    state.stack.pop();
    var prev = state.stack[state.stack.length - 1] || "home";
    showScreen(prev, false);
  }

  function initTimeSelects() {
    var start = $("startSelect");
    var end = $("endSelect");
    for (var h = 8; h <= 19; h++) start.add(new Option(fmt(h), h));
    for (var k = 9; k <= 20; k++) end.add(new Option(fmt(k), k));
    start.value = "10";
    end.value = "11";
    start.addEventListener("change", function () {
      if (+end.value <= +start.value) end.value = String(+start.value + 1);
    });
  }

  function resChips(room, keys) {
    var out = "";
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (room.resources[k]) {
        out += '<span class="chip">' + RESOURCES_ICONS[k].svg + " " + RESOURCES_ICONS[k].label + "</span>";
      }
    }
    return out;
  }

  function photoBanner(large) {
    return '<div class="' + (large ? "detail-photo" : "room-photo") + '">' +
      (large ? SVG.cameraBig : SVG.camera) +
      '<span class="ph-label">[FOTO SALA]</span></div>';
  }

  function ratingStars(rating) {
    var out = "";
    for (var i = 0; i < 5; i++) out += SVG.star;
    return '<span class="stars">' + out + '</span><span class="rating-num">(' + rating + "/5)</span>";
  }

  function doSearch() {
    var start = +$("startSelect").value;
    var date = $("dateSelect").value;
    var filters = {
      proyector: $("fProyector").checked,
      pizarra: $("fPizarra").checked,
      silencio: $("fSilencio").checked
    };
    state.lastSearch = { start: start, date: date };
    if (date === "manana" && start === 8) {
      renderNoResults();
      showScreen("no-results");
      return;
    }
    var list = [];
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      if (r.free.indexOf(start) === -1) continue;
      if (filters.proyector && !r.resources.proyector) continue;
      if (filters.pizarra && !r.resources.pizarra) continue;
      if (filters.silencio && !r.resources.silencio) continue;
      list.push(r);
    }
    if (list.length) {
      renderResults(list, start, date);
      showScreen("results");
    } else {
      renderNoResults();
      showScreen("no-results");
    }
  }

  function renderResults(list, start, date) {
    $("resultsCount").textContent = list.length + (list.length === 1 ? " sala encontrada" : " salas encontradas") +
      " · " + dateLong(date).toLowerCase() + ", " + fmt(start);
    var html = "";
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      html += '<div class="card room-card">' +
        photoBanner(false) +
        '<div class="room-body">' +
          '<div class="room-name">' + r.name + "</div>" +
          '<div class="room-line">' + SVG.users + " Capacidad: " + r.capacity + " personas</div>" +
          '<div class="room-line">' + SVG.pin + " " + r.location + "</div>" +
          '<div class="res-chips">' + resChips(r, ["proyector", "pizarra", "wifi", "silencio"]) + "</div>" +
          '<button class="btn-primary" data-room="' + r.id + '">RESERVAR ESTA SALA</button>' +
        "</div>" +
      "</div>";
    }
    $("resultsList").innerHTML = html;
  }

  function renderNoResults() {
    var html = "";
    for (var i = 0; i < SUGGESTIONS.length; i++) {
      html += '<li><button data-sug="' + i + '"><span class="arrow">›</span> ' + SUGGESTIONS[i].label + "</button></li>";
    }
    $("suggestionList").innerHTML = html;
  }

  function goDetail(roomId) {
    var r = roomById(roomId);
    if (!r) return;
    state.currentRoom = r;
    state.selectedHour = null;
    var keys = ["wifi", "proyector", "pizarra", "silencio"];
    var resItems = "";
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var has = r.resources[k];
      resItems += '<div class="res-item ' + (has ? "yes" : "no") + '">' +
        '<span class="res-badge ' + (has ? "yes" : "no") + '">' + (has ? SVG.check : SVG.x) + "</span>" +
        "<span>" + RESOURCES_ICONS[k].label + "</span></div>";
    }
    var chips = "";
    for (var j = 0; j < r.free.length; j++) {
      chips += '<button class="time-chip" data-hour="' + r.free[j] + '">' + fmt(r.free[j]) + "</button>";
    }
    $("detailContent").innerHTML =
      '<div class="detail-layout">' +
        '<div class="detail-main">' +
          photoBanner(true) +
          '<h2 class="detail-name">' + r.name + "</h2>" +
          '<div class="rating">' + ratingStars(r.rating) + "</div>" +
          '<div class="detail-meta">' +
            '<div class="room-line">' + SVG.pin + " Ubicación: " + r.location + "</div>" +
            '<div class="room-line">' + SVG.users + " Capacidad máxima: " + r.capacity + " personas</div>" +
          "</div>" +
          '<div class="resources-title">Recursos disponibles</div>' +
          '<div class="resources-grid">' + resItems + "</div>" +
        "</div>" +
        '<aside class="card detail-side">' +
          "<h3>Reserva tu horario</h3>" +
          '<p class="side-sub">Horarios libres para el ' + dateLong($("dateSelect").value).toLowerCase() + ". Duración de cada bloque: 1 hora.</p>" +
          '<div class="hours-grid">' + chips + "</div>" +
          '<p class="chip-hint">Selecciona un horario (opcional).</p>' +
          '<button class="btn-primary" id="reserveNowBtn" data-action="reserve">RESERVAR AHORA</button>' +
        "</aside>" +
      "</div>";

    if (r.free.indexOf(state.lastSearch.start) !== -1) {
      var def = $("detailContent").querySelector('[data-hour="' + state.lastSearch.start + '"]');
      if (def) {
        def.classList.add("selected");
        state.selectedHour = state.lastSearch.start;
      }
    }
    showScreen("detail");
  }

  function reserveRoom() {
    var r = state.currentRoom;
    if (!r) return;
    var start = state.selectedHour != null ? state.selectedHour : state.lastSearch.start;
    var end = start + 1;
    var date = $("dateSelect").value;
    var code = "#" + r.id + "-" + (1000 + Math.floor(Math.random() * 9000));
    state.reservations.push({ roomId: r.id, date: date, start: start, end: end, code: code });
    $("cfDate").textContent = dateLong(date);
    $("cfTime").textContent = fmt(start) + " - " + fmt(end) + " hrs";
    $("cfRoom").textContent = r.name;
    $("cfCode").textContent = code;
    showScreen("confirm");
  }

  function renderReservations() {
    var wrap = $("reservationsList");
    if (!state.reservations.length) {
      wrap.innerHTML =
        '<div class="card empty-state"><div class="big-icon">' + SVG.calendarBig + "</div>" +
        "<p>No tienes reservas activas</p></div>";
      return;
    }
    var html = "";
    for (var i = 0; i < state.reservations.length; i++) {
      var res = state.reservations[i];
      var r = roomById(res.roomId);
      var keys = ["proyector", "pizarra", "wifi"];
      var count = 0;
      var resText = "";
      for (var j = 0; j < keys.length && count < 2; j++) {
        var k = keys[j];
        if (r.resources[k]) {
          if (count) resText += ' <span class="sep">|</span> ';
          resText += RESOURCES_ICONS[k].svg + " " + RESOURCES_ICONS[k].label;
          count++;
        }
      }
      html += '<div class="card res-card ' + (res.date === "hoy" ? "today" : "") + '">' +
        '<div class="res-line">' + SVG.calendar + " <strong>" + dateLabel(res.date) + " - " + fmt(res.start) + " a " + fmt(res.end) + "</strong></div>" +
        '<div class="res-line">' + SVG.pin + " " + r.name + "</div>" +
        '<div class="res-line">' + SVG.users + " " + r.capacity + " personas &nbsp;" + resText + "</div>" +
        '<div class="res-actions">' +
          '<button class="btn-sm" data-view="' + i + '">VER DETALLES</button>' +
          '<button class="btn-sm cancel" data-cancel="' + i + '">CANCELAR</button>' +
        "</div>" +
      "</div>";
    }
    wrap.innerHTML = html;
  }

  function handleAction(el) {
    if (el.classList.contains("time-chip")) {
      var all = $("detailContent").querySelectorAll(".time-chip");
      for (var i = 0; i < all.length; i++) all[i].classList.remove("selected");
      el.classList.add("selected");
      state.selectedHour = +el.getAttribute("data-hour");
      return;
    }
    if (el.hasAttribute("data-room")) { goDetail(el.getAttribute("data-room")); return; }
    if (el.hasAttribute("data-sug")) {
      var s = SUGGESTIONS[+el.getAttribute("data-sug")];
      $("dateSelect").value = s.date;
      $("startSelect").value = String(s.hour);
      $("endSelect").value = String(s.hour + 1);
      doSearch();
      return;
    }
    if (el.hasAttribute("data-view")) {
      var res = state.reservations[+el.getAttribute("data-view")];
      if (res) goDetail(res.roomId);
      return;
    }
    if (el.hasAttribute("data-cancel")) {
      var idx = +el.getAttribute("data-cancel");
      var res2 = state.reservations[idx];
      if (!res2) return;
      var r = roomById(res2.roomId);
      if (confirm("¿Seguro que deseas cancelar tu reserva de " + r.name + " (" + dateLabel(res2.date) + " " + fmt(res2.start) + "-" + fmt(res2.end) + ")?")) {
        state.reservations.splice(idx, 1);
        renderReservations();
        alert("Reserva cancelada exitosamente.");
      }
      return;
    }
    var action = el.getAttribute("data-action") || (el.classList.contains("nav-link") ? "nav" : null);
    if (!action) return;
    if (action === "search") { doSearch(); return; }
    if (action === "reserve") { reserveRoom(); return; }
    if (action === "back") { goBack(); return; }
    if (action === "other-dates") { showScreen("home"); return; }
    if (action === "agenda") {
      state.stack = [];
      renderReservations();
      showScreen("reservations");
      return;
    }
    if (action === "go-home") { state.stack = []; showScreen("home"); return; }
    if (action === "nav") {
      var target = el.getAttribute("data-screen");
      state.stack = [];
      if (target === "reservations") renderReservations();
      showScreen(target);
    }
  }

  function showFatal(msg) {
    var banner = document.createElement("div");
    banner.style.cssText = "background:#b91c1c;color:#fff;padding:12px 20px;font:600 14px Inter,Arial,sans-serif;text-align:center;";
    banner.textContent = "⚠ " + msg;
    document.body.insertBefore(banner, document.body.firstChild);
  }

  function boot() {
    try {
      initTimeSelects();
      renderReservations();
      showScreen("home");
      document.addEventListener("click", function (e) {
        var el = e.target.closest("[data-action],[data-room],[data-sug],[data-view],[data-cancel],.time-chip,.nav-link");
        if (el) handleAction(el);
      });
    } catch (err) {
      showFatal("Error al iniciar el prototipo: " + err.message);
      if (window.console && console.error) console.error(err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
