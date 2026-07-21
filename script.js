// Asegúrate de que esta sea tu URL de Apps Script
const API_URL = "https://script.google.com/macros/s/AKfycbwzvKy8d9skuwu7wiGR2kPOP_AB8wF6M8krKIFhcfwcwCanOg3_i727noNon8TOFKY8/exec";

async function cargarParticipantes() {
  const container = document.getElementById('grid-container');
  const loader = document.getElementById('loader');

  try {
    const response = await fetch(API_URL);
    const personas = await response.json();

    if (personas.length === 0) {
      loader.innerHTML = `<p class="text-slate-400">Aún no hay respuestas registradas.</p>`;
      return;
    }

    container.innerHTML = personas.map((p, index) => `
      <div class="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg hover:border-amber-400 transition-all relative overflow-hidden">
        
        <!-- Ranking -->
        <span class="absolute top-3 right-3 text-xs font-bold bg-amber-400/20 text-amber-400 px-2.5 py-1 rounded-full border border-amber-400/30">
          #${index + 1}
        </span>

        <!-- Nombre e Inicial -->
        <div class="flex items-center space-x-3 mb-4">
          <div class="w-11 h-11 rounded-full bg-amber-400/10 text-amber-400 flex items-center justify-center font-bold text-lg border border-amber-400/20">
            ${p.nombre.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 class="font-semibold text-lg text-white">${p.nombre}</h2>
          </div>
        </div>

        <!-- Puntuación y Tiempo -->
        <div class="grid grid-cols-2 gap-2 text-center text-sm pt-3 border-t border-slate-700/60">
          <div class="bg-slate-900/60 p-2 rounded">
            <span class="block text-[10px] text-slate-400 uppercase tracking-wider mb-1">Puntuación</span>
            <span class="font-bold text-amber-400 text-base">${p.puntuacion}</span>
          </div>
          <div class="bg-slate-900/60 p-2 rounded">
            <span class="block text-[10px] text-slate-400 uppercase tracking-wider mb-1">Tiempo</span>
            <span class="font-medium text-slate-200 text-sm">${p.timer}</span>
          </div>
        </div>

      </div>
    `).join('');

    loader.classList.add('hidden');
    container.classList.remove('hidden');

  } catch (error) {
    console.error("Error al obtener los datos:", error);
    loader.innerHTML = `<p class="text-red-400">Ocurrió un error al cargar los datos.</p>`;
  }
}

document.addEventListener('DOMContentLoaded', cargarParticipantes);