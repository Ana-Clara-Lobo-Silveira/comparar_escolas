

/* 🚨NÃO ALTERAR A CLASSE 🚨 */

class Senai {
  constructor(codigo, cidade, anoConstrucao, qtdeCursos) {
    this.codigo = codigo;
    this.cidade = cidade;
    this.anoConstrucao = anoConstrucao;
    this.qtdeCursos = qtdeCursos;

    this.idade = new Date().getFullYear() - anoConstrucao;
    this.statusFuncionamento = false;
  }

  abrirEscola() {
    this.statusFuncionamento = true;
  }

  fecharEscola() {
    this.statusFuncionamento = false;
  }

}
/* 🚨NÃO ALTERAR A CLASSE 🚨 */



/* SUGESTÃO DE LÓGICA PARA O DESENVOLVIMENTO */


/* ===== OBTER ELEMENTOS ===== */
const input01 = document.getElementsByClassName('.unidadeA__cidade');
const input02 = document.getElementsByClassName('.unidadeA__codigo');
const input03 = document.getElementsByClassName('.unidadeA__ano');
const input04 = document.getElementsByClassName('.unidadeA__cursos');

const input05 = document.getElementsByClassName('.unidadeB__cidade');
const input06 = document.getElementsByClassName('.unidadeB__codigo');
const input07 = document.getElementsByClassName('.unidadeB__ano');
const input08 = document.getElementsByClassName('.unidadeB__cursos');


const resultado1 = document.getElementsByClassName('.unidadeA__mensagem');

const eA5 = input05.value;
const eB6 = input06.value;
const eB7 = input07.value;
const eB8 = input08.value;

// /* ===== FUNÇÃO DE VALIDAÇÃO ===== */
function verificar(){
  const eA1 = input01.value;
  const eA2 = input02.value;
  const eA3 = input03.value;
  const eA4 = input04.value;

  if (eA1 === ''||eA2 === ''||eA3 === ''||eA4 === ''){
    console.log(eA1);
  } 
  else{
    console.log('erro');
  }}

const botao1 = document.querySelector('.unidadeA__instanciar').addEventListener('click',verificar);

/* ===== INSTANCIAR ESCOLA A ===== */


/* ===== INSTANCIAR ESCOLA B ===== */


/* ===== ABRIR ESCOLA ===== */


/* ===== FECHAR ESCOLA ===== */


/* ===== RELATÓRIO DE COMPARAÇÃO ===== */


/* ===== NOVA CONSULTA ===== */


