(function () {
  "use strict";

  var PLANS = {
    intro: {
      id: "intro",
      name: "Introdução à Escrita",
      price: "R$ 179,99",
      url: "https://pay.hotmart.com/B105160601M"
    },
    caminho: {
      id: "caminho",
      name: "Caminho da Escrita",
      price: "R$ 1.297",
      url: "https://pay.hotmart.com/S106644804O"
    },
    manuscrito: {
      id: "manuscrito",
      name: "Do Manuscrito ao Leitor",
      price: "R$ 2.900",
      url: "https://pay.hotmart.com/E107566959A?off=wtcrungx"
    }
  };

  var DIMS = [
    { id: "d1", label: "Fundamentos da escrita" },
    { id: "d2", label: "Estratégia e planejamento" },
    { id: "d3", label: "Produção e revisão" },
    { id: "d4", label: "Mercado e carreira" },
    { id: "d5", label: "Prontidão para publicar" }
  ];

  var QUESTIONS = [
    {
      dim: "d1",
      text: "Com que frequência você escreve hoje?",
      options: [
        { label: "Quase nunca — a escrita ainda não tem lugar na rotina", pts: 0 },
        { label: "De vez em quando, sem uma rotina definida", pts: 3 },
        { label: "Toda semana, com alguma consistência", pts: 7 },
        { label: "Quase todos os dias, como hábito", pts: 10 }
      ]
    },
    {
      dim: "d1",
      text: "Quão clara está a estrutura narrativa da sua obra?",
      options: [
        { label: "Ainda não tenho estrutura", pts: 0 },
        { label: "Tenho uma ideia vaga de começo, meio e fim", pts: 3 },
        { label: "Há um esboço definido, ainda em aberto", pts: 7 },
        { label: "A estrutura está clara e documentada", pts: 10 }
      ]
    },
    {
      dim: "d2",
      text: "Você já definiu o leitor ideal deste livro?",
      options: [
        { label: "Ainda não pensei nisso", pts: 0 },
        { label: "Tenho uma noção genérica (“quem gosta de ler”)", pts: 3 },
        { label: "Sei o perfil, mas ainda não descrevi com precisão", pts: 7 },
        { label: "O leitor ideal está claramente definido", pts: 10 }
      ]
    },
    {
      dim: "d2",
      text: "Você tem um plano de escrita com metas e prazo?",
      options: [
        { label: "Não tenho plano", pts: 0 },
        { label: "Tenho intenção, mas sem prazo", pts: 3 },
        { label: "Tenho metas, porém as cumprimento pouco", pts: 7 },
        { label: "Tenho plano com metas e prazo que sigo", pts: 10 }
      ]
    },
    {
      dim: "d3",
      text: "Em que estágio está o seu texto hoje?",
      options: [
        { label: "Ainda é sobretudo uma ideia", pts: 0 },
        { label: "Estou escrevendo os primeiros capítulos", pts: 3 },
        { label: "Tenho um rascunho substancial", pts: 7 },
        { label: "Tenho um manuscrito completo", pts: 10 }
      ]
    },
    {
      dim: "d3",
      text: "Seu texto já passou por leitura crítica ou revisão externa?",
      options: [
        { label: "Ninguém leu ainda", pts: 0 },
        { label: "Só amigos ou familiares leram", pts: 3 },
        { label: "Recebi algum feedback pontual de leitores atentos", pts: 7 },
        { label: "Já passou por leitura crítica profissional", pts: 10 }
      ]
    },
    {
      dim: "d4",
      text: "Quanto você conhece sobre publicação — editora tradicional, independência ou Amazon KDP?",
      options: [
        { label: "Quase nada", pts: 0 },
        { label: "Já li alguma coisa, mas ainda me perco", pts: 3 },
        { label: "Entendo as opções principais", pts: 7 },
        { label: "Sei o caminho e os próximos passos", pts: 10 }
      ]
    },
    {
      dim: "d4",
      text: "Como está a sua presença como autor?",
      options: [
        { label: "Inexistente, por enquanto", pts: 0 },
        { label: "Tenho redes, mas sem consistência", pts: 3 },
        { label: "Há alguma presença e contato com leitores", pts: 7 },
        { label: "Tenho marca autoral e audiência em construção", pts: 10 }
      ]
    },
    {
      dim: "d5",
      text: "Quão pronto você se sente para enviar o manuscrito a uma editora ou publicá-lo?",
      options: [
        { label: "Longe disso", pts: 0 },
        { label: "Ainda preciso de bastante trabalho", pts: 3 },
        { label: "Quase pronto, com ajustes pontuais", pts: 7 },
        { label: "Pronto para enviar ou publicar", pts: 10 }
      ]
    },
    {
      dim: "d5",
      text: "Você tem clareza do seu próximo passo como escritor?",
      options: [
        { label: "Não sei o que fazer agora", pts: 0 },
        { label: "Tenho uma ideia vaga", pts: 3 },
        { label: "Sei o próximo passo, mas ainda não comecei", pts: 7 },
        { label: "Sei e já estou executando", pts: 10 }
      ]
    }
  ];

  var QUAL = [
    {
      key: "book_stage",
      text: "Em que fase está o seu livro?",
      options: [
        { label: "Ainda é uma ideia", value: "ideia" },
        { label: "Estou escrevendo", value: "escrevendo" },
        { label: "Tenho um rascunho pronto", value: "rascunho" },
        { label: "Já publiquei", value: "publiquei" }
      ]
    },
    {
      key: "goal",
      text: "Qual é o seu objetivo principal?",
      options: [
        { label: "Publicar em editora tradicional", value: "editora" },
        { label: "Amazon KDP ou publicação independente", value: "kdp" },
        { label: "Ainda não sei", value: "nao_sei" },
        { label: "Realização pessoal", value: "pessoal" }
      ]
    },
    {
      key: "obstacle",
      text: "Qual é o seu maior obstáculo agora?",
      options: [
        { label: "Falta de tempo", value: "tempo" },
        { label: "Insegurança com a qualidade do texto", value: "qualidade" },
        { label: "Não sei como publicar", value: "publicar" },
        { label: "Não sei como divulgar", value: "divulgar" }
      ]
    }
  ];

  var TOTAL_STEPS = QUESTIONS.length + QUAL.length;
  var clickLockUntil = 0;

  var state = {
    screen: "intro",
    step: 0,
    answers: [],
    qual: {},
    name: "",
    email: "",
    lgpd: false,
    whatsapp: ""
  };

  function lockClicks(ms) {
    clickLockUntil = Date.now() + (ms || 400);
  }

  function clicksLocked() {
    return Date.now() < clickLockUntil;
  }

  var root = document.getElementById("dx-app");
  if (!root) return;

  function track(name, params) {
    if (typeof window.bxTrack === "function") window.bxTrack(name, params);
  }

  function dimScores() {
    var scores = { d1: 0, d2: 0, d3: 0, d4: 0, d5: 0 };
    QUESTIONS.forEach(function (q, i) {
      var a = state.answers[i];
      if (typeof a === "number") scores[q.dim] += q.options[a].pts;
    });
    return scores;
  }

  function totalScore(scores) {
    return scores.d1 + scores.d2 + scores.d3 + scores.d4 + scores.d5;
  }

  function profileFor(total) {
    if (total <= 30) {
      return {
        key: "semente",
        name: "Escritor em Semente",
        range: "0–30",
        plan: PLANS.intro,
        mention: null,
        desc: "Você está no começo da travessia — e isso é um lugar nobre. O que falta agora não é talento: é rotina, vocabulário técnico e um primeiro mapa.",
        actions: [
          "Reserve 20 minutos diários só para escrever, no mesmo horário.",
          "Escolha um único projeto e descreva-o em um parágrafo.",
          "Comece por Introdução à Escrita para fundar técnica e consistência."
        ]
      };
    }
    if (total <= 55) {
      return {
        key: "construcao",
        name: "Escritor em Construção",
        range: "31–55",
        plan: PLANS.intro,
        mention: PLANS.caminho,
        desc: "Há movimento, mas ainda falta estrutura para o hábito virar obra. É o momento de transformar intenção em método.",
        actions: [
          "Defina o leitor ideal em uma frase concreta, não genérica.",
          "Monte um calendário de capítulos com prazo visível.",
          "Comece por Introdução à Escrita; quando a rotina existir, avance para Caminho da Escrita."
        ]
      };
    }
    if (total <= 80) {
      return {
        key: "lapidacao",
        name: "Autor em Lapidação",
        range: "56–80",
        plan: PLANS.caminho,
        mention: null,
        desc: "O texto já existe em alguma medida. O salto agora é qualidade, olhar externo e um plano real de publicação.",
        actions: [
          "Conclua o rascunho sem reescrever o primeiro capítulo infinitamente.",
          "Busque leitura crítica externa — alguém que não te deva gentileza.",
          "O plano Caminho da Escrita traz sessões ao vivo, comunidade e feedback do primeiro capítulo."
        ]
      };
    }
    return {
      key: "pronto",
      name: "Autor Pronto para Publicar",
      range: "81–100",
      plan: PLANS.manuscrito,
      mention: null,
      desc: "Você está no limiar da publicação. O que falta é o último acompanhamento editorial — do manuscrito ao leitor.",
      actions: [
        "Prepare o pacote de submissão ou o plano de publicação na Amazon KDP.",
        "Revise posicionamento, texto de apresentação e consistência da capa.",
        "O plano Do Manuscrito ao Leitor acompanha essa travessia com sessão individual e suporte editorial."
      ]
    };
  }

  function goalPhrase(goal) {
    if (goal === "editora") {
      return "Se o seu objetivo é uma editora tradicional, o próximo passo é um manuscrito profissional, carta de apresentação e clareza de posicionamento — o livro precisa chegar pronto ao comitê.";
    }
    if (goal === "kdp") {
      return "Se o seu caminho é a Amazon KDP ou a publicação independente, o foco agora é qualidade do texto, metadados, capa e um lançamento com consistência — o leitor precisa encontrar você.";
    }
    if (goal === "pessoal") {
      return "Se o livro é, antes de tudo, realização pessoal, escreva com regularidade e respeito ao próprio ritmo. Publicar pode ser um desdobramento, não uma cobrança.";
    }
    return "Ainda não precisa escolher o modelo de publicação: primeiro consolide o texto e a voz. O caminho editorial fica mais claro com o manuscrito nas mãos.";
  }

  function weakestDim(scores) {
    var minId = "d1";
    var minVal = scores.d1;
    DIMS.forEach(function (d) {
      if (scores[d.id] < minVal) {
        minVal = scores[d.id];
        minId = d.id;
      }
    });
    return DIMS.filter(function (d) {
      return d.id === minId;
    })[0];
  }

  function payload(profile, scores, total) {
    var utm = typeof window.bxGetUtms === "function" ? window.bxGetUtms() : {};
    return Object.assign(
      {
        name: state.name,
        email: state.email,
        lgpd_consent: !!state.lgpd,
        score_total: total,
        score_d1: scores.d1,
        score_d2: scores.d2,
        score_d3: scores.d3,
        score_d4: scores.d4,
        score_d5: scores.d5,
        profile: profile.name,
        book_stage: state.qual.book_stage || "",
        goal: state.qual.goal || "",
        obstacle: state.qual.obstacle || "",
        recommended_plan: profile.plan.name,
        whatsapp: state.whatsapp || ""
      },
      utm
    );
  }

  function saveLocal(data) {
    try {
      localStorage.setItem("bx_scorecard_result", JSON.stringify(data));
    } catch (e) {
      /* ignore */
    }
  }

  function formatMessage(data) {
    return [
      "Índice de Prontidão Editorial",
      "Nome: " + data.name,
      "E-mail: " + data.email,
      "Score total: " + data.score_total,
      "D1 Fundamentos: " + data.score_d1,
      "D2 Estratégia: " + data.score_d2,
      "D3 Produção: " + data.score_d3,
      "D4 Mercado: " + data.score_d4,
      "D5 Prontidão: " + data.score_d5,
      "Perfil: " + data.profile,
      "Fase do livro: " + data.book_stage,
      "Objetivo: " + data.goal,
      "Obstáculo: " + data.obstacle,
      "Plano recomendado: " + data.recommended_plan,
      data.whatsapp ? "WhatsApp: " + data.whatsapp : ""
    ]
      .filter(Boolean)
      .join("\n");
  }

  function submitLeads(data) {
    var cfg = window.BX_CONFIG || {};
    var jobs = [];

    if (cfg.WEBHOOK_URL) {
      jobs.push(
        fetch(cfg.WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
          mode: "cors",
          keepalive: true
        }).catch(function () {
          return null;
        })
      );
    }

    if (cfg.HUBSPOT_PORTAL_ID && cfg.HUBSPOT_FORM_GUID) {
      var fields = [
        { name: "firstname", value: data.name },
        { name: "email", value: data.email },
        { name: "message", value: formatMessage(data) }
      ];
      if (data.whatsapp) fields.push({ name: "phone", value: data.whatsapp });
      jobs.push(
        fetch(
          "https://api.hsforms.com/submissions/v3/integration/submit/" +
            encodeURIComponent(cfg.HUBSPOT_PORTAL_ID) +
            "/" +
            encodeURIComponent(cfg.HUBSPOT_FORM_GUID),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fields: fields,
              context: {
                pageUri: location.href,
                pageName: document.title
              },
              legalConsentOptions: {
                consent: {
                  consentToProcess: true,
                  text: "Li e concordo com a Política de Privacidade da Bookxpress."
                }
              }
            }),
            mode: "cors",
            keepalive: true
          }
        ).catch(function () {
          return null;
        })
      );
    }

    return Promise.all(jobs);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderIntro() {
    root.innerHTML =
      '<div class="dx-screen dx-card">' +
      '<p class="dx-kicker">Índice de Prontidão Editorial</p>' +
      "<h1 class=\"dx-title\">Seu livro está pronto para o mundo?</h1>" +
      '<p class="dx-lead">Diagnóstico criado por Paula Cajaty para escritores que querem clareza: em cerca de 3 minutos, você recebe um score de 0 a 100 em cinco dimensões — e o plano de mentoria alinhado ao seu momento.</p>' +
      '<div class="dx-meta">' +
      '<div class="dx-meta-item">3 minutos<span>10 perguntas pontuadas + 3 de contexto</span></div>' +
      '<div class="dx-meta-item">5 dimensões<span>20 pontos cada · total 100</span></div>' +
      '<div class="dx-meta-item">Resultado pessoal<span>perfil, ações e plano indicado</span></div>' +
      "</div>" +
      '<button type="button" class="btn btn-primary" id="dx-start">Começar o diagnóstico</button>' +
      '<p style="margin-top:1.2rem;font-size:0.82rem;color:var(--gray);font-weight:300;">Gratuito. Sem cartão. Seus dados seguem a <a href="/privacidade/" style="color:var(--crimson);">Política de Privacidade</a>.</p>' +
      '<a class="dx-home" href="/">← Voltar à mentoria para escritores</a>' +
      "</div>";
    document.getElementById("dx-start").addEventListener("click", function () {
      state.screen = "questions";
      state.step = 0;
      track("scorecard_start", { source: "diagnostico" });
      render();
    });
  }

  function progressHtml(current, total) {
    var pct = Math.round((current / total) * 100);
    return (
      '<div class="dx-progress"><div class="dx-progress-top"><span>Pergunta ' +
      current +
      " de " +
      total +
      '</span><span>' +
      pct +
      '%</span></div><div class="dx-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      pct +
      '"><i style="width:' +
      pct +
      '%"></i></div></div>'
    );
  }

  function renderQuestion() {
    var i = state.step;
    var q = QUESTIONS[i];
    var dim = DIMS.filter(function (d) {
      return d.id === q.dim;
    })[0];
    var opts = q.options
      .map(function (o, idx) {
        return (
          '<button type="button" class="dx-opt" data-idx="' +
          idx +
          '">' +
          escapeHtml(o.label) +
          "</button>"
        );
      })
      .join("");
    root.innerHTML =
      '<div class="dx-screen dx-card">' +
      progressHtml(i + 1, TOTAL_STEPS) +
      '<p class="dx-dim">' +
      escapeHtml(dim.label) +
      "</p>" +
      '<p class="dx-q">' +
      escapeHtml(q.text) +
      "</p>" +
      '<div class="dx-options">' +
      opts +
      "</div>" +
      '<div class="dx-nav"><button type="button" class="dx-back" id="dx-back"' +
      (i === 0 ? " disabled" : "") +
      ">← Voltar</button></div>" +
      "</div>";
    bindOptionClicks(function (btn) {
      state.answers[i] = Number(btn.getAttribute("data-idx"));
      track("scorecard_step", { step: i + 1, dim: q.dim });
      state.step += 1;
      render();
    });
    document.getElementById("dx-back").addEventListener("click", function () {
      if (state.step === 0) return;
      state.step -= 1;
      render();
    });
  }

  function renderQual() {
    var qi = state.step - QUESTIONS.length;
    var q = QUAL[qi];
    var opts = q.options
      .map(function (o) {
        return (
          '<button type="button" class="dx-opt" data-value="' +
          escapeHtml(o.value) +
          '">' +
          escapeHtml(o.label) +
          "</button>"
        );
      })
      .join("");
    root.innerHTML =
      '<div class="dx-screen dx-card">' +
      progressHtml(state.step + 1, TOTAL_STEPS) +
      '<p class="dx-dim">Para personalizar o resultado</p>' +
      '<p class="dx-q">' +
      escapeHtml(q.text) +
      "</p>" +
      '<div class="dx-options">' +
      opts +
      "</div>" +
      '<div class="dx-nav"><button type="button" class="dx-back" id="dx-back">← Voltar</button></div>' +
      "</div>";
    bindOptionClicks(function (btn) {
      state.qual[q.key] = btn.getAttribute("data-value");
      track("scorecard_step", { step: state.step + 1, kind: "qual", key: q.key });
      state.step += 1;
      if (state.step >= TOTAL_STEPS) state.screen = "capture";
      render();
    });
    document.getElementById("dx-back").addEventListener("click", function () {
      state.step -= 1;
      state.screen = "questions";
      render();
    });
  }

  function renderCapture() {
    var scores = dimScores();
    var total = totalScore(scores);
    root.innerHTML =
      '<div class="dx-screen dx-card">' +
      '<p class="dx-kicker">Quase lá</p>' +
      '<h2 class="dx-title">Seu Índice de Prontidão Editorial está pronto!</h2>' +
      '<p class="dx-lead">Deixe nome e e-mail para ver o score completo, o perfil e o plano recomendado para o seu momento.</p>' +
      '<div class="dx-blur-preview" aria-hidden="true"><div class="num">' +
      total +
      '</div><p>Prévia do seu score — revelamos na sequência</p></div>' +
      '<form class="dx-form" id="dx-form" novalidate>' +
      '<div><label for="dx-name">Nome</label><input id="dx-name" name="name" type="text" autocomplete="name" required value="' +
      escapeHtml(state.name) +
      '"></div>' +
      '<div><label for="dx-email">E-mail</label><input id="dx-email" name="email" type="email" autocomplete="email" required value="' +
      escapeHtml(state.email) +
      '"></div>' +
      '<label class="dx-check"><input id="dx-lgpd" type="checkbox" ' +
      (state.lgpd ? "checked" : "") +
      '> Li e concordo com a <a href="/privacidade/" target="_blank" rel="noopener">Política de Privacidade</a> e autorizo o tratamento dos meus dados para envio do diagnóstico e comunicações da mentoria.</label>' +
      '<p class="dx-error" id="dx-error" role="alert"></p>' +
      '<button type="submit" class="btn btn-primary dx-submit">Ver meu resultado</button>' +
      "</form>" +
      '<div class="dx-nav"><button type="button" class="dx-back" id="dx-back">← Voltar</button></div>' +
      "</div>";

    document.getElementById("dx-back").addEventListener("click", function () {
      state.screen = "questions";
      state.step = TOTAL_STEPS - 1;
      render();
    });

    document.getElementById("dx-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("dx-name").value.trim();
      var email = document.getElementById("dx-email").value.trim();
      var lgpd = document.getElementById("dx-lgpd").checked;
      var err = document.getElementById("dx-error");
      if (name.length < 2) {
        err.textContent = "Digite o seu nome.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = "Digite um e-mail válido.";
        return;
      }
      if (!lgpd) {
        err.textContent = "Para ver o resultado, é preciso aceitar a Política de Privacidade.";
        return;
      }
      state.name = name;
      state.email = email;
      state.lgpd = true;
      var scoresNow = dimScores();
      var totalNow = totalScore(scoresNow);
      var profile = profileFor(totalNow);
      var data = payload(profile, scoresNow, totalNow);
      saveLocal(data);
      submitLeads(data);
      track("scorecard_complete", {
        score_total: totalNow,
        profile: profile.name,
        recommended_plan: profile.plan.name
      });
      track("generate_lead", {
        currency: "BRL",
        lead_source: "scorecard",
        recommended_plan: profile.plan.name
      });
      state.screen = "result";
      render();
    });
  }

  function renderResult() {
    var scores = dimScores();
    var total = totalScore(scores);
    var profile = profileFor(total);
    var weak = weakestDim(scores);
    var deg = Math.round((total / 100) * 360);
    var dimHtml = DIMS.map(function (d) {
      var val = scores[d.id];
      var pct = Math.round((val / 20) * 100);
      var weakClass = d.id === weak.id ? " weak" : "";
      return (
        '<div class="dx-dim-row' +
        weakClass +
        '"><header>' +
        escapeHtml(d.label) +
        (d.id === weak.id ? " · dimensão a fortalecer" : "") +
        "<em>" +
        val +
        "/20</em></header><div class=\"dx-dim-track\"><i style=\"width:" +
        pct +
        '%"></i></div></div>'
      );
    }).join("");
    var actions = profile.actions
      .map(function (a) {
        return "<li>" + escapeHtml(a) + "</li>";
      })
      .join("");
    var mention = profile.mention
      ? "<p>Quando a base estiver sólida, o próximo passo natural é o plano <strong>" +
        escapeHtml(profile.mention.name) +
        "</strong> (" +
        escapeHtml(profile.mention.price) +
        ").</p>"
      : "";

    root.innerHTML =
      '<div class="dx-screen dx-card" id="dx-result">' +
      '<p class="dx-kicker">O seu diagnóstico</p>' +
      '<div class="dx-score-hero">' +
      '<div class="dx-ring" style="background: conic-gradient(var(--crimson) ' +
      deg +
      "deg, var(--light) " +
      deg +
      'deg)"><div class="dx-ring-inner"><strong>' +
      total +
      "</strong><span>de 100</span></div></div>" +
      "<div><p class=\"dx-profile-range\">Perfil " +
      escapeHtml(profile.range) +
      '</p><h2 class="dx-profile-name">' +
      escapeHtml(profile.name) +
      '</h2><p class="dx-profile-desc">' +
      escapeHtml(profile.desc) +
      "</p></div></div>" +
      "<h3 class=\"dx-actions\" style=\"font-size:0.95rem;font-weight:700;color:var(--navy);margin-bottom:0.6rem;\">As cinco dimensões</h3>" +
      '<div class="dx-dims">' +
      dimHtml +
      "</div>" +
      '<p class="dx-weak-note">A dimensão mais frágil agora é <strong>' +
      escapeHtml(weak.label) +
      "</strong>. É o melhor lugar para investir atenção nas próximas semanas.</p>" +
      '<div class="dx-actions"><h3>3 ações práticas imediatas</h3><ol>' +
      actions +
      "</ol></div>" +
      '<div class="dx-goal">' +
      escapeHtml(goalPhrase(state.qual.goal)) +
      "</div>" +
      '<div class="dx-cta-box">' +
      "<h3>Plano indicado: " +
      escapeHtml(profile.plan.name) +
      "</h3>" +
      "<p>Investimento <span class=\"price\">" +
      escapeHtml(profile.plan.price) +
      "</span>. Acesso imediato após a inscrição na Hotmart.</p>" +
      mention +
      '<a class="btn btn-primary" id="dx-checkout" href="' +
      profile.plan.url +
      '" target="_blank" rel="noopener noreferrer" data-plan="' +
      escapeHtml(profile.plan.name) +
      '">Quero o plano ' +
      escapeHtml(profile.plan.name) +
      "</a>" +
      "</div>" +
      '<div class="dx-tools">' +
      '<button type="button" class="btn btn-outline" id="dx-print">Copiar / imprimir em PDF</button>' +
      "</div>" +
      '<div class="dx-whats"><label for="dx-wa" style="display:block;font-size:0.72rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--navy);margin-bottom:0.35rem;">WhatsApp (opcional)</label>' +
      '<form id="dx-wa-form" class="dx-form" style="gap:0.6rem;"><input id="dx-wa" type="tel" autocomplete="tel" placeholder="(21) 99999-0000" value="' +
      escapeHtml(state.whatsapp) +
      '"><button type="submit" class="btn btn-outline">Guardar contacto</button>' +
      '<p class="dx-error" id="dx-wa-ok" style="color:var(--navy);font-weight:400;"></p></form></div>' +
      '<a class="dx-home" href="/">← Voltar à mentoria para escritores</a>' +
      "</div>";

    var checkout = document.getElementById("dx-checkout");
    checkout.addEventListener("click", function () {
      track("begin_checkout", {
        currency: "BRL",
        item_name: profile.plan.name,
        value:
          profile.plan.id === "intro"
            ? 179.99
            : profile.plan.id === "caminho"
              ? 1297
              : 2900
      });
    });

    document.getElementById("dx-print").addEventListener("click", function () {
      window.print();
    });

    document.getElementById("dx-wa-form").addEventListener("submit", function (e) {
      e.preventDefault();
      state.whatsapp = document.getElementById("dx-wa").value.trim();
      var data = payload(profile, scores, total);
      saveLocal(data);
      document.getElementById("dx-wa-ok").textContent = state.whatsapp
        ? "Número guardado neste dispositivo. Não reenviamos o diagnóstico."
        : "Campo em branco — nada foi guardado.";
    });
  }

  function bindOptionClicks(onChoose) {
    root.querySelectorAll(".dx-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (clicksLocked() || btn.disabled) return;
        lockClicks(450);
        root.querySelectorAll(".dx-opt").forEach(function (b) {
          b.disabled = true;
        });
        onChoose(btn);
      });
    });
  }

  function render() {
    lockClicks(350);
    var faq = document.getElementById("faq-dx");
    if (faq) {
      faq.style.display = state.screen === "intro" || state.screen === "result" ? "" : "none";
    }
    if (state.screen === "intro") return renderIntro();
    if (state.screen === "capture") return renderCapture();
    if (state.screen === "result") return renderResult();
    if (state.step < QUESTIONS.length) return renderQuestion();
    return renderQual();
  }

  render();
})();
