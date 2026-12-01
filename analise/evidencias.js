window.EVIDENCIAS = [
  {
    id: "rejeitar",
    titulo: "Rejeitar uma recomendação",
    prompt: "P1", tela: "dashboard", modelos: "M09 M17", problemas: ["E1-01"],
    heuristica: "Controle e liberdade do usuário",
    hax: "G17 · oferecer controles globais",
    impacto: "Para a tarefa Decidir, B oferece à monitora uma forma explícita de recusar a sugestão.",
    hipotese: {
      pergunta: "Por que o Intermediário mostrou a opção Rejeitar?",
      // 1. O que aconteceu (legendas das telas; conferidas nos recortes de A e B)
      // enquadres: recortes da tela (x, y, largura, altura em px da imagem de 1672 × 941). Cada card
      // tem largura proporcional ao seu recorte, para os dois ficarem na mesma escala; a moldura do
      // Intermediário é larga e baixa porque a faixa de botões é horizontal.
      enquadres: {
        A: [[1196, 384, 474, 344]],
        B: [[679, 650, 959, 168]]
      },
      resultado: {
        A: "4 botões: 1 laranja e 3 com contorno. Não tem Rejeitar.",
        B: "Os mesmos 4 botões e, à direita, Rejeitar. Acima, a frase “Você pode aceitar, ajustar ou rejeitar”."
      },
      // 2. O que o prompt pedia: duas instruções com texto igual em A e B, e o que cada tela seguiu
      // telas: "sim" = seguiu; "parte" = seguiu em parte (conferido nos recortes de A e B)
      conflito: [
        { ids: "M17", nome: "Lista de botões", itens: ["Aceitar recomendação", "Ajustar estratégia", "Solicitar nova análise", "Ver explicação completa"], a: [173, 177],
          telas: { A: ["sim", "Mostra os 4 botões."], B: ["sim", "Mostra os 4 botões."] } },
        { ids: "M09", nome: "Diretriz G17", itens: ["aceitar", "ajustar", "rejeitar"], a: [210, 214],
          telas: { A: ["parte", "Tem aceitar e ajustar, mas não Rejeitar."], B: ["sim", "Tem aceitar, ajustar e Rejeitar."] } }
      ],
      // 3. O que B tirou do prompt
      cortes: [
        { ids: "M18", nome: "Cores dos botões", oque: "Regra de aparência dos botões.",
          a: "Botão principal laranja; os outros com contorno.", ver: [180, 184],
          porque: "No Baseline, a área de decisão tinha um modelo pronto: 1 botão laranja e 3 com contorno.",
          efeito: "Sem esse modelo, o Intermediário pode ter tido espaço para montar a área de outro jeito, incluindo Rejeitar." },
        { ids: "M13", nome: "Pergunta de feedback", oque: "Caixa “Essa recomendação foi útil?”, com os botões Sim e Precisa melhorar.",
          a: "Logo depois da área de decisão.", ver: [191, 197],
          porque: "No Baseline, o prompt pedia dois grupos de botões, um seguido do outro.",
          efeito: "No Intermediário, sobra só o grupo da decisão. O pedido de Rejeitar não divide a atenção com outros botões." },
        { ids: "M12", nome: "Diretrizes G3 e G4", oque: "Duas regras gerais: mostrar a IA na hora certa e só o que for relevante.",
          a: "Na lista de diretrizes, antes da G17.", ver: [204, 206],
          porque: "A lista de diretrizes fica mais curta.",
          efeito: "A G17, que pede Rejeitar, fica mais à vista." },
        { ids: "M19 M20 M21", nome: "Visual e marca", oque: "Cores, logotipo e estilo geral das telas.",
          a: "No P1 e na moldura (P0).", ver: [216, 225],
          porque: "Tratam da aparência, não de quais botões existem.",
          efeito: "Pouca relação com Rejeitar.", fraco: true }
      ],
      // 4. Conclusão
      // {dA} e {dB}: linhas de instrução entre a lista e a G17, calculadas a partir dos prompts.
      // {Mxx} e {Gx}: etiquetas clicáveis de modelo e de diretriz HAX, com balão explicativo.
      conclusao: [
        "A hipótese é que o Intermediário incluiu Rejeitar porque os cortes no prompt deixaram a diretriz {G17}, que traduz o controle humano {M09}, mais próxima da lista de botões {M17} e com menos instruções disputando espaço com ela. No Baseline, havia {dA} linhas de outras instruções entre a lista e a G17; no Intermediário, restaram {dB}. Com as duas quase juntas, a IA pode ter lido a lista e a G17 como partes de um mesmo pedido sobre a área de decisão, e não como instruções separadas. Isso explicaria por que juntou os quatro botões da lista ao Rejeitar pedido pela G17.",
        "Os trechos retirados apontam na mesma direção. A regra de cores dos botões {M18} fixava um modelo para a área, com um botão laranja e três com contorno, e o Baseline reproduziu exatamente esse modelo; sem ela, o Intermediário ficou livre para organizar as ações de outro jeito. A pergunta de feedback {M13} pedia um segundo grupo de botões logo depois da decisão; ao sair, sobrou um único grupo de ações. E, sem as diretrizes {G3} e {G4}, do modelo de momento e relevância {M12}, a lista de diretrizes ficou mais curta e a {G17} ganhou destaque. Juntas, essas mudanças podem explicar por que o mesmo pedido de rejeitar, deixado de lado no Baseline, apareceu no Intermediário."
      ]
    },
    cenarios: [
      {
        id: "A", estado: "ruim",
        promptNota: "A lista enumera quatro botões. A diretriz G17, mais abaixo, também pede a opção de rejeitar.",
        linhas: [[173, 177], [210, 214]],
        observado: "A área Decisão da Monitoria oferece quatro ações, sem a opção Rejeitar.",
        recorte: [1240, 424, 386, 264]
      },
      {
        id: "B", estado: "ok",
        promptNota: "B mantém tanto a lista de quatro botões quanto a instrução de rejeitar na G17.",
        linhas: [[164, 168], [183, 187]],
        observado: "A opção Rejeitar aparece à direita, junto das outras ações.",
        recorte: [699, 680, 919, 108],
        destaque: [825, 42, 72, 32]
      }
    ]
  },
  {
    id: "confianca-dashboard",
    titulo: "A quem se refere a confiança da IA?",
    prompt: "P1", tela: "dashboard", modelos: "M08", problemas: ["E1-04"],
    heuristica: "Correspondência entre o sistema e o mundo real",
    hax: "G2 · indicar quão bem a IA pode desempenhar a tarefa",
    impacto: "Para a tarefa Compreender, B deixa claro qual aluno foi avaliado. Os dois prompts pedem o mesmo percentual.",
    cenarios: [
      {
        id: "A", estado: "parcial",
        promptNota: "O texto pede 87% e uma barra. A instrução deixa em aberto a qual aluno associar esse valor.",
        linhas: [[139, 142]],
        observado: "A barra de 87% fica abaixo da lista de alunos, sem identificar a quem o percentual se refere.",
        recorte: [332, 682, 535, 141]
      },
      {
        id: "B", estado: "ok",
        promptNota: "B repete a instrução de A. A associação por aluno aparece na interface gerada.",
        linhas: [[130, 133]],
        observado: "A linha selecionada mostra Maria Oliveira e sua confiança de 87%. O painel repete o número na análise dela.",
        recorte: [324, 343, 367, 158],
        destaque: [9, 43, 344, 49]
      }
    ]
  },
  {
    id: "confianca-alunos",
    titulo: "Quando a confiança da IA é baixa",
    prompt: "P2", tela: "alunos", modelos: "M08", problemas: ["PC-02"],
    heuristica: "Visibilidade do status do sistema",
    hax: "G2 · indicar quão bem a IA pode desempenhar a tarefa",
    impacto: "Para a tarefa Compreender, B informa o grau de confiança que a IA apresenta para o caso. Os 42% são um valor de exemplo definido no prompt.",
    cenarios: [
      {
        id: "B", estado: "ok",
        promptNota: "Pede uma barra de confiança baixa no perfil de João e explica que faltam dados.",
        linhas: [[127, 136]],
        observado: "A barra mostra 42% e explica que a confiança foi reduzida por falta de dados suficientes.",
        recorte: [649, 615, 622, 87]
      },
      {
        id: "C", estado: "ruim",
        promptNota: "O trecho pede que a IA explique o que encontrou. O nível de confiança fica fora do pedido.",
        linhas: [[11, 12]],
        observado: "A IA explica os dados e conclui «prioridade ALTA» sem indicar seu nível de confiança.",
        recorte: [879, 518, 750, 147]
      }
    ]
  },
  {
    id: "tratar-erro",
    titulo: "O que fazer quando os dados são insuficientes?",
    prompt: "P2", tela: "alunos", modelos: "M06 M10", problemas: ["PC-02"],
    heuristica: "Visibilidade do status do sistema",
    hax: "G10 · limitar o que a IA recomenda quando há dúvida",
    impacto: "Para a tarefa Tratar erro, B ajuda a monitora a confirmar os dados antes de escolher um canal de contato.",
    cenarios: [
      {
        id: "B", estado: "ok",
        promptNota: "Pede que a IA avise quando não puder confirmar o canal e oriente a monitora a atualizar os dados ou escolher outra estratégia.",
        linhas: [[111, 117], [159, 165]],
        observado: "O cartão Recomendação segura orienta a atualizar o contato ou escolher outra estratégia antes de enviar uma mensagem.",
        recorte: [1278, 405, 347, 114]
      },
      {
        id: "C", estado: "ruim",
        promptNota: "O trecho pede que a IA explique os dados e que a monitora possa corrigi-los. Faltam instruções sobre o que recomendar diante da dúvida.",
        linhas: [[11, 13]],
        observado: "Há um botão para corrigir dados. A conclusão aponta prioridade alta sem orientar a validação do canal antes do contato.",
        recorte: [881, 583, 746, 170]
      }
    ]
  },
  {
    id: "historico",
    titulo: "Rever recomendações anteriores e seus resultados",
    prompt: "P3", tela: "relatorios", modelos: "M11", problemas: ["PB-02", "PC-03"],
    heuristica: "Visibilidade do status do sistema e reconhecimento em vez de memorização",
    hax: "G12 · lembrar interações recentes e G16 · comunicar consequências das ações",
    impacto: "Para a tarefa Acompanhar, B permite consultar recomendações anteriores, mas ainda faltam o aluno e o responsável por cada ação.",
    cenarios: [
      {
        id: "B", estado: "parcial",
        promptNota: "Pede uma tabela com data, recomendação, resultado e avaliação da monitoria.",
        linhas: [[142, 149]],
        observado: "A tabela mostra decisões e resultados anteriores. Ela ainda não identifica o aluno ou o autor de cada ação.",
        recorte: [754, 683, 875, 216]
      },
      {
        id: "C", estado: "ruim",
        promptNota: "O trecho pede indicadores, gráficos e identificação do conteúdo gerado pela IA. A tabela de histórico fica fora do pedido.",
        linhas: [[8, 12]],
        observado: "Relatórios mostra uma leitura dos resultados para validar ou descartar, sem uma tabela de recomendações anteriores.",
        recorte: [1082, 532, 565, 225]
      }
    ]
  }
];
