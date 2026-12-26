console.log('JavaScript carregado!');

const form = document.getElementById('formLanche');
const nome = document.getElementById('nome');
const preco = document.getElementById('preco');
const descricao = document.getElementById('descricao')

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    console.log('Evento submit executado!');
    const nomeLanche = nome.value;
    const precoLanche = Number(preco.value);
    const descricaoLanche = descricao.value;
    const lanche = {
        nome: nomeLanche,
        preco: precoLanche,
        descricao: descricaoLanche
    };

     const resposta = await fetch('http://localhost:3000/lanches', {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(lanche)
    });

    const resultado = await resposta.json();

    console.log(resultado);

    
})