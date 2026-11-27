let todasAsSeries = [];

async function loadData() {
    const response = await fetch("https://api.tvmaze.com/shows");
    todasAsSeries = await response.json();
    mostrarSeries(todasAsSeries);
}

function mostrarSeries(lista) {
    const container = document.getElementById("lista-series");
    container.innerHTML = "";


lista.forEach(serie => {
container.innerHTML +=
`
<div class="card">
<img src="${serie.image?.medium || ''}" alt="${serie.name}">
<h3>${serie.name}</h3>
<p><strong>Lançamento:</strong> ${serie.premiered || 'Não informado'}</p>
<p><strong>Gêneros:</strong> ${serie.genres.join(", ") || 'Não informado'}</p>
<div>${serie.summary || 'Sem descrição.'}</div>
</div>
`
});
}




function filtrarSeries() {
    const textoDigitado = document.getElementById("busca").value.toLowerCase();
    const filtradas = todasAsSeries.filter(serie =>
    serie.name.toLowerCase().includes(textoDigitado)
    );
    mostrarSeries(filtradas);
}




loadData();


