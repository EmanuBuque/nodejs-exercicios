const http = require('node:http');

const usuarios = [
    { id: 1, nome: 'Ana', email: 'ana@email.com' },
    { id: 2, nome: 'Pedro', email: 'pedro@email.com' }
];

const server = http.createServer((req, res) => {

    // Rota principal
    if (req.url === '/' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'text/plain'
        });

        return res.end('API funcionando');
    }

    // Listar usuários
    if (req.url === '/usuarios' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify(usuarios));
    }

    // Buscar usuário por ID
    if (req.url.startsWith('/usuarios/') && req.method === 'GET') {

        const id = Number(req.url.split('/')[2]);

        const usuario = usuarios.find(user => user.id === id);

        if (!usuario) {
            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                mensagem: 'Usuário não encontrado'
            }));
        }

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify(usuario));
    }

    // Rota não encontrada
    res.writeHead(404, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify({
        mensagem: 'Rota não encontrada'
    }));

});

server.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});