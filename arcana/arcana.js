// Arcana Brasilis — página de apresentação: troca de cor e menu do celular.
const CORES = {
    branco: ['Caminho das Velas', 'União: muitas criaturas pequenas e vida.', 'O Pastor das Mil Velas', 'pastor'],
    azul: ['Caminho das Águas', 'Paciência: comprar cartas e anular na hora certa.', 'Iara, Voz do Rio Fundo', 'iara'],
    preto: ['Caminho do Assobio', 'Preço: tudo se consegue, se você pagar.', 'Matinta, Senhora do Assobio', 'matinta'],
    vermelho: ['Caminho do Redemoinho', 'Pressa: atacar primeiro e perguntar depois.', 'Saci, Dono do Redemoinho', 'saci'],
    verde: ['Caminho das Matas', 'Força: crescer mais do que todo mundo.', 'Curupira, Guardião das Matas', 'curupira'],
};
const secao = document.getElementById('cores');
const carta = document.getElementById('carta-guardiao');
const botoes = secao.querySelectorAll('[data-ver]');
botoes.forEach(botao => botao.addEventListener('click', () => {
    const [caminho, ideia, guardiao, imagem] = CORES[botao.dataset.ver];
    secao.dataset.cor = botao.dataset.ver;
    botoes.forEach(outro => outro.setAttribute('aria-pressed', String(outro === botao)));
    document.getElementById('cor-caminho').textContent = caminho;
    document.getElementById('cor-ideia').textContent = ideia;
    document.getElementById('cor-guardiao').textContent = `Guardião: ${guardiao}`;
    carta.src = `arcana/img/carta-${imagem}.webp`;
    carta.alt = `Carta ${guardiao}`;
}));

const botaoMenu = document.querySelector('.menu-botao');
const menu = document.getElementById('menu-principal');
const abrirMenu = aberto => {
    menu.classList.toggle('aberto', aberto);
    botaoMenu.setAttribute('aria-expanded', String(aberto));
};
botaoMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => abrirMenu(false)));
