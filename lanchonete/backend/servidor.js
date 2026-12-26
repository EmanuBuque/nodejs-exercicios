const http = require('node:http');

const lanches = [
    {id: 1, nome: 'x-bacon', preco: 41.99, descricao: 'Pão brioche, hambúrguer artesanal, bacon crocante, queijo cheddar, alface e molho especial da casa.'},
    {id: 2, nome: 'x-salada', preco: 39.99, descricao: 'Pão, hambúrguer artesanal, queijo, alface fresca, tomate, milho, ervilha e maionese.'},
    {id: 3, nome: 'x-egg', preco: 35.99, descricao: 'Pão, hambúrguer artesanal, ovo frito, queijo mussarela, presunto e molho especial.'},
    {id: 4, nome: 'x-calabresa', preco: 34.99, descricao: 'Pão, calabresa acebolada, queijo mussarela, tomate e molho especial da casa.'}
]

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, DELETE');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
}
if(req.url === '/' && req.method === 'GET') {
    res.writeHead(200, {
        'Content-Type': 'text/plain'
    });
    return res.end('api funcionando')
}

if(req.url === '/lanches' && req.method === 'GET'){
       res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify(lanches));
    }

    if(req.url.startsWith('/lanches/') && req.method === 'GET'){
        const id = Number(req.url.split('/')[2]);

        const lanche = lanches.find(lanch => lanch.id === id);

        if(!lanche){
            res.writeHead(404, {
                'Content-Type': 'application/plain'
            })

            return res.end(JSON.stringify({
                mensagem: 'Lanche não encontrado'
            }))
        }

          res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify(lanche));
    }

    if(req.url === '/lanches' && req.method === 'POST'){
        let body = '';

        req.on('data', chunk => {
            body += chunk
        });

        req.on('end', () => {
            const dados = JSON.parse(body);
            const novoLanche = {
                id: lanches.length + 1,
                nome: dados.nome,
                preco: dados.preco,
                descricao: dados.descricao
            };

            lanches.push(novoLanche);
            res.writeHead(201, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify(novoLanche));
        });
    }
    if(req.url.startsWith('/lanches/') && req.method === 'DELETE'){
        const idExcluir = Number(req.url.split('/')[2]);
        
        const indice = lanches.findIndex(lanch => lanch.id === idExcluir)

        if(indice === -1){
            res.writeHead(404, {
    'Content-Type': 'application/json'
});
res.end(JSON.stringify({ mensagem: 'Lanche não encontrado' }));

return;
        }

        lanches.splice(indice, 1);
        res.writeHead(200, {
            'Content-Type': 'application/json'

        });
        res.end(JSON.stringify({mensagem: 'Lanche excluido com sucesso'}))

    }
}
)




server.listen(3000, () => {
    console.log('Servidor rodando na porta 3000: http://localhost:3000/');
});