import { Grafo } from './grafo.js';

document.addEventListener('DOMContentLoaded', () => {
  const producao = new Grafo();

  // === Etapas ===
  producao.adicionarEtapa('Matéria-Prima');
  producao.adicionarEtapa('Montagem');
  producao.adicionarEtapa('Pintura');
  producao.adicionarEtapa('Controle de Qualidade');
  producao.adicionarEtapa('Expedição');

  // === Fluxos ===
  producao.adicionarFluxo('Matéria-Prima', 'Montagem');
  producao.adicionarFluxo('Montagem', 'Pintura');
  producao.adicionarFluxo('Pintura', 'Controle de Qualidade');
  producao.adicionarFluxo('Controle de Qualidade', 'Expedição');

  // === Renderizar ===
  const container = document.getElementById('rede');

  if (!container) {
    console.error('Elemento #rede não encontrado no HTML!');
    return;
  }

  for (let etapa in producao.adj) {
    const grau = producao.grau(etapa);
    const proximas =
      producao.adj[etapa].length > 0
        ? producao.adj[etapa].join(', ')
        : 'Fim do processo';

    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <div class="card-header">
        <img src="https://api.dicebear.com/7.x/icons/svg?seed=${encodeURIComponent(
          etapa
        )}" alt="${etapa}">
        <strong>${etapa}</strong>
      </div>
      <div class="card-body">
        <p><b>Próximas etapas:</b> ${grau}</p>
        <p class="friends">${proximas}</p>
      </div>
    `;

    container.appendChild(card);
  }
});
