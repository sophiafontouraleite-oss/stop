// Banco de rodadas do jogo Stopando (5 rodadas com dificuldade progressiva)
const RODADAS = [
  {
    letra: "S",
    tempo: 50,
    categorias: [
      {
        nome: "Segurança Online",
        dica: "Código secreto que protege suas contas.",
        palavra: "SENHA",
        silabas: ["NHA", "SE"],
        distratores: ["TE", "CLADO"],
        explicacao: "A SENHA impede que outras pessoas entrem nas suas contas."
      },
      {
        nome: "Hardware (Peça)",
        dica: "Caixa de som que sai o áudio do computador.",
        palavra: "SOM",
        silabas: ["SOM"],
        distratores: ["MOU", "SE", "TE"],
        explicacao: "O sistema de SOM permite ouvir vídeos, músicas e alertas."
      },
      {
        nome: "Boas Práticas",
        dica: "Guardar uma cópia dos arquivos para não perder.",
        palavra: "SALVAR",
        silabas: ["VAR", "SAL"],
        distratores: ["PA", "GAR"],
        explicacao: "SALVAR o trabalho evita perder tudo se a energia acabar."
      }
    ]
  },
  {
    letra: "M",
    tempo: 45,
    categorias: [
      {
        nome: "Hardware (Peça)",
        dica: "Usado para mover a setinha na tela.",
        palavra: "MOUSE",
        silabas: ["SE", "MOU"],
        distratores: ["TE", "LA"],
        explicacao: "O MOUSE controla o cursor para clicar nos botões da tela."
      },
      {
        nome: "Segurança Online",
        dica: "Programa malicioso que tenta danificar o aparelho.",
        palavra: "MALWARE",
        silabas: ["WARE", "MAL"],
        distratores: ["FO", "TO"],
        explicacao: "MALWARE é o nome geral para programas perigosos, como vírus."
      },
      {
        nome: "Boas Práticas",
        dica: "Recado enviado por texto para outra pessoa.",
        palavra: "MENSAGEM",
        silabas: ["SA", "MEN", "GEM"],
        distratores: ["JO", "GO"],
        explicacao: "Enviar MENSAGEM com respeito evita brigas e cyberbullying."
      }
    ]
  },
  {
    letra: "C",
    tempo: 45,
    categorias: [
      {
        nome: "Hardware (Peça)",
        dica: "Grava vídeos para chamadas online.",
        palavra: "CAMERA",
        silabas: ["ME", "CA", "RA"],
        distratores: ["TE", "LA"],
        explicacao: "A CÂMERA captura imagens, por isso cubra ou desligue quando não usar."
      },
      {
        nome: "Boas Práticas",
        dica: "Enviar um arquivo ou link para amigos.",
        palavra: "COMPARTILHAR",
        silabas: ["TI", "COM", "LHAR", "PAR"],
        distratores: ["A", "PA", "GAR"],
        explicacao: "Antes de COMPARTILHAR algo, confira se a notícia é verdadeira."
      },
      {
        nome: "Segurança Online",
        dica: "Pequenos arquivos que sites guardam no navegador.",
        palavra: "COOKIES",
        silabas: ["KIES", "COO"],
        distratores: ["VI", "RUS"],
        explicacao: "COOKIES guardam suas preferências de navegação nos sites."
      }
    ]
  },
  {
    letra: "P",
    tempo: 40,
    categorias: [
      {
        nome: "Segurança Online",
        dica: "Direito de manter seus dados pessoais longe de estranhos.",
        palavra: "PRIVACIDADE",
        silabas: ["CI", "PRI", "DA", "VA", "DE"],
        distratores: ["PU", "BLI", "CO"],
        explicacao: "PRIVACIDADE significa controlar quem pode ver suas fotos e dados."
      },
      {
        nome: "Hardware (Peça)",
        dica: "Aparelho pequeno usado para guardar e levar arquivos.",
        palavra: "PENDRIVE",
        silabas: ["DRI", "PEN", "VE"],
        distratores: ["MOU", "SE"],
        explicacao: "O PENDRIVE transporta arquivos, mas precisa de antivírus ao conectar."
      },
      {
        nome: "Boas Práticas",
        dica: "Ato de descobrir informações na internet.",
        palavra: "PESQUISAR",
        silabas: ["QUI", "PES", "SAR"],
        distratores: ["CO", "PI", "AR"],
        explicacao: "PESQUISAR em mais de um site confiável ajuda a evitar fake news."
      }
    ]
  },
  {
    letra: "A",
    tempo: 35,
    categorias: [
      {
        nome: "Segurança Online",
        dica: "Programa que protege o aparelho contra invasores.",
        palavra: "ANTIVIRUS",
        silabas: ["VI", "AN", "RUS", "TI"],
        distratores: ["JO", "GO", "RE"],
        explicacao: "O ANTIVÍRUS detecta e bloqueia arquivos perigosos baixados da rede."
      },
      {
        nome: "Boas Práticas",
        dica: "Deixar programas na versão mais nova e segura.",
        palavra: "ATUALIZAR",
        silabas: ["A", "LI", "TU", "ZAR"],
        distratores: ["DE", "LE", "TAR"],
        explicacao: "ATUALIZAR os aplicativos corrige falhas de segurança antigas."
      },
      {
        nome: "Hardware (Peça)",
        dica: "Aparelho que guarda documentos digitais ou fotos.",
        palavra: "ARQUIVO",
        silabas: ["QUI", "AR", "VO"],
        distratores: ["TE", "CLA", "DO"],
        explicacao: "Todo texto, foto ou vídeo salvo no computador é um ARQUIVO."
      }
    ]
  }
];

// Variáveis que controlam o estado atual do jogo
let rodadaAtual = 0;
let pontosTotais = 0;
let tempoRestante = 0;
let temporizador = null;
let tempoInicioJogo = 0;
let palavrasMontadas = ["", "", ""];

// Pontos por acerto e pontuação máxima possível (5 rodadas x 3 palavras x 10 pontos)
const PONTOS_POR_PALAVRA = 10;
const PONTOS_MAXIMOS = RODADAS.length * 3 * PONTOS_POR_PALAVRA;

// Elementos da tela (HTML)
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFeedback = document.getElementById("tela-feedback");
const telaFinal = document.getElementById("tela-final");
const barraStatus = document.getElementById("barra-status");

const textoRodada = document.getElementById("texto-rodada");
const textoLetra = document.getElementById("texto-letra");
const textoTempo = document.getElementById("texto-tempo");
const textoPontos = document.getElementById("texto-pontos");

const listaCategorias = document.getElementById("lista-categorias");
const detalhesFeedback = document.getElementById("detalhes-feedback");
const tituloFeedback = document.getElementById("titulo-feedback");

const pontosFinais = document.getElementById("pontos-finais");
const pontosMaximosEl = document.getElementById("pontos-maximos");
const mensagemFinal = document.getElementById("mensagem-final");

// Botões principais
document.getElementById("btn-iniciar").addEventListener("click", iniciarJogo);
document.getElementById("btn-stop").addEventListener("click", () => finalizarRodada(false));
document.getElementById("btn-proxima").addEventListener("click", avancarRodada);
document.getElementById("btn-jogar-novamente").addEventListener("click", iniciarJogo);
document.getElementById("btn-tema").addEventListener("click", alternarTemaManual);

// Função para embaralhar uma lista de sílabas
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Alterna entre o tema claro e escuro
function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  avisarAlturaPortal();
}

function alternarTemaManual() {
  const atual = document.documentElement.getAttribute("data-theme");
  aplicarTema(atual === "dark" ? "light" : "dark");
}

// Mostra apenas uma tela por vez
function mostrarTela(telaEscolhida) {
  [telaInicio, telaJogo, telaFeedback, telaFinal].forEach((tela) => {
    tela.classList.add("escondido");
  });
  telaEscolhida.classList.remove("escondido");
  avisarAlturaPortal();
}

// Começa uma nova partida do zero
function iniciarJogo() {
  rodadaAtual = 0;
  pontosTotais = 0;
  tempoInicioJogo = Date.now();
  textoPontos.textContent = "0";
  barraStatus.classList.remove("escondido");
  carregarRodada();
}

// Monta a tela da rodada atual com as 3 categorias
function carregarRodada() {
  const dadosRodada = RODADAS[rodadaAtual];
  palavrasMontadas = ["", "", ""];
  tempoRestante = dadosRodada.tempo;

  textoRodada.textContent = `${rodadaAtual + 1} / ${RODADAS.length}`;
  textoLetra.textContent = dadosRodada.letra;
  textoTempo.textContent = `${tempoRestante}s`;

  listaCategorias.innerHTML = "";

  dadosRodada.categorias.forEach((cat, indice) => {
    const card = document.createElement("div");
    card.className = "categoria-card";

    // Junta as sílabas certas com algumas sílabas extras e embaralha
    const todasSilabas = embaralhar([...cat.silabas, ...cat.distratores]);

    card.innerHTML = `
      <div class="categoria-topo">
        <span class="categoria-nome">${indice + 1}. ${cat.nome}</span>
      </div>
      <p class="categoria-dica">Dica: ${cat.dica}</p>
      <div class="visor-palavra">
        <span id="palavra-${indice}" class="palavra-montada">_ _ _</span>
        <button type="button" class="btn-limpar" data-indice="${indice}" aria-label="Limpar palavra ${indice + 1}">Apagar</button>
      </div>
      <div class="silabas-container" id="silabas-${indice}"></div>
    `;

    listaCategorias.appendChild(card);

    // Cria os botões de cada sílaba
    const areaSilabas = card.querySelector(`#silabas-${indice}`);
    todasSilabas.forEach((silaba) => {
      const btnSilaba = document.createElement("button");
      btnSilaba.type = "button";
      btnSilaba.className = "btn-silaba";
      btnSilaba.textContent = silaba;

      btnSilaba.addEventListener("click", () => {
        palavrasMontadas[indice] += silaba;
        document.getElementById(`palavra-${indice}`).textContent = palavrasMontadas[indice];
        btnSilaba.disabled = true;
      });

      areaSilabas.appendChild(btnSilaba);
    });

    // Configura o botão de apagar para recomeçar a palavra daquela categoria
    const btnLimpar = card.querySelector(".btn-limpar");
    btnLimpar.addEventListener("click", () => {
      palavrasMontadas[indice] = "";
      document.getElementById(`palavra-${indice}`).textContent = "_ _ _";
      areaSilabas.querySelectorAll(".btn-silaba").forEach((b) => {
        b.disabled = false;
      });
    });
  });

  mostrarTela(telaJogo);
  iniciarContagemRegressiva();
}

// Controla o relógio da rodada
function iniciarContagemRegressiva() {
  clearInterval(temporizador);
  temporizador = setInterval(() => {
    tempoRestante -= 1;
    textoTempo.textContent = `${tempoRestante}s`;

    if (tempoRestante <= 0) {
      clearInterval(temporizador);
      finalizarRodada(true);
    }
  }, 1000);
}

// Corrige as 3 palavras da rodada e mostra as explicações
function finalizarRodada(tempoEsgotado) {
  clearInterval(temporizador);
  const dadosRodada = RODADAS[rodadaAtual];
  let pontosDaRodada = 0;

  tituloFeedback.textContent = tempoEsgotado
    ? "⏰ Tempo esgotado! Veja o resultado:"
    : "✋ STOP! Veja como você foi:";

  detalhesFeedback.innerHTML = "";

  dadosRodada.categorias.forEach((cat, indice) => {
    const respostaUsuario = palavrasMontadas[indice];
    const acertou = respostaUsuario === cat.palavra;

    if (acertou) {
      pontosDaRodada += PONTOS_POR_PALAVRA;
    }

    const item = document.createElement("div");
    item.className = `item-feedback ${acertou ? "acerto" : "erro"}`;

    const statusTexto = acertou
      ? `✅ Acertou! (+${PONTOS_POR_PALAVRA} pts)`
      : `❌ Você montou: ${respostaUsuario || "(em branco)"} | Correta: ${cat.palavra}`;

    item.innerHTML = `
      <strong>${cat.nome}:</strong> ${statusTexto}
      <p>${cat.explicacao}</p>
    `;

    detalhesFeedback.appendChild(item);
  });

  pontosTotais += pontosDaRodada;
  textoPontos.textContent = String(pontosTotais);

  const btnProxima = document.getElementById("btn-proxima");
  btnProxima.textContent =
    rodadaAtual + 1 < RODADAS.length ? "Próxima Rodada" : "Ver Resultado Final";

  mostrarTela(telaFeedback);
}

// Passa para a próxima rodada ou encerra o jogo
function avancarRodada() {
  rodadaAtual += 1;
  if (rodadaAtual < RODADAS.length) {
    carregarRodada();
  } else {
    encerrarJogo();
  }
}

// Mostra a tela final e envia a pontuação para o portal
function encerrarJogo() {
  barraStatus.classList.add("escondido");
  pontosFinais.textContent = String(pontosTotais);
  pontosMaximosEl.textContent = String(PONTOS_MAXIMOS);

  if (pontosTotais >= 120) {
    mensagemFinal.textContent = "Incrível! Você manda muito bem em Educação Digital e tem raciocínio super rápido!";
  } else if (pontosTotais >= 70) {
    mensagemFinal.textContent = "Muito bom! Você já conhece vários conceitos importantes da internet e do computador.";
  } else {
    mensagemFinal.textContent = "Bom treino! Jogue novamente para fixar ainda mais essas palavras de Educação Digital.";
  }

  mostrarTela(telaFinal);

  const tempoTotalMs = Date.now() - tempoInicioJogo;
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontosTotais,
      maxScore: PONTOS_MAXIMOS,
      timeMs: tempoTotalMs,
      detail: { jogo: "stopando" }
    },
    "*"
  );
}

// ==========================================================
// Comunicação obrigatória com o Portal (Contrato vrgame)
// ==========================================================

function avisarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

// Escuta mensagens enviadas pelo portal (tema e tela cheia)
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    const temaRecebido = dados.theme || dados.value;
    aplicarTema(temaRecebido);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (dados.value && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!dados.value && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    avisarAlturaPortal();
  }
});

// Avisa quando a janela mudar de tamanho
window.addEventListener("resize", avisarAlturaPortal);

// Avisa ao portal que o jogo terminou de carregar
window.addEventListener("DOMContentLoaded", () => {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});