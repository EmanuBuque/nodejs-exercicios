const http = require('node:http');

const produtos = [
    { id: 1, nome: 'Mouse', preco: 80 },
    { id: 2, nome: 'Teclado', preco: 150 },
    { id: 3, nome: 'Monitor', preco: 900 },
    { id: 4, nome: 'Headset', preco: 200 }
];

const server = http.createServer((req, res) => {
      if (req.url === '/' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        return res.end('API funcionando');
    }

    if(req.url === '/produtos' && req.method === 'GET'){

      res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify(produtos));
    }

     if (req.url.startsWith('/produtos/') && req.method === 'GET') {

        const id = Number(req.url.split('/')[2]);

        const produto = produtos.find(produt => produt.id === id);

        if (!produto) {
            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                mensagem: 'Produto não encontrado'
            }));
        }

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify(produto));
    }

  

res.writeHead(404, {
    'Content-Type': 'application/json'
});

    return res.end(JSON.stringify({
        mensagem: 'Rota não encontrada'
    }));

}); // fecha o createServer

server.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
