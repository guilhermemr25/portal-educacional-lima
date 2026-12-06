const botaoIniciar = document.getElementById("iniciar-socio"); /*Document representa o documento html*/
const pergunta = document.getElementById("pergunta"); /*getElementById procura o elemento html pelo id*/
const quiz = document.getElementById("quiz");
const alternativas = document.getElementById("alternativas");
const resultado = document.getElementById("resultado");
const botaoProxima = document.getElementById("proxima-socio");
let indiceAtual = 0;



const perguntas = [

    // ESTRATIFICAÇÃO SOCIAL

    {
        enunciado: "O que é estratificação social?",
        alternativas: [
            "A divisão da sociedade em camadas hierárquicas",
            "A separação das pessoas por idade",
            "A divisão dos países por território",
            "A igualdade de condições entre todos"
        ],
        respostaCorreta: "A divisão da sociedade em camadas hierárquicas"
    },
    {
        enunciado: "Qual fator está relacionado à posição de um indivíduo na estrutura social?",
        alternativas: [
            "Apenas sua aparência",
            "Renda, escolaridade e ocupação",
            "Somente seu local de nascimento",
            "Suas preferências musicais"
        ],
        respostaCorreta: "Renda, escolaridade e ocupação"
    },
    {
        enunciado: "O que caracteriza a mobilidade social?",
        alternativas: [
            "A permanência obrigatória na mesma classe social",
            "A mudança de posição de um indivíduo na estrutura social",
            "A divisão da sociedade em países",
            "A ausência de diferenças econômicas"
        ],
        respostaCorreta: "A mudança de posição de um indivíduo na estrutura social"
    },
    {
        enunciado: "Em uma sociedade de classes, a posição social está relacionada principalmente a:",
        alternativas: [
            "Condições econômicas e sociais",
            "Características físicas",
            "Ordem de nascimento na família",
            "Preferências pessoais"
        ],
        respostaCorreta: "Condições econômicas e sociais"
    },
    {
        enunciado: "Qual é uma consequência da estratificação social?",
        alternativas: [
            "A distribuição sempre igualitária da riqueza",
            "O desaparecimento das classes sociais",
            "A existência de diferentes níveis de acesso a recursos e oportunidades",
            "A eliminação das diferenças culturais"
        ],
        respostaCorreta: "A existência de diferentes níveis de acesso a recursos e oportunidades"
    },

    // CULTURA

    {
        enunciado: "Como podemos definir cultura na Sociologia?",
        alternativas: [
            "Apenas as manifestações artísticas de uma sociedade",
            "O conjunto de costumes, valores, conhecimentos e práticas de um grupo",
            "Somente as tradições antigas",
            "As características biológicas de uma população"
        ],
        respostaCorreta: "O conjunto de costumes, valores, conhecimentos e práticas de um grupo"
    },
    {
        enunciado: "O que são valores culturais?",
        alternativas: [
            "Preços de produtos vendidos em uma sociedade",
            "Ideias e princípios considerados importantes por um grupo",
            "Leis que existem em todos os países",
            "Características físicas compartilhadas"
        ],
        respostaCorreta: "Ideias e princípios considerados importantes por um grupo"
    },
    {
        enunciado: "O que é etnocentrismo?",
        alternativas: [
            "A valorização de todas as culturas igualmente",
            "A análise de uma cultura sem julgamentos",
            "A tendência de considerar a própria cultura superior às outras",
            "A mistura de diferentes idiomas"
        ],
        respostaCorreta: "A tendência de considerar a própria cultura superior às outras"
    },
    {
        enunciado: "Qual alternativa representa um exemplo de diversidade cultural?",
        alternativas: [
            "Todos os povos terem os mesmos costumes",
            "A existência de diferentes idiomas, crenças e tradições",
            "A proibição de manifestações culturais",
            "O desaparecimento das tradições locais"
        ],
        respostaCorreta: "A existência de diferentes idiomas, crenças e tradições"
    },
    {
        enunciado: "O que são normas culturais?",
        alternativas: [
            "Regras e expectativas de comportamento compartilhadas por um grupo",
            "Características genéticas de uma população",
            "Leis exclusivas do comércio",
            "Diferenças de renda entre indivíduos"
        ],
        respostaCorreta: "Regras e expectativas de comportamento compartilhadas por um grupo"
    },

    // DESIGUALDADE SOCIAL

    {
        enunciado: "O que é desigualdade social?",
        alternativas: [
            "A existência de diferentes opiniões",
            "A distribuição desigual de recursos, direitos e oportunidades",
            "A diversidade de costumes entre povos",
            "A divisão territorial de um país"
        ],
        respostaCorreta: "A distribuição desigual de recursos, direitos e oportunidades"
    },
    {
        enunciado: "Qual situação representa um exemplo de desigualdade social?",
        alternativas: [
            "Pessoas com diferentes gostos musicais",
            "Grupos com acesso muito diferente à educação de qualidade",
            "Pessoas que praticam esportes diferentes",
            "Famílias que possuem tradições distintas"
        ],
        respostaCorreta: "Grupos com acesso muito diferente à educação de qualidade"
    },
    {
        enunciado: "Qual fator pode contribuir para a desigualdade social?",
        alternativas: [
            "A distribuição equilibrada de oportunidades",
            "O acesso universal à educação",
            "A concentração de renda e riqueza",
            "A garantia de direitos sociais"
        ],
        respostaCorreta: "A concentração de renda e riqueza"
    },
    {
        enunciado: "Qual é a relação entre educação e desigualdade social?",
        alternativas: [
            "A educação não possui relação com as oportunidades sociais",
            "O acesso desigual à educação pode ampliar as desigualdades",
            "A educação elimina automaticamente todas as desigualdades",
            "A escolaridade determina completamente o futuro de uma pessoa"
        ],
        respostaCorreta: "O acesso desigual à educação pode ampliar as desigualdades"
    },
    {
        enunciado: "Qual medida pode ajudar a reduzir a desigualdade social?",
        alternativas: [
            "Restringir o acesso à educação",
            "Concentrar recursos em uma pequena parcela da população",
            "Ampliar o acesso à educação, saúde e oportunidades de trabalho",
            "Reduzir os direitos sociais"
        ],
        respostaCorreta: "Ampliar o acesso à educação, saúde e oportunidades de trabalho"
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