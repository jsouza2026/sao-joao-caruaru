const eventos = [
  {
    data: "2026-06-06",
    titulo: "Abertura do São João",
    tipo: "Cultura Popular",
    local: "Pátio de Eventos",
    horario: "19:00"
  },
  {
    data: "2026-06-07",
    titulo: "Apresentação de Quadrilha Junina",
    tipo: "Quadrilha",
    local: "Alto do Moura",
    horario: "20:00"
  },
  {
    data: "2026-06-12",
    titulo: "Show de Forró Pé de Serra",
    tipo: "Show",
    local: "Polo Azulão",
    horario: "21:00"
  },
  {
    data: "2026-06-18",
    titulo: "Festival de Bacamarteiros",
    tipo: "Cultura Popular",
    local: "Polo Mestre Vitalino",
    horario: "18:30"
  },
  {
    data: "2026-06-21",
    titulo: "Grande Noite de Quadrilhas",
    tipo: "Quadrilha",
    local: "Pátio de Eventos",
    horario: "20:30"
  },
  {
    data: "2026-06-24",
    titulo: "Show Especial de São João",
    tipo: "Show",
    local: "Pátio de Eventos",
    horario: "22:00"
  }
];

const polos = [
  {
    nome: "Pátio de Eventos",
    descricao: "Principal polo do evento, com grandes shows e atrações de destaque."
  },
  {
    nome: "Alto do Moura",
    descricao: "Espaço tradicional com forte presença do artesanato e cultura popular."
  },
  {
    nome: "Polo Azulão",
    descricao: "Polo com apresentações musicais e diversidade cultural."
  },
  {
    nome: "Polo Mestre Vitalino",
    descricao: "Local voltado à tradição regional e manifestações culturais."
  }
];

const barracas = [
  {
    nome: "Barraca do Milho",
    produto: "Pamonha, canjica, milho cozido",
    local: "Pátio de Eventos"
  },
  {
    nome: "Sabores do Nordeste",
    produto: "Bolo de milho, mungunzá, pé de moleque",
    local: "Alto do Moura"
  },
  {
    nome: "Cantinho Junino",
    produto: "Cuscuz, tapioca, café regional",
    local: "Polo Azulão"
  }
];

const listaEventos = document.getElementById("listaEventos");
const buscaEvento = document.getElementById("buscaEvento");
const filtroData = document.getElementById("filtroData");
const filtroTipo = document.getElementById("filtroTipo");
const listaPolos = document.getElementById("listaPolos");
const listaBarracas = document.getElementById("listaBarracas");

function formatarData(data) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function preencherFiltroDatas() {
  const datas = [...new Set(eventos.map(evento => evento.data))];
  datas.forEach(data => {
    const option = document.createElement("option");
    option.value = data;
    option.textContent = formatarData(data);
    filtroData.appendChild(option);
  });
}

function renderizarEventos() {
  const texto = buscaEvento.value.toLowerCase();
  const dataSelecionada = filtroData.value;
  const tipoSelecionado = filtroTipo.value;

  const filtrados = eventos.filter(evento => {
    const combinaTexto =
      evento.titulo.toLowerCase().includes(texto) ||
      evento.local.toLowerCase().includes(texto) ||
      evento.tipo.toLowerCase().includes(texto);

    const combinaData = !dataSelecionada || evento.data === dataSelecionada;
    const combinaTipo = !tipoSelecionado || evento.tipo === tipoSelecionado;

    return combinaTexto && combinaData && combinaTipo;
  });

  listaEventos.innerHTML = "";

  if (filtrados.length === 0) {
    listaEventos.innerHTML = '<div class="empty">Nenhum evento encontrado.</div>';
    return;
  }

  filtrados.forEach(evento => {
    const item = document.createElement("article");
    item.className = "item";
    item.innerHTML = `
      <span class="tag">${evento.tipo}</span>
      <h3>${evento.titulo}</h3>
      <p><strong>Data:</strong> ${formatarData(evento.data)}</p>
      <p><strong>Horário:</strong> ${evento.horario}</p>
      <p><strong>Local:</strong> ${evento.local}</p>
    `;
    listaEventos.appendChild(item);
  });
}

function renderizarPolos() {
  polos.forEach(polo => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${polo.nome}</h3>
      <p>${polo.descricao}</p>
    `;
    listaPolos.appendChild(card);
  });
}

function renderizarBarracas() {
  barracas.forEach(barraca => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${barraca.nome}</h3>
      <p><strong>Produtos:</strong> ${barraca.produto}</p>
      <p><strong>Local:</strong> ${barraca.local}</p>
    `;
    listaBarracas.appendChild(card);
  });
}

const formCadastro = document.getElementById("formCadastro");
const listaCadastros = document.getElementById("listaCadastros");

function obterCadastros() {
  return JSON.parse(localStorage.getItem("cadastrosSaoJoao")) || [];
}

function salvarCadastros(cadastros) {
  localStorage.setItem("cadastrosSaoJoao", JSON.stringify(cadastros));
}

function renderizarCadastros() {
  const cadastros = obterCadastros();
  listaCadastros.innerHTML = "";

  if (cadastros.length === 0) {
    listaCadastros.innerHTML = '<div class="empty">Nenhum participante cadastrado ainda.</div>';
    return;
  }

  cadastros.forEach((cadastro, indice) => {
    const item = document.createElement("article");
    item.className = "item";
    item.innerHTML = `
      <span class="tag">${cadastro.categoria}</span>
      <h3>${cadastro.nome}</h3>
      <p><strong>Local:</strong> ${cadastro.local}</p>
      <p><strong>Contato:</strong> ${cadastro.contato}</p>
      <button class="btn btn-remover" data-indice="${indice}">Remover</button>
    `;
    listaCadastros.appendChild(item);
  });

  document.querySelectorAll(".btn-remover").forEach(botao => {
    botao.addEventListener("click", function () {
      removerCadastro(Number(this.dataset.indice));
    });
  });
}

function removerCadastro(indice) {
  const cadastros = obterCadastros();
  cadastros.splice(indice, 1);
  salvarCadastros(cadastros);
  renderizarCadastros();
}

formCadastro.addEventListener("submit", function (e) {
  e.preventDefault();

  const novoCadastro = {
    nome: document.getElementById("nome").value.trim(),
    categoria: document.getElementById("categoria").value,
    local: document.getElementById("local").value.trim(),
    contato: document.getElementById("contato").value.trim()
  };

  const cadastros = obterCadastros();
  cadastros.push(novoCadastro);
  salvarCadastros(cadastros);
  formCadastro.reset();
  renderizarCadastros();
  alert("Cadastro realizado com sucesso!");
});

buscaEvento.addEventListener("input", renderizarEventos);
filtroData.addEventListener("change", renderizarEventos);
filtroTipo.addEventListener("change", renderizarEventos);

preencherFiltroDatas();
renderizarEventos();
renderizarPolos();
renderizarBarracas();
renderizarCadastros();
