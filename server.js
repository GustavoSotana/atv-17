import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Bem vindo(a) à Central de Informações da Escola!");
});

// ex 1.1
function saudacaoAssincrona(nome) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Olá, ${nome}! Bem-vindo ao Mensageiro Local.`);
        }, 2000);
    });
}

saudacaoAssincrona("Isabela")
    .then(resposta => console.log(resposta));

// ex 1.2
function obterMensagemPorId(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id <= 0) {
                return reject(new Error("ID inválido: deve ser maior que zero"));
            } else {
                resolve({
                    id: id,
                    texto: "Mensagem do laboratório"
                });
            }
        }, 1000);
    });
}

obterMensagemPorId(1)
    .then(msg => console.log("Sucesso:", msg))
    .catch(err => console.error(err.message));

obterMensagemPorId(-2)
    .then(msg => console.log("Sucesso:", msg))
    .catch(err => console.error("Erro capturado:", err.message));

// ex 2.1
app.get("/saudacao-then", (req, res) => {
    saudacaoAssincrona("Isabela")
        .then((mensagem) => {
            res.send(mensagem);
        });
});

// Exercício 2.2
app.get("/mensagem-invalida-then", (req, res) => {
    obterMensagemPorId(-5)
        .then((msg) => {
            res.json(msg);
        })
        .catch((erro) => {
            res.status(500).json({
                erro: erro.message
            });
        });
});

// ==========================================
// Módulo 3 - Rotas com async/await e try/catch
// ==========================================

// Exercício 3.1
app.get("/saudacao-async", async (req, res) => {
    try {
        const mensagem = await saudacaoAssincrona("Isabela");
        res.send(mensagem);
    } catch (erro) {
        res.status(500).json({
            erro: erro.message
        });
    }
});

// Exercício 3.2 (com ID dinâmico na URL)
app.get("/mensagem-async/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const msg = await obterMensagemPorId(id);
        res.json(msg);
    } catch (erro) {
        res.status(400).json({
            erro: erro.message
        });
    }
});

// Rota específica para testar ID inválido com async/await
app.get("/mensagem-invalida-async", async (req, res) => {
    try {
        const msg = await obterMensagemPorId(-5);
        res.json(msg);
    } catch (erro) {
        res.status(500).json({
            erro: erro.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
