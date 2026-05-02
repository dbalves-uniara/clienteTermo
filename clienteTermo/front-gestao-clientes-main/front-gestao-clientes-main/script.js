const API_CLIENTES = "http://localhost:8081/clientes";
const API_TERMOS = "http://localhost:8082/termos-uso";

function mostrarTela(idTela, botao) {
  document.querySelectorAll(".screen").forEach(tela => {
    tela.classList.remove("active-screen");
  });

  document.getElementById(idTela).classList.add("active-screen");

  document.querySelectorAll(".menu-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  botao.classList.add("active");
}

function mostrarMensagem(id, texto, tipo) {
  const elemento = document.getElementById(id);
  elemento.textContent = texto;
  elemento.className = `message ${tipo}`;
}

function formatarBoolean(valor) {
  return valor ? "Sim" : "Não";
}

function formatarData(data) {
  if (!data) return "-";
  return data.substring(0, 10);
}

document.getElementById("formCliente").addEventListener("submit", async function(event) {
  event.preventDefault();

  const cliente = {
    nome: document.getElementById("clienteNome").value,
    telefone: document.getElementById("clienteTelefone").value,
    email: document.getElementById("clienteEmail").value,
    termoUso: document.getElementById("clienteTermoUso").checked
  };

  try {
    const resposta = await fetch(API_CLIENTES, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cliente)
    });

    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar cliente");
    }

    mostrarMensagem("msgCliente", "Cliente cadastrado com sucesso!", "success");
    document.getElementById("formCliente").reset();
  } catch (error) {
    mostrarMensagem("msgCliente", "Erro ao cadastrar cliente. Verifique se a API está rodando e se o CORS está liberado.", "error");
  }
});

async function listarClientes() {
  const tabela = document.getElementById("tabelaClientes");
  tabela.innerHTML = "<tr><td colspan='5'>Carregando...</td></tr>";

  try {
    const resposta = await fetch(API_CLIENTES);

    if (!resposta.ok) {
      throw new Error("Erro ao consultar clientes");
    }

    const clientes = await resposta.json();

    if (clientes.length === 0) {
      tabela.innerHTML = "<tr><td colspan='5'>Nenhum cliente cadastrado.</td></tr>";
      return;
    }

    tabela.innerHTML = clientes.map(cliente => `
      <tr>
        <td>${cliente.id || "-"}</td>
        <td>${cliente.nome || "-"}</td>
        <td>${cliente.telefone || "-"}</td>
        <td>${cliente.email || "-"}</td>
        <td>${formatarBoolean(cliente.termoUso)}</td>
      </tr>
    `).join("");
  } catch (error) {
    tabela.innerHTML = "<tr><td colspan='5'>Erro ao carregar clientes. Verifique se a API está rodando e se o CORS está liberado.</td></tr>";
  }
}

document.getElementById("formTermo").addEventListener("submit", async function(event) {
  event.preventDefault();

  const termo = {
    descricao: document.getElementById("termoDescricao").value,
    data: document.getElementById("termoData").value,
    status: document.getElementById("termoStatus").checked
  };

  try {
    const resposta = await fetch(API_TERMOS, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(termo)
    });

    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar termo");
    }

    mostrarMensagem("msgTermo", "Termo cadastrado com sucesso!", "success");
    document.getElementById("formTermo").reset();
  } catch (error) {
    mostrarMensagem("msgTermo", "Erro ao cadastrar termo. Verifique se a API está rodando e se o CORS está liberado.", "error");
  }
});

async function listarTermos() {
  const tabela = document.getElementById("tabelaTermos");
  tabela.innerHTML = "<tr><td colspan='4'>Carregando...</td></tr>";

  try {
    const resposta = await fetch(API_TERMOS);

    if (!resposta.ok) {
      throw new Error("Erro ao consultar termos");
    }

    const termos = await resposta.json();

    if (termos.length === 0) {
      tabela.innerHTML = "<tr><td colspan='4'>Nenhum termo cadastrado.</td></tr>";
      return;
    }

    tabela.innerHTML = termos.map(termo => `
      <tr>
        <td>${termo.id || "-"}</td>
        <td>${termo.descricao || "-"}</td>
        <td>${formatarData(termo.data)}</td>
        <td>${formatarBoolean(termo.status)}</td>
      </tr>
    `).join("");
  } catch (error) {
    tabela.innerHTML = "<tr><td colspan='4'>Erro ao carregar termos. Verifique se a API está rodando e se o CORS está liberado.</td></tr>";
  }
}
