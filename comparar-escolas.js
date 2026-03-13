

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

const botao1 = document.querySelectorAll('.unidadeA__instanciar')
console.log(botao1)

if (botao1.lenght > 0){
  const input01 = document.getElementsByClassName('unidade__input unidadeA__cidade');
  const input02 = document.getElementsByClassName('unidade__input unidadeA__codigo');
  const input03 = document.getElementsByClassName('unidade__input unidadeA__ano');
  const input04 = document.getElementsByClassName('unidade__input unidadeA__cursos');
  const validacao = () => {
    const eA2 = parseFloat(input02.value);
    const eA3 = parseFloat(input03.value);
    const eA4 = parseFloat(input04.value);
  }
}
/* ===== OBTER ELEMENTOS ===== */
// const input01 = document.getElementsByClassName('unidade__input unidadeA__cidade');
// const input02 = document.getElementsByClassName('unidade__input unidadeA__codigo');
// const input03 = document.getElementsByClassName('unidade__input unidadeA__ano');
// const input04 = document.getElementsByClassName('unidade__input unidadeA__cursos');

// const input05 = document.getElementsByClassName('unidade__input unidadeB__cidade');
// const input06 = document.getElementsByClassName('unidade__input unidadeB__codigo');
// const input07 = document.getElementsByClassName('unidade__input unidadeB__ano');
// const input08 = document.getElementsByClassName('unidade__input unidadeB__cursos');

// const resultado = document.getElementsByClassName('unidadeB__mensagem');

// /* ===== FUNÇÃO DE VALIDAÇÃO ===== */
// const validacao = () => {
//   const eA2 = parseFloat(input02.value);
//   const eA3 = parseFloat(input03.value);
//   const eA4 = parseFloat(input04.value);
//   const eB6 = parseFloat(input06.value);
//   const eB7 = parseFloat(input07.value);
//   const eB8 = parseFloat(input08.value);


//   if (isNaN(eA2)||isNaN(eA3)||isNaN(eA4)||isNaN(eB6)||isNaN(eB7)||isNaN(eB8)){
//     return false;
//   } else{
//     return true;
//   }


// }

/* ===== INSTANCIAR ESCOLA A ===== */


/* ===== INSTANCIAR ESCOLA B ===== */


/* ===== ABRIR ESCOLA ===== */


/* ===== FECHAR ESCOLA ===== */


/* ===== RELATÓRIO DE COMPARAÇÃO ===== */


/* ===== NOVA CONSULTA ===== */


