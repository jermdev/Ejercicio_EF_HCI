/**
 * Base de datos inicial en memoria para el prototipo de Reservas.
 * Incluye cubículos con franjas horarias de 07:00 a 21:00 y equipos (iPads y Laptops).
 */
window.INITIAL_CATALOG_DATA = [
  // ================= CUBÍCULOS DE ESTUDIO =================
  {
    id: "cub-a101",
    categoria: "cubiculo",
    nombre: "Cubículo de Estudio A-101",
    sede: "Sede Central - Campus Norte",
    pabellon: "Pabellón A",
    piso: "Piso 1",
    capacidad: "4 personas",
    horarios: [
      { hora: "07:00 - 08:00", disponible: true },
      { hora: "08:00 - 09:00", disponible: true },
      { hora: "09:00 - 10:00", disponible: false },
      { hora: "10:00 - 11:00", disponible: false },
      { hora: "11:00 - 12:00", disponible: true },
      { hora: "12:00 - 13:00", disponible: true },
      { hora: "13:00 - 14:00", disponible: false },
      { hora: "14:00 - 15:00", disponible: true },
      { hora: "15:00 - 16:00", disponible: true },
      { hora: "16:00 - 17:00", disponible: false },
      { hora: "17:00 - 18:00", disponible: true },
      { hora: "18:00 - 19:00", disponible: true },
      { hora: "19:00 - 20:00", disponible: true },
      { hora: "20:00 - 21:00", disponible: true }
    ]
  },
  {
    id: "cub-a204",
    categoria: "cubiculo",
    nombre: "Cubículo de Estudio A-204",
    sede: "Sede Central - Campus Norte",
    pabellon: "Pabellón A",
    piso: "Piso 2",
    capacidad: "6 personas",
    horarios: [
      { hora: "07:00 - 08:00", disponible: false },
      { hora: "08:00 - 09:00", disponible: false },
      { hora: "09:00 - 10:00", disponible: false },
      { hora: "10:00 - 11:00", disponible: false },
      { hora: "11:00 - 12:00", disponible: false },
      { hora: "12:00 - 13:00", disponible: false },
      { hora: "13:00 - 14:00", disponible: false },
      { hora: "14:00 - 15:00", disponible: false },
      { hora: "15:00 - 16:00", disponible: false },
      { hora: "16:00 - 17:00", disponible: false },
      { hora: "17:00 - 18:00", disponible: false },
      { hora: "18:00 - 19:00", disponible: false },
      { hora: "19:00 - 20:00", disponible: false },
      { hora: "20:00 - 21:00", disponible: false }
    ]
  },
  {
    id: "cub-b102",
    categoria: "cubiculo",
    nombre: "Cubículo Colaborativo B-102",
    sede: "Sede Miraflores",
    pabellon: "Pabellón B",
    piso: "Piso 1",
    capacidad: "6 personas",
    horarios: [
      { hora: "07:00 - 08:00", disponible: true },
      { hora: "08:00 - 09:00", disponible: false },
      { hora: "09:00 - 10:00", disponible: true },
      { hora: "10:00 - 11:00", disponible: true },
      { hora: "11:00 - 12:00", disponible: false },
      { hora: "12:00 - 13:00", disponible: false },
      { hora: "13:00 - 14:00", disponible: true },
      { hora: "14:00 - 15:00", disponible: true },
      { hora: "15:00 - 16:00", disponible: true },
      { hora: "16:00 - 17:00", disponible: true },
      { hora: "17:00 - 18:00", disponible: false },
      { hora: "18:00 - 19:00", disponible: true },
      { hora: "19:00 - 20:00", disponible: false },
      { hora: "20:00 - 21:00", disponible: true }
    ]
  },
  {
    id: "cub-b301",
    categoria: "cubiculo",
    nombre: "Cubículo Silencioso B-301",
    sede: "Sede Miraflores",
    pabellon: "Pabellón B",
    piso: "Piso 3",
    capacidad: "2 personas",
    horarios: [
      { hora: "07:00 - 08:00", disponible: true },
      { hora: "08:00 - 09:00", disponible: true },
      { hora: "09:00 - 10:00", disponible: true },
      { hora: "10:00 - 11:00", disponible: false },
      { hora: "11:00 - 12:00", disponible: true },
      { hora: "12:00 - 13:00", disponible: true },
      { hora: "13:00 - 14:00", disponible: true },
      { hora: "14:00 - 15:00", disponible: false },
      { hora: "15:00 - 16:00", disponible: false },
      { hora: "16:00 - 17:00", disponible: true },
      { hora: "17:00 - 18:00", disponible: true },
      { hora: "18:00 - 19:00", disponible: true },
      { hora: "19:00 - 20:00", disponible: true },
      { hora: "20:00 - 21:00", disponible: false }
    ]
  },
  {
    id: "cub-c205",
    categoria: "cubiculo",
    nombre: "Cubículo Multimedia C-205",
    sede: "Sede San Isidro",
    pabellon: "Pabellón C",
    piso: "Piso 2",
    capacidad: "8 personas",
    horarios: [
      { hora: "07:00 - 08:00", disponible: false },
      { hora: "08:00 - 09:00", disponible: false },
      { hora: "09:00 - 10:00", disponible: false },
      { hora: "10:00 - 11:00", disponible: false },
      { hora: "11:00 - 12:00", disponible: false },
      { hora: "12:00 - 13:00", disponible: false },
      { hora: "13:00 - 14:00", disponible: false },
      { hora: "14:00 - 15:00", disponible: false },
      { hora: "15:00 - 16:00", disponible: false },
      { hora: "16:00 - 17:00", disponible: false },
      { hora: "17:00 - 18:00", disponible: false },
      { hora: "18:00 - 19:00", disponible: false },
      { hora: "19:00 - 20:00", disponible: false },
      { hora: "20:00 - 21:00", disponible: false }
    ]
  },

  // ================= EQUIPOS (iPads y Laptops) =================
  {
    id: "eq-ipad-01",
    categoria: "equipo",
    tipoEquipo: "iPad",
    nombre: "iPad Pro 12.9\" + Apple Pencil #01",
    sede: "Sede Central - Biblioteca",
    disponible: true
  },
  {
    id: "eq-ipad-02",
    categoria: "equipo",
    tipoEquipo: "iPad",
    nombre: "iPad Air 11\" M2 #02",
    sede: "Sede Miraflores - Soporte TI",
    disponible: false
  },
  {
    id: "eq-ipad-03",
    categoria: "equipo",
    tipoEquipo: "iPad",
    nombre: "iPad Pro 11\" Diseño #03",
    sede: "Sede San Isidro - Laboratorio",
    disponible: true
  },
  {
    id: "eq-lap-01",
    categoria: "equipo",
    tipoEquipo: "Laptop",
    nombre: "Laptop MacBook Pro 14\" #01",
    sede: "Sede Central - Biblioteca",
    disponible: true
  },
  {
    id: "eq-lap-02",
    categoria: "equipo",
    tipoEquipo: "Laptop",
    nombre: "Laptop Dell XPS 15 Ingeniería #02",
    sede: "Sede Central - Pabellón A",
    disponible: false
  },
  {
    id: "eq-lap-03",
    categoria: "equipo",
    tipoEquipo: "Laptop",
    nombre: "Laptop Lenovo ThinkPad X1 #03",
    sede: "Sede Miraflores - Soporte TI",
    disponible: true
  }
];