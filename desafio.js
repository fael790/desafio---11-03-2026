/*
====================================
DESAFIO DE VARIÁVEIS EM JAVASCRIPT
====================================
*/

// =============================
// 1 - ARMAZENANDO DADOS
// =============================

// variável nome do aluno
let nomeAluno = "Rafael";

// notas
let nota1 = 7;
let nota2 = 5;


// =============================
// 2 - DECLARAÇÃO
// =============================

// declarando a variável média
let media;


// =============================
// 3 - INICIALIZAÇÃO
// =============================

// cálculo da média
media = (nota1 + nota2) / 2;


// =============================
// 4 - ESCOPO
// =============================

if (true) {

    // variável dentro do escopo do if
    let resultado;

    if (media >= 6) {
        resultado = "Aprovado";
    } else {
        resultado = "Reprovado";
    }

    console.log("Aluno:", nomeAluno);
    console.log("nota 1:", nota1);
    console.log("nota 2:", nota2);
    console.log("Média:", media);
    console.log("Resultado:", resultado);

}