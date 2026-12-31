// Vitrine da próxima coleção: mostra as cartas já reveladas até hoje.
// As imagens e a lista saem do próprio jogo (arcana/scripts/artes-site.mjs).
(async () => {
    const PASTA = 'arcana/gigantes/';
    const POR_VEZ = 15;
    const agora = new Date();
    let hoje = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
    // só no computador de quem edita o site: ?dia=2027-01-08 mostra a página como naquele dia
    if (location.hostname === 'localhost') hoje = new URLSearchParams(location.search).get('dia') || hoje;
    const curta = iso => iso.split('-').reverse().slice(0, 2).join('/');
    const pegar = id => document.getElementById(id);
    // o Carnaval sai da página sozinho quando o evento acaba
    if (hoje > '2027-02-14') document.querySelectorAll('[data-carnaval]').forEach(item => item.remove());
    let lista;
    try { lista = await (await fetch(`${PASTA}cartas.json?v=20261229`)).json(); } catch { return; } // sem a lista, fica o texto da página

    const total = lista.dias.reduce((soma, dia) => soma + dia.cartas.length, 0);
    const passados = lista.dias.filter(dia => dia.dia <= hoje);
    const reveladas = [...passados].reverse().flatMap(dia => dia.cartas.map(carta => ({ ...carta, dia: dia.dia })));
    const deHoje = lista.dias.find(dia => dia.dia === hoje);
    const estreou = hoje >= lista.estreia;
    if (!reveladas.length) {
        // ainda não começou: conta os dias em vez de deixar a seção vazia
        const faltam = Math.round((Date.parse(lista.dias[0].dia) - Date.parse(hoje)) / 864e5);
        pegar('embreve-conta').textContent = faltam === 1 ? 'As primeiras cartas chegam amanhã' : `Faltam ${faltam} dias para as primeiras cartas`;
        return;
    }
    pegar('embreve-versos').remove();

    const imagem = carta => `${PASTA}${String(carta.n).padStart(3, '0')}.webp`;
    const descricao = carta => `${carta.nome}. ${carta.tipo}. ${carta.texto.replace(/\n/g, ' ')}${carta.forca === undefined ? '' : ` Força ${carta.forca}, vida ${carta.vida}.`}`;
    const grande = pegar('carta-grande');
    const ampliar = carta => {
        const foto = grande.querySelector('img');
        foto.src = imagem(carta); foto.alt = descricao(carta);
        grande.showModal();
    };
    grande.addEventListener('click', evento => { if (evento.target === grande) grande.close(); });

    const estrela = (deHoje || passados[passados.length - 1]).cartas[0];
    const destaque = pegar('destaque');
    destaque.hidden = false;
    destaque.href = imagem(estrela);
    destaque.querySelector('img').src = imagem(estrela);
    destaque.querySelector('img').alt = descricao(estrela);
    destaque.addEventListener('click', evento => { evento.preventDefault(); ampliar(estrela); });

    const proximo = lista.dias.find(dia => dia.dia > hoje);
    pegar('embreve-texto').textContent = estreou ? 'A coleção já estreou. Conheça todas as cartas.'
        : deHoje ? `Hoje saíram ${deHoje.cartas.length} cartas novas, com destaque para ${estrela.nome}.${proximo ? ` Amanhã tem mais ${proximo.cartas.length}.` : ' Agora a lista está completa.'}`
        : 'A lista está completa.';
    pegar('embreve-conta').textContent = estreou ? `${total} cartas` : `${reveladas.length} de ${total} cartas reveladas`;
    pegar('embreve-uso').textContent = estreou ? 'Todas já podem ser usadas nos decks.' : `Por enquanto é só para conhecer: elas entram nos boosters e nos decks em ${curta(lista.estreia)}.`;
    document.querySelector('.embreve-barra i').style.width = `${reveladas.length / total * 100}%`;

    let cor = ''; let quantas = POR_VEZ;
    const mostrar = () => {
        const escolhidas = reveladas.filter(carta => !cor || carta.cor === cor);
        pegar('embreve-cartas').replaceChildren(...escolhidas.slice(0, quantas).map(carta => {
            const item = document.createElement('li'); const botao = document.createElement('button'); const foto = document.createElement('img');
            botao.type = 'button'; foto.loading = 'lazy'; foto.width = 360; foto.height = 504; foto.src = imagem(carta); foto.alt = descricao(carta);
            botao.append(foto); botao.addEventListener('click', () => ampliar(carta)); item.append(botao);
            if (carta.dia === hoje) { const selo = document.createElement('span'); selo.textContent = 'Nova hoje'; item.append(selo); }
            return item;
        }));
        pegar('embreve-mais').hidden = quantas >= escolhidas.length;
    };
    document.querySelectorAll('[data-cor-carta]').forEach((botao, _, todos) => botao.addEventListener('click', () => {
        cor = botao.dataset.corCarta; quantas = POR_VEZ;
        todos.forEach(outro => outro.setAttribute('aria-pressed', String(outro === botao)));
        mostrar();
    }));
    pegar('embreve-mais').addEventListener('click', () => { quantas += POR_VEZ * 2; mostrar(); });
    pegar('embreve-galeria').hidden = false;
    mostrar();
})();
