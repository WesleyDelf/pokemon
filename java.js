const gerarTimeBtn = document.getElementById('gerarTime');
const timeContainer = document.getElementById('timePokemon');

// Função que busca dados de um Pokémon pelo ID
async function buscarPokemon(id) {
  const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const dados = await resposta.json();

  return {
    nome: dados.name,
    imagem: dados.sprites.front_default,
    tipo: dados.types.map(t => t.type.name).join(', '),
    stats: dados.stats.map(s => ({
      nome: s.stat.name,
      valor: s.base_stat
    }))
  };
}

// Função que gera o time
async function gerarTime() {
  timeContainer.innerHTML = '';
  const idsAleatorios = Array.from({ length: 6 }, () => Math.floor(Math.random() * 898) + 1);

  for (const id of idsAleatorios) {
    try {
      const pokemon = await buscarPokemon(id);

      const card = document.createElement('div');
      card.className = 'pokemon-card';

      const statsHTML = pokemon.stats.map(stat =>
        `<li><strong>${stat.nome.toUpperCase()}:</strong> ${stat.valor}</li>`
      ).join('');

      card.innerHTML = `
        <h3>${pokemon.nome.toUpperCase()}</h3>
        <img src="${pokemon.imagem}" alt="${pokemon.nome}">
        <p><strong>Tipo:</strong> ${pokemon.tipo}</p>
        <ul style="list-style:none; padding:0; margin-top:10px; text-align:left;">
          ${statsHTML}
        </ul>
      `;

      timeContainer.appendChild(card);
    } catch (erro) {
      console.error(`Erro ao buscar Pokémon ID ${id}:`, erro);
    }
  }
}

gerarTimeBtn.addEventListener('click', gerarTime);
