const botaoIniciar = document.getElementById("iniciar"); /*Document representa o documento html*/
const pergunta = document.getElementById("pergunta"); /*getElementById procura o elemento html pelo id*/
const quiz = document.getElementById("quiz");
const alternativas = document.getElementById("alternativas");
const resultado = document.getElementById("resultado");
const botaoProxima = document.getElementById("proxima");
let indiceAtual = 0;


const perguntas = [

    // ÁLGEBRA
    {
        enunciado: "Quanto é 3x + 2x?",
        alternativas: ["5x", "6x", "5x²", "x"],
        respostaCorreta: "5x"
    },
    {
        enunciado: "Se x + 7 = 12, quanto vale x?",
        alternativas: ["3", "4", "5", "6"],
        respostaCorreta: "5"
    },
    {
        enunciado: "Qual é o resultado de 2(x + 3) = 14?",
        alternativas: ["3", "4", "5", "7"],
        respostaCorreta: "4"
    },
    {
        enunciado: "Se 4x = 28, qual é o valor de x?",
        alternativas: ["6", "7", "8", "9"],
        respostaCorreta: "7"
    },
    {
        enunciado: "Resolva a equação: 3x - 5 = 10.",
        alternativas: ["3", "4", "5", "6"],
        respostaCorreta: "5"
    },

    // GEOMETRIA

    {
        enunciado: "Um retângulo possui lados de 5 cm e 3 cm. Qual é seu perímetro?",
        alternativas: ["8 cm", "15 cm", "16 cm", "20 cm"],
        respostaCorreta: "16 cm"
    },
    {
        enunciado: "Qual é a área de um retângulo com base de 6 cm e altura de 4 cm?",
        alternativas: ["10 cm²", "20 cm²", "24 cm²", "28 cm²"],
        respostaCorreta: "24 cm²"
    },
    {
        enunciado: "Um triângulo possui base de 8 cm e altura de 5 cm. Qual é sua área?",
        alternativas: ["13 cm²", "20 cm²", "40 cm²", "25 cm²"],
        respostaCorreta: "20 cm²"
    },
    {
        enunciado: "Qual é a área de um quadrado com lados de 5 cm?",
        alternativas: ["10 cm²", "20 cm²", "25 cm²", "30 cm²"],
        respostaCorreta: "25 cm²"
    },
    {
        enunciado: "Um círculo possui raio de 3 cm. Considerando π = 3,14, qual é sua área aproximada?",
        alternativas: ["18,84 cm²", "28,26 cm²", "31,40 cm²", "9,42 cm²"],
        respostaCorreta: "28,26 cm²"
    },

    // ESTATÍSTICA

    {
        enunciado: "Qual é a média aritmética dos números 6, 8 e 10?",
        alternativas: ["6", "7", "8", "9"],
        respostaCorreta: "8"
    },
    {
        enunciado: "Qual é a mediana dos números 3, 5, 7 e 9?",
        alternativas: ["5", "6", "7", "8"],
        respostaCorreta: "6"
    },
    {
        enunciado: "Observe os números 2, 3, 3 e 4. Qual é a moda?",
        alternativas: ["2", "3", "4", "5"],
        respostaCorreta: "3"
    },
    {
        enunciado: "Qual é a amplitude dos valores 4, 7, 9 e 12?",
        alternativas: ["6", "7", "8", "9"],
        respostaCorreta: "8"
    },
    {
        enunciado: "Em uma caixa há 3 bolas vermelhas e 2 azuis. Qual é a probabilidade de retirar uma bola vermelha?",
        alternativas: ["1/5", "2/5", "3/5", "4/5"],
        respostaCorreta: "3/5"
    }
];


function mostrarPergunta() {
    alternativas.innerHTML = "";

    pergunta.textContent = perguntas[indiceAtual].enunciado;

    perguntas[indiceAtual].alternativas.forEach(function(alternativa) {
        const novoBotao = document.createElement("button");

        novoBotao.textContent = alternativa;

        novoBotao.addEventListener("click", function() {

            if (alternativa === perguntas[indiceAtual].respostaCorreta) {
                resultado.textContent = "Você acertou!";
            } else {
                resultado.textContent = "Você errou!";
            }

            botaoProxima.style.display = "block";

        });

        alternativas.appendChild(novoBotao);
    });
}

alternativas.querySelectorAll("button").forEach(function(botao) {
    botao.disabled = true;
});

perguntas[indiceAtual].alternativas.forEach(function(alternativa) {
    const novoBotao = document.createElement("button");

    novoBotao.textContent = alternativa;

    novoBotao.addEventListener("click", function() {

        if (alternativa === perguntas[indiceAtual].respostaCorreta) {
            resultado.textContent = "Você acertou!";
        } else {
            resultado.textContent = "Você errou!";
        }

        botaoProxima.style.display = "block";

    });

    alternativas.appendChild(novoBotao);
});

botaoIniciar.addEventListener("click", function() {
    botaoIniciar.style.display = "none";
    quiz.style.display = "block";
    botaoProxima.style.display = "none"
    mostrarPergunta();
});

botaoProxima.addEventListener("click", function() {
    indiceAtual++;

    if (indiceAtual < perguntas.length) {
        botaoProxima.style.display = "none";
        resultado.textContent = "";

        mostrarPergunta();
    } else {
        pergunta.textContent = "Quiz finalizado! Recarrege e página para tentar novamente.";
        alternativas.innerHTML = "";
        botaoProxima.style.display = "none";
        resultado.textContent = "";
    }
});