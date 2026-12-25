document.addEventListener('DOMContentLoaded', function() {

    const mapa = L.map('map').setView([-22.9068, -43.1729], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapa);

    L.circleMarker([-22.9035, -43.2096], {
        radius: 9,
        color: '#073b78',
        fillColor: '#1765a8',
        fillOpacity: 0.9,
        weight: 2
    })
    .addTo(mapa)
    .bindPopup(`
        <strong>Iluminação Pública</strong>
        <p>Exemplo fictício: poste apagado.</p>
    `);
    
    L.circleMarker([-22.9711, -43.1822], {
        radius: 9,
        color: '#287a50',
        fillColor: '#a8ddbb',
        fillOpacity: 0.9,
        weight: 2
    })
    .addTo(mapa)
    .bindPopup(`
        <strong>Infraestrutura Urbana</strong>
        <p>Exemplo fictício: Calçada danificada.</p>
    `);

    const legenda = L.control({ position: 'topright' });

    legenda.onAdd = function () {
        const div = L.DomUtil.create('div', 'legenda');

        div.innerHTML = `
            <strong>Legenda</strong>

            <div>
                <span class="bolinha azul"></span> Iluminação Pública
            </div>

            <div>
                <span class="bolinha verde"></span> Infraestrutura Urbana
            </div>

            <div>
                <span class="bolinha vermelha"></span> Atenção prioritária
            </div>
        `;

        return div;
};

legenda.addTo(mapa); 

// Capturar o formulário
const formulario = document.getElementById('formulario-ocorrencia');

// Capturar o envio
formulario.addEventListener('submit', function(event) {

    event.preventDefault();

    // Pegar os valores preenchidos
    const tipo = document.getElementById('tipo').value;
    console.log('valor:', JSON.stringify(tipo));
    const descricao = document.getElementById('descricao').value;

    let cor;

    const tipoNormalizado = tipo
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

if (tipoNormalizado === 'iluminacao publica') {
    cor = '#1765a8';
} else if (tipoNormalizado === 'infraestrutura urbana') {
    cor = '#a8ddbb';
} else if (tipoNormalizado === 'atencao prioritaria') {
    cor = '#b83b35';
}

console.log('Tipo recebido:', tipo);
console.log('Cor selecionada:', cor);

    if (!localSelecionado) {
        alert('Por favor, selecione um local no mapa antes de registrar a ocorrência.');
        return;
    }

    const marcador = L.circleMarker(localSelecionado, {
        radius: 9,
        color: cor,
        fillColor: cor,
        fillOpacity: 0.9,
    }).addTo(mapa);

    marcador.bindPopup(`
        <strong>${tipo}</strong>
        <p>${descricao}</p>
    `);

    if (marcadorSelecionado) {
        mapa.removeLayer(marcadorSelecionado);
        marcadorSelecionado = null;
    }

    localSelecionado = null;

    formulario.reset();

    alert('Ocorrência registrada com sucesso!');

    console.log('Tipo:', tipo);
    console.log('Descrição:', descricao);
});

let localSelecionado = null;
let marcadorSelecionado = null;

mapa.on('click', function(event) {

    localSelecionado = event.latlng;

    console.log('Local selecionado:', localSelecionado);

    if (marcadorSelecionado) {
        mapa.removeLayer(marcadorSelecionado);
    }

    marcadorSelecionado = L.circleMarker(localSelecionado, {
        radius: 9,
        color: '#073b78',
        fillColor: '#1765a8',
        fillOpacity: 0.9
    }).addTo(mapa);

});



});