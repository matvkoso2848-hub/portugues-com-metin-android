/* Guided everyday conversations. Each variety has its own natural dialogue. */
window.PCM_CONVERSATIONS = [
  {
    "id": "cafe",
    "title": "Num café",
    "level": "A1",
    "setting": "Pedir uma bebida e algo para comer.",
    "turnsPT": [
      [
        "Cliente",
        "Bom dia. Queria um galão e uma torrada, por favor."
      ],
      [
        "Empregado",
        "Com certeza. Deseja mais alguma coisa?"
      ],
      [
        "Cliente",
        "Não, obrigado. Quanto é?"
      ],
      [
        "Empregado",
        "São quatro euros e cinquenta."
      ],
      [
        "Cliente",
        "Posso pagar com cartão?"
      ],
      [
        "Empregado",
        "Sim, claro."
      ]
    ],
    "turnsBR": [
      [
        "Cliente",
        "Bom dia. Eu gostaria de um café com leite e uma torrada, por favor."
      ],
      [
        "Atendente",
        "Claro. Vai querer mais alguma coisa?"
      ],
      [
        "Cliente",
        "Não, obrigado. Quanto fica?"
      ],
      [
        "Atendente",
        "Fica quatro reais e cinquenta."
      ],
      [
        "Cliente",
        "Posso pagar com cartão?"
      ],
      [
        "Atendente",
        "Sim, claro."
      ]
    ],
    "questionPT": "O que pede o cliente?",
    "questionBR": "O que pede o cliente?",
    "optionsPT": [
      "Um galão e uma torrada.",
      "Um chá e um bolo.",
      "Uma sopa e uma salada."
    ],
    "optionsBR": [
      "Um café com leite e uma torrada.",
      "Um chá e um bolo.",
      "Uma sopa e uma salada."
    ],
    "correct": 0,
    "whyPT": "O cliente pede um galão e uma torrada. Em Portugal, galão é uma bebida de café com bastante leite.",
    "whyBR": "O cliente pede um café com leite e uma torrada."
  },
  {
    "id": "direcoes",
    "title": "A pedir indicações",
    "level": "A1",
    "setting": "Descobrir como chegar à estação.",
    "turnsPT": [
      [
        "Pessoa",
        "Desculpe, onde fica a estação de metro?"
      ],
      [
        "Morador",
        "Siga em frente e vire à direita nos semáforos."
      ],
      [
        "Pessoa",
        "É muito longe daqui?"
      ],
      [
        "Morador",
        "Não. São cerca de cinco minutos a pé."
      ],
      [
        "Pessoa",
        "Muito obrigada pela ajuda."
      ],
      [
        "Morador",
        "De nada. Boa viagem!"
      ]
    ],
    "turnsBR": [
      [
        "Pessoa",
        "Com licença, onde fica a estação de metrô?"
      ],
      [
        "Morador",
        "Siga em frente e vire à direita no semáforo."
      ],
      [
        "Pessoa",
        "É muito longe daqui?"
      ],
      [
        "Morador",
        "Não. São cerca de cinco minutos a pé."
      ],
      [
        "Pessoa",
        "Muito obrigada pela ajuda."
      ],
      [
        "Morador",
        "Por nada. Boa viagem!"
      ]
    ],
    "questionPT": "Quanto tempo demora o percurso a pé?",
    "questionBR": "Quanto tempo demora o percurso a pé?",
    "optionsPT": [
      "Cerca de cinco minutos.",
      "Cerca de vinte minutos.",
      "Uma hora."
    ],
    "optionsBR": [
      "Cerca de cinco minutos.",
      "Cerca de vinte minutos.",
      "Uma hora."
    ],
    "correct": 0,
    "whyPT": "O morador diz: «São cerca de cinco minutos a pé». A pé significa caminhar.",
    "whyBR": "O morador diz que são cerca de cinco minutos caminhando."
  },
  {
    "id": "loja",
    "title": "Numa loja de roupa",
    "level": "A2",
    "setting": "Perguntar por tamanhos e experimentar uma peça.",
    "turnsPT": [
      [
        "Cliente",
        "Boa tarde. Tem esta camisola num tamanho mais pequeno?"
      ],
      [
        "Vendedora",
        "Temos, sim. Que tamanho costuma usar?"
      ],
      [
        "Cliente",
        "Normalmente visto o S. Posso experimentar?"
      ],
      [
        "Vendedora",
        "Claro. Os provadores ficam ao fundo, à esquerda."
      ],
      [
        "Cliente",
        "Fica-me bem. Quanto custa?"
      ],
      [
        "Vendedora",
        "Custa vinte e nove euros e noventa."
      ]
    ],
    "turnsBR": [
      [
        "Cliente",
        "Boa tarde. Tem esta blusa em um tamanho menor?"
      ],
      [
        "Vendedora",
        "Temos, sim. Qual tamanho você costuma usar?"
      ],
      [
        "Cliente",
        "Normalmente visto P. Posso experimentar?"
      ],
      [
        "Vendedora",
        "Claro. Os provadores ficam no fundo, à esquerda."
      ],
      [
        "Cliente",
        "Ficou boa. Quanto custa?"
      ],
      [
        "Vendedora",
        "Custa vinte e nove reais e noventa."
      ]
    ],
    "questionPT": "Onde ficam os provadores?",
    "questionBR": "Onde ficam os provadores?",
    "optionsPT": [
      "Ao fundo, à esquerda.",
      "Perto da entrada.",
      "No primeiro andar."
    ],
    "optionsBR": [
      "No fundo, à esquerda.",
      "Perto da entrada.",
      "No primeiro andar."
    ],
    "correct": 0,
    "whyPT": "A vendedora indica: «ao fundo, à esquerda». Ao fundo significa na parte mais distante da entrada.",
    "whyBR": "A vendedora indica que os provadores ficam no fundo, à esquerda."
  },
  {
    "id": "apresentacoes",
    "title": "A conhecer alguém",
    "level": "A1",
    "setting": "Apresentar-se e falar da origem e das línguas.",
    "turnsPT": [
      [
        "Inês",
        "Olá! Chamo-me Inês. Como te chamas?"
      ],
      [
        "Miguel",
        "Chamo-me Miguel. Muito prazer."
      ],
      [
        "Inês",
        "De onde és, Miguel?"
      ],
      [
        "Miguel",
        "Sou de Braga, mas agora vivo em Lisboa."
      ],
      [
        "Inês",
        "Que línguas falas?"
      ],
      [
        "Miguel",
        "Falo português e inglês. E tu?"
      ]
    ],
    "turnsBR": [
      [
        "Inês",
        "Oi! Meu nome é Inês. Como você se chama?"
      ],
      [
        "Miguel",
        "Meu nome é Miguel. Muito prazer."
      ],
      [
        "Inês",
        "De onde você é, Miguel?"
      ],
      [
        "Miguel",
        "Sou de Braga, mas agora moro em Lisboa."
      ],
      [
        "Inês",
        "Quais idiomas você fala?"
      ],
      [
        "Miguel",
        "Falo português e inglês. E você?"
      ]
    ],
    "questionPT": "Onde vive Miguel agora?",
    "questionBR": "Onde Miguel mora agora?",
    "optionsPT": [
      "Em Lisboa.",
      "No Porto.",
      "Em Braga."
    ],
    "optionsBR": [
      "Em Lisboa.",
      "No Porto.",
      "Em Braga."
    ],
    "correct": 0,
    "whyPT": "Miguel é de Braga, mas diz que agora vive em Lisboa. «Ser de» indica origem; «viver em» indica residência.",
    "whyBR": "Miguel é de Braga, mas diz que agora mora em Lisboa. Origem e residência não são a mesma coisa."
  },
  {
    "id": "marcar-hora",
    "title": "A combinar uma hora",
    "level": "A2",
    "setting": "Combinar um encontro e negociar o horário.",
    "turnsPT": [
      [
        "Sara",
        "Queres tomar um café amanhã?"
      ],
      [
        "Rui",
        "Gostava muito, mas de manhã não posso. Tenho uma consulta."
      ],
      [
        "Sara",
        "E à tarde? Estás livre às quatro?"
      ],
      [
        "Rui",
        "Às quatro tenho uma reunião. Pode ser às cinco e meia?"
      ],
      [
        "Sara",
        "Pode, sim. Encontramo-nos à porta da estação."
      ],
      [
        "Rui",
        "Combinado. Até amanhã!"
      ]
    ],
    "turnsBR": [
      [
        "Sara",
        "Você quer tomar um café amanhã?"
      ],
      [
        "Rui",
        "Quero muito, mas de manhã não posso. Tenho uma consulta."
      ],
      [
        "Sara",
        "E à tarde? Você está livre às quatro?"
      ],
      [
        "Rui",
        "Às quatro tenho uma reunião. Pode ser às cinco e meia?"
      ],
      [
        "Sara",
        "Pode, sim. A gente se encontra na porta da estação."
      ],
      [
        "Rui",
        "Combinado. Até amanhã!"
      ]
    ],
    "questionPT": "A que horas ficam de se encontrar?",
    "questionBR": "A que horas combinam de se encontrar?",
    "optionsPT": [
      "Às quatro.",
      "Às cinco e meia.",
      "Às seis e meia."
    ],
    "optionsBR": [
      "Às quatro.",
      "Às cinco e meia.",
      "Às seis e meia."
    ],
    "correct": 1,
    "whyPT": "Rui propõe às cinco e meia porque às quatro tem uma reunião. «Ficar de» pode significar combinar fazer algo.",
    "whyBR": "Combinam às cinco e meia; às quatro, Rui tem uma reunião."
  },
  {
    "id": "nao-compreendi",
    "title": "Quando não compreendes",
    "level": "A1",
    "setting": "Pedir que alguém repita e explique uma palavra.",
    "turnsPT": [
      [
        "Aluno",
        "Desculpe, não percebi a última palavra."
      ],
      [
        "Professora",
        "Disse «prateleira». É onde colocamos livros ou outros objetos."
      ],
      [
        "Aluno",
        "Pode repetir mais devagar, por favor?"
      ],
      [
        "Professora",
        "Pra-te-lei-ra."
      ],
      [
        "Aluno",
        "Ah, já percebi. Obrigado!"
      ],
      [
        "Professora",
        "Ora essa!"
      ]
    ],
    "turnsBR": [
      [
        "Aluno",
        "Desculpe, não entendi a última palavra."
      ],
      [
        "Professora",
        "Eu disse «prateleira». É onde colocamos livros ou outros objetos."
      ],
      [
        "Aluno",
        "Pode repetir mais devagar, por favor?"
      ],
      [
        "Professora",
        "Pra-te-lei-ra."
      ],
      [
        "Aluno",
        "Ah, agora entendi. Obrigado!"
      ],
      [
        "Professora",
        "Por nada!"
      ]
    ],
    "questionPT": "O que é uma prateleira?",
    "questionBR": "O que é uma prateleira?",
    "optionsPT": [
      "Um móvel ou superfície onde colocamos objetos.",
      "Uma ferramenta para cozinhar.",
      "Uma divisão da casa."
    ],
    "optionsBR": [
      "Um móvel ou superfície onde colocamos objetos.",
      "Uma ferramenta para cozinhar.",
      "Uma divisão da casa."
    ],
    "correct": 0,
    "whyPT": "A professora explica que é onde colocamos livros ou outros objetos. Repara também em «não percebi» e «pode repetir?».",
    "whyBR": "A professora explica que é onde colocamos livros ou outros objetos. «Não entendi» é muito comum no português brasileiro."
  }
];
