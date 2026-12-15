const btnContatos = document.getElementById('btnContatos');
const listaContatos = document.getElementById('contatos');

btnContatos.addEventListener('click', () => {
    const abrir = listaContatos.hidden;
    listaContatos.hidden = !abrir;
    btnContatos.setAttribute('aria-expanded', String(abrir));
});

const HOBBIES = {
    motocross: { src: 'imagem/Motocross.jpg', alt: 'Gabriel praticando motocross', largura: 1600, altura: 1063 },
    manutencao: { src: 'imagem/Manutencao.jpg', alt: 'Gabriel fazendo montagem de computador', largura: 828, altura: 1472 },
    esporte: { src: 'imagem/Esporte.jpg', alt: 'Gabriel praticando esporte', largura: 1200, altura: 1600 }
};

const imagemDiv = document.getElementById('imagemHobbie');
const botoesHobbie = document.querySelectorAll('.btn-hobbie');

botoesHobbie.forEach((botao) => {
    botao.addEventListener('click', () => {
        const hobbie = HOBBIES[botao.dataset.hobbie];
        if (!hobbie) return;

        botoesHobbie.forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));

        const img = document.createElement('img');
        img.src = hobbie.src;
        img.alt = hobbie.alt;
        img.loading = 'lazy';
        imagemDiv.replaceChildren(img);
    });
});
