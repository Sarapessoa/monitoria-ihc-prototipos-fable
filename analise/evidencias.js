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
      // 1. O que aconteceu (legendas conferidas nos recortes das telas)
      // enquadres: recortes da tela (x, y, largura, altura em px da imagem de 1672 × 941). Cada card
      // tem largura proporcional ao seu recorte, para os dois ficarem na mesma escala.
      enquadres: {
        A: [[1196, 384, 474, 344]],
        B: [[679, 650, 959, 168]]
      },
      resultado: {
        A: "4 botões: 1 laranja e 3 com contorno. Não tem Rejeitar.",
        B: "Os mesmos 4 botões e, à direita, Rejeitar. Acima, a frase “Você pode aceitar, ajustar ou rejeitar”."
      },
      // 2. Instruções presentes nos dois prompts e o que cada tela seguiu.
      // trechos: linhas no prompt de cada cenário; telas: "sim" = seguiu, "parte" = seguiu em parte
      comum: [
        { ids: "M17", nome: "Lista de botões", itens: ["Aceitar recomendação", "Ajustar estratégia", "Solicitar nova análise", "Ver explicação completa"],
          trechos: { A: [173, 177], B: [164, 168] },
          telas: { A: ["sim", "Mostra os 4 botões."], B: ["sim", "Mostra os 4 botões."] } },
        { ids: "M09", nome: "Diretriz G17", itens: ["aceitar", "ajustar", "rejeitar"],
          trechos: { A: [210, 214], B: [183, 187] },
          telas: { A: ["parte", "Tem aceitar e ajustar, mas não Rejeitar."], B: ["sim", "Tem aceitar, ajustar e Rejeitar."] } }
      ],
      // 3. O que existe só no prompt mais completo (cen) e falta no outro; trecho na numeração de cen
      so: { cen: "A", outro: "B", itens: [
        { ids: "M18", nome: "Cores dos botões", oque: "Regra de aparência dos botões.",
          tem: "Botão principal laranja; os outros com contorno.", trecho: [180, 184],
          porque: "No Baseline, a área de decisão tinha um modelo pronto: 1 botão laranja e 3 com contorno.",
          efeito: "Sem esse modelo, o Intermediário pode ter tido espaço para montar a área de outro jeito, incluindo Rejeitar." },
        { ids: "M13", nome: "Pergunta de feedback", oque: "Caixa “Essa recomendação foi útil?”, com os botões Sim e Precisa melhorar.",
          tem: "Logo depois da área de decisão.", trecho: [191, 197],
          porque: "No Baseline, o prompt pedia dois grupos de botões, um seguido do outro.",
          efeito: "No Intermediário, sobra só o grupo da decisão. O pedido de Rejeitar não divide a atenção com outros botões." },
        { ids: "M12", nome: "Diretrizes G3 e G4", oque: "Duas regras gerais: mostrar a IA na hora certa e só o que for relevante.",
          tem: "Na lista de diretrizes, antes da G17.", trecho: [204, 206],
          porque: "A lista de diretrizes fica mais curta.",
          efeito: "A G17, que pede Rejeitar, fica mais à vista." },
        { ids: "M19 M20 M21", nome: "Visual e marca", oque: "Cores, logotipo e estilo geral das telas.",
          tem: "No P1 e na moldura (P0).", trecho: [216, 225],
          porque: "Tratam da aparência, não de quais botões existem.",
          efeito: "Pouca relação com Rejeitar.", fraco: true }
      ] },
      // 4. Conclusão. {dA} e {dB}: linhas de instrução entre os dois primeiros itens de "comum",
      // calculadas a partir dos prompts. {Mxx} e {Gx}: etiquetas clicáveis de modelo e de diretriz HAX.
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
    hipotese: {
      pergunta: "Por que o Intermediário ligou a confiança a cada aluno?",
      enquadres: {
        A: [[292, 642, 615, 221]],
        B: [[284, 303, 447, 238]]
      },
      resultado: {
        A: "Uma barra de 87% abaixo da lista, com o título “Confiança da IA na análise”. Não diz a qual aluno se refere.",
        B: "A confiança aparece em cada aluno da lista: 87% para Maria Oliveira, 82% para Carlos e assim por diante."
      },
      comum: [
        { ids: "M17", nome: "Lista de alunos priorizados", itens: ["lista de estudantes priorizados pela IA", "exemplo: Maria Oliveira"],
          trechos: { A: [117, 130], B: [108, 121] },
          telas: { A: ["sim", "Mostra a lista, com Maria Oliveira."], B: ["sim", "Mostra a lista, com Maria Oliveira em destaque."] } },
        { ids: "M08", nome: "Confiança da IA", itens: ["Confiança da IA: 87%", "barra de progresso simples"],
          trechos: { A: [137, 142], B: [128, 133] },
          telas: { A: ["sim", "Barra de 87% para a análise em geral, abaixo da lista."], B: ["sim", "87% na linha de Maria e um valor em cada aluno."] } }
      ],
      so: { cen: "A", outro: "B", itens: [
        { ids: "M19", nome: "Aparência dos cards", oque: "Fundo branco, bordas arredondadas, sombra leve e detalhes em laranja.",
          tem: "Logo antes da área com a lista de alunos.", trecho: [100, 107],
          porque: "É o único trecho retirado perto da lista e da confiança.",
          efeito: "Trata só da aparência dos cards de indicadores; pouca relação com onde a confiança aparece.", fraco: true },
        { ids: "M18 M13 M12", nome: "Cortes da área de decisão", oque: "Cores dos botões, pergunta de feedback e diretrizes G3 e G4.",
          tem: "Bem depois do trecho da confiança.", trecho: [180, 206],
          porque: "Tratam de botões e de regras gerais da IA, não da lista de alunos.",
          efeito: "Pouca relação com a confiança.", fraco: true },
        { ids: "M19 M21", nome: "Estilo visual", oque: "Design system e estilo geral do conteúdo.",
          tem: "No fim do prompt, depois das diretrizes.", trecho: [216, 225],
          porque: "Tratam da aparência, não de quais dados aparecem.",
          efeito: "Pouca relação com a confiança.", fraco: true }
      ] },
      conclusao: [
        "A hipótese é que a diferença venha da própria instrução de confiança {M08}, e não dos cortes. O pedido “Confiança da IA: 87%” vem logo depois do exemplo de Maria Oliveira, dentro da lista de alunos {M17}, mas não diz se o valor é dela, de cada aluno ou da análise como um todo. Esse trecho é idêntico nos dois prompts, e nenhum dos trechos retirados no Intermediário trata da lista ou da confiança: o mais próximo descreve só a aparência dos cards de indicadores {M19}.",
        "Com uma instrução aberta, cada geração escolheu uma leitura. O Baseline tratou os 87% como uma confiança geral e pôs a barra abaixo da lista, sem dizer de quem é. O Intermediário tratou o valor como um dado do aluno: mostrou 87% na linha de Maria e criou um valor para cada colega, o que torna a confiança compreensível, como pede a diretriz {G2}. Como esse resultado não está garantido pelo texto, ele pode não se repetir em outra geração; dizer no prompt que a confiança é de cada aluno tornaria a leitura do Intermediário a esperada."
      ]
    },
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
    hipotese: {
      pergunta: "Por que o Mínimo não mostrou a confiança da IA?",
      enquadres: {
        B: [[609, 575, 702, 167]],
        C: [[839, 478, 830, 227]]
      },
      resultado: {
        B: "Barra “Nível de confiança da IA” em 42%, com a frase “Confiança reduzida devido à ausência de dados suficientes”.",
        C: "A IA explica cada dado e conclui “prioridade ALTA”, sem dizer o quanto confia nessa conclusão."
      },
      comum: [
        { ids: "M05", nome: "Problemas nos dados de contato", itens: ["e-mail institucional não ativado", "telefone a confirmar"],
          trechos: { B: [96, 103], C: [11, 11] },
          telas: { B: ["sim", "Mostra os problemas no perfil de João e no alerta da IA."], C: ["sim", "Lista os problemas em “Situação de cadastro e contato”."] } },
        { ids: "M07", nome: "Explicar o que a IA analisou", itens: ["histórico de comunicação", "dados cadastrais", "tentativas anteriores", "status de acesso ao AVA"],
          trechos: { B: [139, 151], C: [12, 12] },
          telas: { B: ["sim", "Cartão “Por que a IA sinalizou este problema?” com as quatro fontes."], C: ["sim", "Quadro “O que a IA identificou e por quê” com as quatro fontes."] } }
      ],
      so: { cen: "B", outro: "C", itens: [
        { ids: "M08", nome: "Nível de confiança", oque: "Mostrar quanto a IA confia na própria análise.",
          tem: "42%, barra de confiança baixa e o motivo: faltam dados.", trecho: [125, 136],
          porque: "É o único pedido para mostrar a confiança da IA nesta tela, com valor, barra e motivo.",
          efeito: "Sem ele, o Mínimo explica os dados, mas chega a “prioridade ALTA” sem dizer o quanto essa conclusão é segura." },
        { ids: "M06 M10", nome: "Alerta de inconsistência", oque: "Cartão em que a IA avisa que não conseguiu confirmar o melhor canal de contato.",
          tem: "“A IA encontrou uma inconsistência”, com os fatores encontrados.", trecho: [106, 122],
          porque: "Faz a IA admitir uma limitação da própria análise antes de recomendar.",
          efeito: "No Mínimo, os mesmos problemas aparecem como dados, mas não como um limite da análise." }
      ] },
      conclusao: [
        "A hipótese é direta: o Mínimo não mostrou a confiança porque o prompt dele não pede isso. O nível de confiança {M08} ficou fora dos sete modelos essenciais que formam o Mínimo, junto com os cenários humano-IA {M06} e a correção e cautela {M10}, que também tratam da incerteza da IA; com eles saíram o valor de 42%, a barra e a frase que explica a baixa confiança. O que o Mínimo manteve foi a explicação da IA {M07}, e ela aparece completa na tela: as quatro fontes analisadas e uma conclusão.",
        "Isso mostra que explicar não é o mesmo que indicar confiança. No Intermediário, a IA diz o que analisou e também o quanto confia: 42%, por falta de dados, o que ajuda a monitora a tratar a recomendação com cautela, como pede a diretriz {G2}. No Mínimo, a mesma explicação termina em “prioridade ALTA” sem nenhuma indicação de quanto a IA confia nisso, embora nenhum canal de contato esteja validado. Sem um pedido explícito, a IA não passou a mostrar a própria incerteza."
      ]
    },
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
    hipotese: {
      pergunta: "Por que o Mínimo não orientou a validar os dados antes do contato?",
      enquadres: {
        B: [[1238, 365, 427, 194]],
        C: [[841, 543, 826, 250]]
      },
      resultado: {
        B: "Cartão “Recomendação segura”: atualizar os dados de contato ou escolher outra estratégia antes de enviar uma comunicação automática.",
        C: "Tem o botão “Corrigir dados”, mas a conclusão vai direto a “prioridade ALTA”, sem orientar a validar o canal antes do contato."
      },
      comum: [
        { ids: "M05", nome: "Problemas nos dados de contato", itens: ["e-mail institucional não ativado", "telefone a confirmar"],
          trechos: { B: [96, 103], C: [11, 11] },
          telas: { B: ["sim", "Mostra os problemas no perfil de João e no alerta da IA."], C: ["sim", "Lista os problemas em “Situação de cadastro e contato”."] } },
        { ids: "M09", nome: "Corrigir os dados", itens: ["corrigir ou atualizar os dados", "rejeitar", "intervir manualmente"],
          trechos: { B: [171, 177], C: [13, 13] },
          telas: { B: ["sim", "Botão “Atualizar dados cadastrais” na decisão."], C: ["sim", "Botão “Corrigir dados” na decisão."] } }
      ],
      so: { cen: "B", outro: "C", itens: [
        { ids: "M10", nome: "Recomendação segura", oque: "O que a IA deve recomendar quando não confia nos dados.",
          tem: "“Atualize os dados de contato ou escolha uma nova estratégia antes de enviar…” e o aviso de que aguarda validação humana.", trecho: [159, 165],
          porque: "Diz à IA para não recomendar o contato enquanto o canal não for confirmado.",
          efeito: "Sem ele, o Mínimo oferece a correção só como um botão; a conclusão da IA não diz que ela deve vir antes do contato." },
        { ids: "M06 M10", nome: "Alerta de inconsistência", oque: "Cartão em que a IA avisa que não conseguiu confirmar o melhor canal de contato.",
          tem: "“Não foi possível confirmar com segurança o melhor canal de comunicação.”", trecho: [106, 116],
          porque: "Faz a IA tratar os problemas de contato como um impedimento para recomendar.",
          efeito: "No Mínimo, os problemas aparecem como dados, e a IA segue para a conclusão sem tratá-los como impedimento." },
        { ids: "M10", nome: "Diretrizes G9 e G10", oque: "Facilitar a correção e limitar o que a IA faz quando há dúvida.",
          tem: "“IA informa quando não possui dados suficientes.”", trecho: [200, 204],
          porque: "Reforçam, como regra geral, o comportamento pedido nos cartões.",
          efeito: "O Mínimo não cita nenhuma diretriz; restou só o pedido de que a monitora possa corrigir." }
      ] },
      conclusao: [
        "A hipótese é que o Mínimo não orientou a validação porque o prompt dele pede a correção, mas não diz o que fazer quando há dúvida. O controle humano {M09} está nos dois prompts, e por isso as duas telas têm um botão para corrigir os dados. O que só o Intermediário tem é a parte de correção e cautela {M10}: o alerta em que a IA admite não ter confirmado o canal e o cartão “Recomendação segura”, que manda atualizar os dados ou mudar de estratégia antes de enviar qualquer mensagem.",
        "Sem essas instruções, o Mínimo trata os problemas de contato apenas como dados a explicar. A IA lista o e-mail não ativado e o telefone sem confirmação, mas segue direto para “prioridade ALTA”, sem ligar esses problemas à próxima ação. A correção existe como botão, mas a IA não indica que ela deve vir primeiro, como pedem as diretrizes {G9} e {G10}, que estão só no Intermediário. Para a tarefa Tratar erro, isso deixa a decisão de validar o canal inteiramente por conta da monitora."
      ]
    },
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
    hipotese: {
      pergunta: "Por que o Mínimo não mostrou o histórico de recomendações?",
      enquadres: {
        B: [[714, 643, 955, 296]],
        C: [[1042, 492, 630, 305]]
      },
      resultado: {
        B: "Tabela “Histórico de Recomendações da IA” com data, recomendação, resultado e avaliação da monitora. Não mostra o aluno nem quem fez cada ação.",
        C: "Uma “Leitura dos resultados” escrita pela IA, para validar ou descartar. Não há lista de recomendações anteriores."
      },
      comum: [
        { ids: "M05", nome: "Resultados dos canais", itens: ["WhatsApp", "e-mail", "contato manual"],
          trechos: { B: [114, 121], C: [11, 11] },
          telas: { B: ["sim", "Gráfico “Efetividade dos canais”."], C: ["sim", "Gráfico “Efetividade dos canais”."] } },
        { ids: "M07", nome: "Identificar o que vem da IA", itens: ["deixar claro o que é da IA"],
          trechos: { B: [137, 138], C: [12, 12] },
          telas: { B: ["sim", "Aviso de que as recomendações continuam validadas pela monitora."], C: ["sim", "Selo “Gerada pela IA” e aviso de que a leitura depende de validação."] } }
      ],
      so: { cen: "B", outro: "C", itens: [
        { ids: "M11", nome: "Histórico de recomendações", oque: "Tabela com as recomendações anteriores da IA e o que aconteceu depois.",
          tem: "Colunas Data, Recomendação realizada, Resultado obtido e Avaliação do monitor.", trecho: [141, 149],
          porque: "É o único pedido para lembrar recomendações anteriores e seus resultados.",
          efeito: "Sem ele, o Mínimo resume os resultados em geral, mas não deixa consultar recomendação por recomendação." },
        { ids: "M11", nome: "Linhas de exemplo", oque: "Três recomendações anteriores, com data, ação, resultado e avaliação.",
          tem: "18/06 WhatsApp, 17/06 reenvio por e-mail e 16/06 contato manual.", trecho: [151, 166],
          porque: "Dá à IA o conteúdo exato da tabela.",
          efeito: "O Intermediário reproduziu as três linhas quase ao pé da letra; o Mínimo não tinha o que reproduzir." },
        { ids: "M11", nome: "Diretrizes G12 e G16", oque: "Lembrar interações recentes e mostrar as consequências das ações.",
          tem: "“A IA mantém histórico das interações e decisões anteriores.”", trecho: [171, 176],
          porque: "Reforçam, como regra geral, o pedido de memória e de impacto.",
          efeito: "O Mínimo não cita nenhuma diretriz." }
      ] },
      conclusao: [
        "A hipótese é que o Mínimo não mostrou o histórico porque o prompt dele não pede isso. O modelo de histórico e consequências {M11}, que traz a tabela de recomendações e as diretrizes {G12} e {G16}, ficou fora dos sete essenciais. O Mínimo pede os indicadores, os resultados dos canais e que se identifique o que vem da IA {M07}, e a tela atende a esses pedidos com uma “Leitura dos resultados”, que fala do conjunto, e não de cada recomendação.",
        "No Intermediário, a tabela segue o prompt quase literalmente: as quatro colunas e as três linhas de exemplo aparecem como foram escritas. Isso reforça que, neste ponto, a IA mostrou o que o texto descreve, e explica também a lacuna que permanece: como o prompt não pede o aluno nem quem fez cada ação, a tabela também não os mostra. Para a tarefa Acompanhar, o Intermediário permite rever recomendações anteriores; o Mínimo, não."
      ]
    },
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
