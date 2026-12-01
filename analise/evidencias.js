window.EVIDENCIAS = [
  {
    id: "rejeitar",
    titulo: "Rejeitar uma recomendação",
    prompt: "P1", tela: "dashboard", modelos: "M09 M17", problemas: ["E1-01"],
    heuristica: "Controle e liberdade do usuário",
    hax: "G17 · oferecer controles globais",
    impacto: "Para a tarefa Decidir, B oferece à monitora uma forma explícita de recusar a sugestão.",
    hipotese: {
      pergunta: "Por que B mostrou a opção Rejeitar?",
      // 1. O que aconteceu (legendas das telas; conferidas nos recortes de A e B)
      resultado: {
        A: "4 botões: 1 laranja e 3 com contorno. Não tem Rejeitar.",
        B: "Os mesmos 4 botões e, à direita, Rejeitar. Acima, a frase “Você pode aceitar, ajustar ou rejeitar”."
      },
      // 2. O que o prompt pedia: duas instruções iguais em A e B
      conflito: [
        { ids: "M17", nome: "Lista de botões", itens: ["Aceitar recomendação", "Ajustar estratégia", "Solicitar nova análise", "Ver explicação completa"], rejeitar: false, a: [173, 177] },
        { ids: "M09", nome: "Diretriz G17", itens: ["aceitar", "ajustar", "rejeitar"], rejeitar: true, a: [210, 214] }
      ],
      conflitoNota: "As duas estão em A e em B, sem mudança. A seguiu só a lista. B seguiu as duas.",
      // 3. O que B tirou do prompt
      cortes: [
        { ids: "M18", nome: "Cores dos botões", oque: "Regra de aparência dos botões.",
          a: "Botão principal laranja; os outros com contorno.", ver: [180, 184],
          porque: "Em A, a área de decisão tinha um modelo pronto: 1 botão laranja e 3 com contorno.",
          efeito: "Sem esse modelo, B pode ter tido espaço para montar a área de outro jeito, incluindo Rejeitar." },
        { ids: "M13", nome: "Pergunta de feedback", oque: "Caixa “Essa recomendação foi útil?”, com os botões Sim e Precisa melhorar.",
          a: "Logo depois da área de decisão.", ver: [191, 197],
          porque: "Em A, o prompt pedia dois grupos de botões, um seguido do outro.",
          efeito: "Em B, sobra só o grupo da decisão. O pedido de Rejeitar não divide a atenção com outros botões." },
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
      conclusao: ["B tirou 3 trechos que ficavam entre a lista de botões e a G17.", "As duas instruções ficaram mais próximas no prompt.", "B incluiu Rejeitar."],
      limite: "É uma hipótese, não uma prova. Os trechos foram tirados juntos, então não dá para saber qual pesou mais. A IA também pode gerar telas diferentes a partir do mesmo prompt."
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
