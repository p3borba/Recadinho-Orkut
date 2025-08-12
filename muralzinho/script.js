const API_URL = "http://localhost:8080/recados"; 

const muralLista = document.getElementById("mural-lista");
const ordenarBtn = document.getElementById("ordenar-btn");
const contadorRecados = document.getElementById("contador-recados");

let recados = [];

function formatarData(dataISO) {
  if (!dataISO) return "Data desconhecida";
  
  const data = new Date(dataISO);
  
  if (isNaN(data.getTime())) {
    return "Data inválida";
  }
  
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();
  const horas = String(data.getHours()).padStart(2, '0');
  const minutos = String(data.getMinutes()).padStart(2, '0');
  
  return `${dia}/${mes}/${ano}, ${horas}:${minutos}`;
}

function escapeHtml(unsafe) {
  return String(unsafe || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function carregarRecados() {
  try {
    muralLista.innerHTML = "<li>Carregando recados...</li>";
    
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status} ${response.statusText}`);
    }
    
    recados = await response.json();
    
    contadorRecados.textContent = `(${recados.length})`;
    
    renderizarRecados(recados);
    
  } catch (error) {
    console.error("Erro ao carregar recados:", error);
    
    muralLista.innerHTML = `
      <li class="erro">
        <strong>Erro ao carregar recados</strong>
        <p>${escapeHtml(error.message)}</p>
        <button onclick="carregarRecados()">Tentar novamente</button>
      </li>
    `;
  }
}

function renderizarRecados(listaRecados) {
    muralLista.innerHTML = "";
  
  if (listaRecados.length === 0) {
    muralLista.innerHTML = "<li>Nenhum recado encontrado.</li>";
    return;
  }
  
  listaRecados.forEach(recado => {
    const li = document.createElement("li");
    li.className = "recado";
    
    const autor = escapeHtml(recado.autor || "Anônimo");
    const mensagem = escapeHtml(recado.mensagem || "");
    const dataFormatada = formatarData(recado.data_criacao);
    
    li.innerHTML = `
      <div class="recado-header">
        <span class="autor">${autor}</span>
        <span class="data">${dataFormatada}</span>
      </div>
      <div class="recado-mensagem">${mensagem}</div>
    `;
    
    muralLista.appendChild(li);
  });
}

ordenarBtn.addEventListener("click", () => {

    const recadosOrdenados = [...recados].sort((a, b) => {
    const autorA = (a.autor || "").toLowerCase();
    const autorB = (b.autor || "").toLowerCase();
    return autorA.localeCompare(autorB);
  });
  
  renderizarRecados(recadosOrdenados);
  
  ordenarBtn.textContent = "Ordenado por Autor";
  setTimeout(() => {
    ordenarBtn.textContent = "Ordenar por Autor";
  }, 2000);
});

document.addEventListener("DOMContentLoaded", carregarRecados);