/* =========================================================
   FECHAS DISPONIBLES — esto es lo único que hay que editar.
   Cada fecha va entre llaves:
     { fecha: "AAAA-MM-DD", hora: "6 PM", lugar: "Santiago" }
   "hora" es opcional (si no la sabes, bórrala).
   "lugar": "Santiago" o el nombre del otro lugar.
   Para la sesión con caballos usa lugar: "Caballos"
   (esas fechas solo aparecen en la página de caballos).
   Para mostrar una fecha tachada (ya reservada) agrega: ocupada: true
   Las fechas que ya pasaron se ocultan solas.
   ========================================================= */
window.FECHAS_DISPONIBLES = [
  { fecha: "2026-12-10", hora: "6 PM", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-16", hora: "6 PM", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-18", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-19", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-20", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-21", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-22", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-27", hora: "6 PM", lugar: "Santiago" },
  { fecha: "2026-12-29", lugar: "Santiago", ocupada: true },
  { fecha: "2026-12-31", lugar: "Santiago", ocupada: true },
  { fecha: "2027-01-05", lugar: "Santiago" },
  { fecha: "2027-01-07", lugar: "Santiago" },
  { fecha: "2027-01-09", lugar: "Santiago", ocupada: true },
  { fecha: "2027-01-12", lugar: "Santiago" },
  { fecha: "2027-01-14", lugar: "Santiago" },
  { fecha: "2027-01-27", hora: "6:30 PM", lugar: "Las Brisas de Santo Domingo" },
  { fecha: "2027-01-29", hora: "6:30 PM", lugar: "Las Brisas de Santo Domingo" },
  { fecha: "2027-01-31", hora: "6:30 PM", lugar: "Las Brisas de Santo Domingo" },
  { fecha: "2027-02-04", hora: "6:30 PM", lugar: "Las Brisas de Santo Domingo", ocupada: true },
  { fecha: "2027-01-08", hora: "6:30 PM", lugar: "Caballos" },
  { fecha: "2027-03-05", hora: "6 PM", lugar: "Caballos" }
];
