
let pessoas = JSON.parse(localStorage.getItem('aniversariantes')) || [];
let grafico;

function salvarLocalStorage() {
  localStorage.setItem('aniversariantes', JSON.stringify(pessoas));
}

function cadastrar() {
  const nome = document.getElementById("nome").value.trim();
  const dia = document.getElementById("dia").value;
  const mes = document.getElementById("mes").value;
  const ano = document.getElementById("ano").value;

  if (!nome || !dia || !mes || !ano) {
    alert("Preencha todos os campos!");
    return;
  }

  pessoas.push({ nome, dia, mes, ano });
  salvarLocalStorage();
  alert(`🎉 ${nome} cadastrado com sucesso!`);
  limparCampos();
  mostrar();
  atualizarGrafico();
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("dia").value = "";
  document.getElementById("mes").value = "";
  document.getElementById("ano").value = "";
}

function mostrar(listaFiltrada = null) {
  const lista = document.getElementById("lista");
  const dados = listaFiltrada || pessoas;

  lista.innerHTML = "<h3>Aniversariantes:</h3>";

  if (dados.length === 0) {
    lista.innerHTML += "<p>Nenhum aniversariante encontrado.</p>";
    return;
  }

  dados.forEach((pessoa, index) => {
    const item = document.createElement("div");
    item.classList.add("pessoa");
    item.innerHTML = `
      <span><strong>${pessoa.nome}</strong> - ${pessoa.dia} de ${pessoa.mes}</span>
      <button onclick="excluir(${index})">Excluir</button>
    `;
    lista.appendChild(item);
  });
}

function excluir(index) {
  if (confirm("Tem certeza que deseja excluir este aniversariante?")) {
    pessoas.splice(index, 1);
    salvarLocalStorage();
    mostrar();
    atualizarGrafico();
  }
}

function filtrar() {
  const nomeFiltro = document.getElementById("filtroNome").value.toLowerCase();
  const mesFiltro = document.getElementById("filtroMes").value;

  const filtrados = pessoas.filter(p => {
    const matchNome = p.nome.toLowerCase().includes(nomeFiltro);
    const matchMes = mesFiltro ? p.mes === mesFiltro : true;
    return matchNome && matchMes;
  });

  mostrar(filtrados);
}

function contarPorMes() {
  const meses = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const contagem = Array(12).fill(0);

  pessoas.forEach(p => {
    const i = meses.indexOf(p.mes);
    if (i >= 0) contagem[i]++;
  });

  return contagem;
}

function atualizarGrafico() {
  const ctx = document.getElementById("graficoMeses").getContext("2d");
  const contagem = contarPorMes();
  const meses = [
    "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
    "Jul", "Ago", "Set", "Out", "Nov", "Dez"
  ];

  if (grafico) grafico.destroy();

  grafico = new Chart(ctx, {
    type: "bar",
    data: {
      labels: meses,
      datasets: [{
        label: "Aniversariantes",
        data: contagem,
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        borderColor: "#fff",
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// Inicialização
mostrar();
atualizarGrafico();
