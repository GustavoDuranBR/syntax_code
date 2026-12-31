// Carrossel do topo: passa as lendas sozinho. Cada imagem só é baixada quando chega a vez dela.
(() => {
    const TEMPO = 7000;
    const LENDAS = [
        ['Iara', null, 62, 'Iara cantando à beira do rio, numa noite de lua cheia'],
        ['Saci', 'saci', 50, 'Saci correndo num redemoinho de poeira ao pôr do sol'],
        ['Caipora', 'caipora', 62, 'Caipora montada num caititu, entre os bichos da caatinga'],
        ['Pastor das Mil Velas', 'pastor', 58, 'Rapaz a cavalo num campo cheio de velas acesas'],
        ['Mula sem Cabeça', 'mula', 55, 'Mula sem Cabeça em chamas numa rua de cidade antiga'],
        ['Dona das Marés', 'mares', 45, 'Dona das Marés erguendo as ondas numa tempestade'],
        ['Matinta', 'matinta', 58, 'Matinta no telhado de uma casa à beira do rio, à noite'],
        ['Capivara', 'capivara', 65, 'Capivara tranquila na água, com passarinhos nas costas'],
    ];
    const palco = document.querySelector('.hero-fotos');
    const barra = document.querySelector('.hero-passos');
    if (!palco || !barra) return;
    const fotos = [palco.querySelector('img')];
    const nome = barra.querySelector('.hero-quem');
    const pausa = barra.querySelector('.hero-pausa');
    let vez = 0, relogio = 0, pedido = 0;
    let parado = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const foto = i => {
        if (!fotos[i]) {
            const [, arquivo, x, alt] = LENDAS[i];
            const img = new Image();
            img.className = 'hero-arte'; img.alt = alt; img.style.setProperty('--x', `${x}%`); img.setAttribute('aria-hidden', 'true');
            img.src = `arcana/img/topo-${arquivo}.webp`;
            palco.append(img); fotos[i] = img;
        }
        return fotos[i];
    };
    const agendar = () => { clearTimeout(relogio); if (!parado) relogio = setTimeout(() => document.hidden ? agendar() : mostrar((vez + 1) % LENDAS.length), TEMPO); };
    const mostrar = async i => {
        const meu = ++pedido;
        try { await foto(i).decode(); } catch { // sem internet: tenta outra vez depois
            if (i) { fotos[i]?.remove(); fotos[i] = undefined; }
            if (meu === pedido) agendar();
            return;
        }
        if (meu !== pedido) return; // tocaram em outra enquanto esta carregava
        vez = i;
        fotos.forEach((img, n) => { if (!img) return; img.classList.toggle('na-vez', n === i); if (n === i) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true'); });
        pontos.forEach((ponto, n) => ponto.setAttribute('aria-pressed', String(n === i)));
        nome.textContent = LENDAS[i][0];
        agendar();
    };
    const pontos = LENDAS.map(([quem], i) => {
        const ponto = document.createElement('button');
        ponto.type = 'button'; ponto.className = 'hero-ponto'; ponto.setAttribute('aria-label', `Ver ${quem}`); ponto.setAttribute('aria-pressed', String(!i));
        ponto.addEventListener('click', () => mostrar(i));
        return ponto;
    });
    barra.querySelector('.hero-pontos').append(...pontos);
    const rotulo = () => { pausa.textContent = parado ? 'Passar' : 'Pausar'; pausa.setAttribute('aria-label', parado ? 'Passar as imagens sozinhas' : 'Pausar as imagens'); };
    pausa.addEventListener('click', () => { parado = !parado; rotulo(); agendar(); });
    rotulo(); barra.hidden = false;
    if (document.readyState === 'complete') agendar(); else addEventListener('load', agendar);
})();
