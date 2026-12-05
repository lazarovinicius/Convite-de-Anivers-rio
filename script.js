
// ==============================
// CONTAGEM REGRESSIVA
// ==============================

// Data da festa no horário de Brasília
const dataFesta = new Date(
  "2026-12-20T10:30:00-03:00"
).getTime();

// Elementos da contagem regressiva
const diasElement = document.getElementById("dias");
const horasElement = document.getElementById("horas");
const minutosElement = document.getElementById("minutos");
const segundosElement = document.getElementById("segundos");

const mensagemFesta = document.getElementById("mensagemFesta");

// Adiciona zero à esquerda dos números
function formatarNumero(numero) {
  return String(numero).padStart(2, "0");
}

// Atualiza a contagem regressiva
function atualizarContagem() {

  const agora = Date.now();

  const diferenca = Math.max(0, dataFesta - agora);

  const totalSegundos = Math.floor(diferenca / 1000);

  const dias = Math.floor(totalSegundos / 86400);

  const horas = Math.floor(
    (totalSegundos % 86400) / 3600
  );

  const minutos = Math.floor(
    (totalSegundos % 3600) / 60
  );

  const segundos = totalSegundos % 60;

  diasElement.textContent = formatarNumero(dias);
  horasElement.textContent = formatarNumero(horas);
  minutosElement.textContent = formatarNumero(minutos);
  segundosElement.textContent = formatarNumero(segundos);

  // Quando chegar o dia da festa
  if (diferenca === 0) {

    mensagemFesta.hidden = false;

    clearInterval(intervalo);

  }

}

// Atualiza a cada segundo
const intervalo = setInterval(atualizarContagem, 1000);

// Executa imediatamente ao abrir a página
atualizarContagem();


// ==============================
// BOTÃO DE LOCALIZAÇÃO
// ==============================

const botaoLocalizacao = document.getElementById(
  "botaoLocalizacao"
);

botaoLocalizacao.addEventListener("click", () => {

  window.open(
    "https://maps.app.goo.gl/x9bGu8hgRANQQmUj9",
    "_blank",
    "noopener,noreferrer"
  );

});
