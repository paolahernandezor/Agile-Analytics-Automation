const fs = require('fs');

// Datos simulados de 5 Sprints
const metricasScrum = [
    { sprint: 1, planeado: 10, completado: 8, bugs: 2, horas_extra: 5 },
    { sprint: 2, planeado: 12, completado: 12, bugs: 1, horas_extra: 2 },
    { sprint: 3, planeado: 15, completado: 10, bugs: 4, horas_extra: 10 },
    { sprint: 4, planeado: 15, completado: 14, bugs: 1, horas_extra: 0 },
    { sprint: 5, planeado: 18, completado: 18, bugs: 0, horas_extra: 0 }
];

// Guardar como JSON para que Power BI lo consuma
fs.writeFileSync('data_sprints.json', JSON.stringify(metricasScrum, null, 2));
console.log("Archivo 'data_sprints.json' generado con éxito.");