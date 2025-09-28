async function alertaAposCarregar() {
  await new Promise(resolve => setTimeout(resolve, 5000));
  alert("Bem Vindos à AB Designs. Descubra o que podemos fazer por si.");
}

/* Validar nome */

function validarNome() {

  var nome = document.getElementById("camponome");
  var valLetras = /^([a-zA-ZÀ-ú\s]+)$/;

  if (!valLetras.test(nome.value)) {
    alert("Pedimos desculpa, o seu nome só pode conter letras.");
    nome.value = "";        
    nome.focus();
  }
}


/* Validar Apelido */

function validarApelido() {
  var apelido= document.getElementById("campoapelido");
  var valApelido = /^([a-zA-ZÀ-ú\s]+)$/;

  if (!valApelido.test(apelido.value)) {
    alert("Pedimos desculpa, o seu apelido só pode conter letras.");
    apelido.value = "";
    apelido.focus();
  }
}

/* Validar telemóvel */

function validarTelemovel() {

  var tele = document.getElementById("campotelemovel");
  var valNumer = /^9\d{8}$/;
  if (!valNumer.test(tele.value)) {
    alert("Pedimos desculpa, o número de telemóvel deve começar por 9 e ter 9 algarismos");
    tele.value = "";
    tele.focus();
  }
}

/* Cálculo orçamento*/

function calcularOrcamento() {
  const tipoPagina = document.getElementById("tipoPagina");
  const prazo = document.getElementById("prazoMeses");
  const orcamentoOutput = document.getElementById("orcamento");

  let valorBase = parseInt(tipoPagina.value) || 0;
  let prazoMeses = parseInt(prazo.value) || 1;
  if (prazoMeses <= 0) prazoMeses = 1;

  let checkboxes = document.querySelectorAll(".separador");
  let somaSeparadores = 0;
  checkboxes.forEach(cb => {
    if (cb.checked) {
      somaSeparadores += 400; 
    }
  });

  const descontoPorMes = 0.05;
  const maxDesconto = 0.20;
  const descontoAcumulado = Math.min(descontoPorMes * prazoMeses, maxDesconto);
  const fatorDesconto = 1 - descontoAcumulado;

  let orcamento = (valorBase + somaSeparadores) * fatorDesconto;

  orcamentoOutput.value = orcamento.toFixed(2) + " €";
}

/* Página Contactos */

function validar() {
  let valido = true; // Declarar antes de usar

  function mostrarErro(id, mostrar) {
    const el = document.getElementById(id);
    if (mostrar) {
      el.style.display = 'block';
      valido = false;
    } else {
      el.style.display = 'none';
    }
  }

  const regexNome = /^[A-Za-zÀ-ÿ\s'-]+$/;

  const nome = document.getElementById('nome').value.trim();
  mostrarErro('erroNome', !regexNome.test(nome) || nome === '');

  const apelido = document.getElementById('apelido').value.trim();
  mostrarErro('erroApelido', !regexNome.test(apelido) || apelido === '');

  const telemovel = document.getElementById('telemovel').value.trim();
  const regexTelemovel = /^[0-9]{9,15}$/;
  mostrarErro('erroTelemovel', !regexTelemovel.test(telemovel));

  const email = document.getElementById('email').value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  mostrarErro('erroEmail', !regexEmail.test(email));

  const data = document.getElementById('data').value.trim();
  mostrarErro('erroData', data === '');

  const motivo = document.getElementById('motivo').value.trim();
  mostrarErro('erroMotivo', motivo === '');

  if (valido) {
    alert("Obrigado pelo preenchimento do formulário. Em breve, receberá a confirmação da sua reunião.");
  }

  return valido;
}