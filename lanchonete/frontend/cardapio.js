async function carregarLanches() {
    const lista = document.getElementById('listaLanches');

    const resposta = await fetch('http://localhost:3000/lanches', {
        method: 'GET'
    });

    const resultado = await resposta.json();

    for(let lanche of resultado){
      const cartao = document.createElement("article");
      cartao.className = "lanche-card";

      const botao = document.createElement('button');
      botao.textContent = 'Excluir'
      botao.className = 'btnExcluir'

      const nome = document.createElement("h2");
      nome.className = "lanche-nome";
      nome.textContent = lanche.nome;

      const preco = document.createElement("p");
      preco.className = "lanche-preco";
      preco.textContent = Number(lanche.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      });

      const descricao = document.createElement("p");
      descricao.className = "lanche-descricao";
      descricao.textContent = lanche.descricao;

      cartao.append(nome, preco, descricao, botao);
      lista.appendChild(cartao);
    botao.addEventListener('click', async (event) => {
  try {
    const deletar = await fetch(`http://localhost:3000/lanches/${lanche.id}`, {
      method: 'DELETE',
    });

    if (deletar.ok) {
      console.log('Lanche deletado com sucesso!');
      cartao.remove();
      
    } else {
      console.error('Erro ao deletar:', deletar.status);
    }
  } catch (erro) {
    console.error('Erro de conexão com o servidor:', erro);
  }
});
    }

   

    console.log(resultado);
}

carregarLanches();
