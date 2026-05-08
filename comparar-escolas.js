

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
const cidadeA = document.getElementsByClassName('unidadeA__cidade');
const codigoA = document.getElementsByClassName('unidadeA__codigo');
const anoA = document.getElementsByClassName('unidadeA__ano');
const cursosA = document.getElementsByClassName('unidadeA__cursos');

const mensagemA = document.getElementsByClassName('unidadeA__mensagem');

const cidadeB = document.getElementsByClassName('unidadeB__cidade');
const codigoB = document.getElementsByClassName('unidadeB__codigo');
const anoB = document.getElementsByClassName('unidadeB__ano');
const cursosB = document.getElementsByClassName('unidadeB__cursos');

const mensagemB = document.getElementsByClassName('unidadeB__mensagem');


// /* ===== FUNÇÃO DE VALIDAÇÃO ===== */
function validar(){
  if (cidadeA === ""|| codigoA=== ""||anoA=== ""||cursosA) {
    mensagemA.innerHTML="Preencha todos os campos para criar a escola."
  }
  else if(cidadeB === ""|| codigoB=== ""||anoB=== ""||cursosB){
    mensagemB.innerHTML="Preencha todos os campos para criar a escola."
  }
  else{console.log("ERRO!!!")}
}

// function verificar(){

//   if (eA1 === ''||eA2 === ''||eA3 === ''||eA4 === ''){
//     console.log(eA1);
//   } 
//   else{
//     console.log('erro');
//   }}

const instanciarA = document.querySelector('.unidadeA__instanciar').addEventListener('click',validar);
const instanciarB = document.querySelector('.unidadeB__instanciar').addEventListener('click',validar);

/* ===== INSTANCIAR ESCOLA A ===== */


/* ===== INSTANCIAR ESCOLA B ===== */


/* ===== ABRIR ESCOLA ===== */


/* ===== FECHAR ESCOLA ===== */


/* ===== RELATÓRIO DE COMPARAÇÃO ===== */


/* ===== NOVA CONSULTA ===== */


