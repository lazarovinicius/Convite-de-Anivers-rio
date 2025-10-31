// Contagem Regressiva:
const dataFesta = new Date(2025, 11, 22, 10, 0, 0).getTime();
const timerElement = document.getElementById("timer");

function atualizarContagem() {
  const agora = new Date().getTime();
  const diferenca = dataFesta - agora;

  if (diferenca <= 0) {
    timerElement.textContent = "🎉 A festa já começou! 🎉";
    clearInterval(intervalo);
    return;
  }

  const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

  timerElement.textContent = `${dias} dias ${horas} horas ${minutos} minutos ${segundos} segundos`;
}

const intervalo = setInterval(atualizarContagem, 1000);
atualizarContagem();


// Botão de localização
const botaoLocalizacao = document.getElementById("botaoLocalizacao");
botaoLocalizacao.addEventListener("click", () => {
  window.open("https://maps.app.goo.gl/x9bGu8hgRANQQmUj9", "_blank");
});


// Lista de convidados
const form = document.getElementById("formConfirmacao");
const nomeInput = document.getElementById("nomeConvidado");
const lista = document.getElementById("listaConvidados");

// Carregar convidados já salvos
let convidados = JSON.parse(localStorage.getItem("convidados")) || [];

// Mostrar na tela
function renderizarLista() {
  lista.innerHTML = "";
  convidados.forEach((nome, index) => {
    const li = document.createElement("li");
    li.textContent = nome;

    // Botão de remover ❌
    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "❌";
    botaoRemover.style.marginLeft = "10px";
    botaoRemover.style.background = "transparent";
    botaoRemover.style.border = "none";
    botaoRemover.style.cursor = "pointer";
    botaoRemover.style.fontSize = "18px";

    // Ação de remover
    botaoRemover.addEventListener("click", () => {
      convidados.splice(index, 1); // Remove o nome da lista
      localStorage.setItem("convidados", JSON.stringify(convidados)); // Atualiza o localStorage
      renderizarLista(); // Atualiza a tela
    });

    li.appendChild(botaoRemover);
    lista.appendChild(li);
  });
}
renderizarLista();

// Quando alguém confirma
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = nomeInput.value.trim();

  if (nome) {
    convidados.push(nome);
    localStorage.setItem("convidados", JSON.stringify(convidados));
    renderizarLista();
    nomeInput.value = "";
  } else {
    alert("Digite seu nome antes de confirmar.");
  }
});
