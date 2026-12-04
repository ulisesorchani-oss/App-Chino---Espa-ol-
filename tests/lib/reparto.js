// Reparto de suites en partes por DURACIÓN (la usan tests/run-all.js --shard y tools/seleccionar-suites.js).
// Voraz de «la más larga primero»: las suites se ordenan de mayor a menor duración (desempate: nombre) y cada una va a la parte con menos carga
// (desempate: la de índice menor). Es DETERMINISTA: las n partes que corren en máquinas distintas calculan el mismo reparto sin hablarse,
// siempre que lean el mismo tests/duraciones.json y la misma lista de suites.
// Las duraciones (segundos) salen de tests/duraciones.json: medianas de las corridas de CI. Una suite sin duración usa DURACION_POR_DEFECTO.
'use strict';
const fs = require('fs');
const path = require('path');

const DURACION_POR_DEFECTO = 60;
const ARCHIVO_DURACIONES = path.join(__dirname, '..', 'duraciones.json');

function leerDuraciones(archivo) {
    try { return JSON.parse(fs.readFileSync(archivo || ARCHIVO_DURACIONES, 'utf8')); } catch (e) { return {}; }
}

function duracionDe(nombre, duraciones) {
    const d = duraciones && duraciones[nombre];
    return typeof d === 'number' && d >= 0 ? d : DURACION_POR_DEFECTO;
}

// nombres: lista de suites; n: cantidad de partes → [{ suites: [nombres en orden alfabético], segundos }] (n partes, alguna puede quedar vacía si hay menos suites que partes)
function repartir(nombres, n, duraciones) {
    const partes = Array.from({ length: n }, () => ({ suites: [], segundos: 0 }));
    const orden = nombres.slice().sort((a, b) => duracionDe(b, duraciones) - duracionDe(a, duraciones) || (a < b ? -1 : a > b ? 1 : 0));
    for (const s of orden) {
        let k = 0;
        for (let i = 1; i < n; i++) if (partes[i].segundos < partes[k].segundos) k = i;
        partes[k].suites.push(s);
        partes[k].segundos += duracionDe(s, duraciones);
    }
    partes.forEach(p => p.suites.sort());
    return partes;
}

module.exports = { repartir, leerDuraciones, duracionDe, DURACION_POR_DEFECTO, ARCHIVO_DURACIONES };
