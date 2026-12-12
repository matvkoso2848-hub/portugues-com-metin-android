const COUNTRY_OVERVIEWS = {
  'pt-PT': {
    title: 'Portugal · Língua, História e Cultura',
    subtitle: 'O português europeu nasceu no noroeste da Península Ibérica e moldou-se entre o Atlântico, a poesia trovadoresca e as regiões do Minho ao Algarve e às ilhas.',
    facts: [
      { label: 'Capital e população', value: 'Lisboa · 10,6 milhões de habitantes' },
      { label: 'Línguas', value: 'Português (oficial) e Mirandês (co-oficial em Miranda do Douro)' },
      { label: 'Variantes regionais', value: 'Norte (Porto/Minho), Centro (Coimbra/Beiras), Lisboa e Sul, Madeira e Açores' },
      { label: 'Traço sonoro principal', value: 'Vogais átonas reduzidas, “s” final chiante (/ʃ/) e ênclise (“diz-me”, “dá-me”)' }
    ],
    highlights: [
      {
        title: 'Do latim ao português moderno',
        text: 'Evoluiu a partir do galego-português falado na Idade Média. Desde os versos de Luís de Camões a Fernando Pessoa e José Saramago, a literatura portuguesa ajudou a fixar estruturas clássicas da língua.'
      },
      {
        title: 'Música, fado e quotidiano',
        text: 'O fado (Património Imaterial da UNESCO), os cafés de esquina com uma “bica” ou “cimbalino”, os azulejos nas fachadas e a gastronomia de mar e forno (bacalhau, caldo verde, pastel de nata) fazem parte da experiência cultural.'
      },
      {
        title: 'Etiqueta e comunicação em Portugal',
        text: 'Usa-se “tu” entre amigos e família; com desconhecidos prefere-se “o senhor / a senhora” ou o verbo na 3.ª pessoa sem dizer “você”. Cumprimenta-se com “Bom dia”, “Boa tarde” e “Com licença” ao entrar numa loja.'
      }
    ]
  },
  'pt-BR': {
    title: 'Brasil · Língua, História e Cultura',
    subtitle: 'Maior país falante de português do mundo, o Brasil une heranças indígenas, africanas e europeias numa língua musical, criativa e cheia de sotaques regionais.',
    facts: [
      { label: 'Capital e população', value: 'Brasília · 212 milhões de habitantes' },
      { label: 'Dimensão e regiões', value: '26 estados + Distrito Federal em 5 regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul' },
      { label: 'Contribuições lexicais', value: 'Milhares de palavras do tupi-guarani (abacaxi, pipoca, capim) e línguas africanas (cafuné, caçula, samba)' },
      { label: 'Traço sonoro principal', value: 'Vogais abertas e bem articuladas, gerúndio (“estou fazendo”) e próclise (“me dá”, “te vejo”)' }
    ],
    highlights: [
      {
        title: 'Sotaques de norte a sul',
        text: 'Do “s” chiante carioca ao “r” retroflexo do interior paulista, passando pela melodia baiana e nordestina, o canto mineiro (“uai”) e o “tu” gaúcho no Sul, cada estado traz entoações e gírias únicas.'
      },
      {
        title: 'Música, festas e sabores',
        text: 'Samba, bossa nova, MPB, forró e frevo acompanham uma cozinha diversa: feijoada, pão de queijo mineiro, acarajé baiano, açaí amazónico e churrasco do Sul.'
      },
      {
        title: 'Etiqueta e comunicação no Brasil',
        text: 'O tratamento com “você” é natural na maioria das situações, e o diminutivo (“cafezinho”, “rapidinho”, “tudinho”) transmite simpatia e acolhimento. Expressões como “Tudo bem?”, “Valeu!” e “Pois não!” abrem portas no dia a dia.'
      }
    ]
  }
};

const PORTUGAL_PLACES = [
  {
    id: 'pt-lisboa',
    city: 'Lisboa',
    region: 'Lisboa e Tejo',
    continent: 'Lisboa & Sul',
    country: 'Portugal',
    lat: 38.72,
    lon: -9.14,
    speakers: 'Área Metropolitana: ~2,9 milhões',
    landmarks: 'Torre de Belém · Castelo de São Jorge · Alfama · Mosteiro dos Jerónimos',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/lisboa.webp',
    alt: 'Elétrico amarelo numa rua histórica de Alfama em Lisboa com vista para o rio Tejo.',
    headline: 'A capital das sete colinas define a referência fonética central do português europeu contemporâneo.',
    accentNotes: 'Vogais átonas muito fechadas (“menino”, “pequeno”), “s” final chiante (/ʃ/) e forte preferência pela ênclise (“dá-me”, “chama-se”).',
    cultureNote: 'Entre o fado nos bairros antigos, os miradouros sobre o Tejo e as pastelarias de Belém, Lisboa mistura tradição marítima e vida criativa.',
    expressions: [
      { phrase: 'Queria uma bica e um pastel de nata, se faz favor.', meaning: 'Em Lisboa, “bica” é o café expresso curto.', locale: 'pt-PT' },
      { phrase: 'Apanho o elétrico ou o autocarro para a Baixa.', meaning: 'Vocabulário urbano típico de Portugal.', locale: 'pt-PT' },
      { phrase: 'Estou a gostar muito de passear por Alfama.', meaning: 'Construção progressiva europeia: estar a + infinitivo.', locale: 'pt-PT' }
    ],
    discoveryWords: ['autocarro', 'cidade', 'casa']
  },
  {
    id: 'pt-sintra',
    city: 'Sintra',
    region: 'Serra de Sintra · Lisboa',
    continent: 'Lisboa & Sul',
    country: 'Portugal',
    lat: 38.80,
    lon: -9.39,
    landmarks: 'Palácio da Pena · Quinta da Regaleira · Castelo dos Mouros · Cabo da Roca',
    speakers: 'Património Mundial da UNESCO',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/sintra.webp',
    alt: 'Palácio da Pena colorido no topo da serra verde e enevoada de Sintra em Portugal.',
    headline: 'Serra atlântica de palácios românticos, florestas húmidas e jardins literários a meia hora de comboio de Lisboa.',
    accentNotes: 'Partilha a pronúncia da região de Lisboa e oferece um vocabulário rico ligado à natureza, arquitetura e passeios (“miradouro”, “nevoeiro”, “serra”).',
    cultureNote: 'Do Cabo da Roca — o ponto mais ocidental da Europa continental — aos palácios da serra, Sintra inspirou poetas portugueses e viajantes durante séculos.',
    expressions: [
      { phrase: 'Vamos de comboio até Sintra logo de manhã.', meaning: 'Linha ferroviária clássica a partir do Rossio.', locale: 'pt-PT' },
      { phrase: 'Há nevoeiro na serra, mas o jardim está bonito.', meaning: 'Descrição do microclima atlântico da serra.', locale: 'pt-PT' }
    ],
    discoveryWords: ['comboio', 'árvore', 'bonito']
  },
  {
    id: 'pt-porto',
    city: 'Porto',
    region: 'Norte · Rio Douro',
    continent: 'Norte & Centro',
    country: 'Portugal',
    lat: 41.15,
    lon: -8.61,
    speakers: 'Área Metropolitana: ~1,8 milhão',
    landmarks: 'Ribeira · Ponte Dom Luís I · Livraria Lello · Torre dos Clérigos · Caves do Douro',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/porto.webp',
    alt: 'Casas da Ribeira do Porto junto ao rio Douro com barcos rabelos e a ponte Dom Luís I.',
    headline: 'A “Invicta” no Norte conserva o ditongo “ou”, vogais vigorosas e expressões regionais inconfundíveis.',
    accentNotes: 'O sotaque do Porto pronuncia nitidamente o ditongo “ou” (“ouro”, “pouco”) e mantém termos próprios no dia a dia: “cimbalino” (café expresso), “fino” (cerveja de pressão) e “sapatilhas” (ténis).',
    cultureNote: 'Berço do vinho do Porto e da francesinha, a cidade liga o granito histórico da Ribeira à energia cultural da Foz e da Baixa.',
    expressions: [
      { phrase: 'Traga-me um cimbalino e um fino, por favor.', meaning: 'Vocabulário típico do Porto para café expresso e cerveja de pressão.', locale: 'pt-PT' },
      { phrase: 'Hoje está a chuviscar perto do rio Douro.', meaning: 'Uso comum de “estar a + infinitivo”.', locale: 'pt-PT' }
    ],
    discoveryWords: ['trabalho', 'chuva', 'livro']
  },
  {
    id: 'pt-coimbra',
    city: 'Coimbra',
    region: 'Centro · Rio Mondego',
    continent: 'Norte & Centro',
    country: 'Portugal',
    lat: 40.21,
    lon: -8.43,
    speakers: 'Cidade universitária histórica',
    landmarks: 'Universidade de Coimbra (1290) · Biblioteca Joanina · Sé Velha · Rio Mondego',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/coimbra.jpg',
    alt: 'Colina histórica da Universidade de Coimbra com torre do relógio e casas sobre o rio Mondego ao fim da tarde.',
    headline: 'Sede de uma das universidades mais antigas do mundo e referência clássica do ensino da língua.',
    accentNotes: 'Tradicionalmente vista como uma fala equilibrada entre o Norte e Lisboa, com articulação cuidada e forte ligação ao fado de Coimbra e à tradição estudantil.',
    cultureNote: 'A Biblioteca Joanina e a Alta universitária recebem estudantes de todo o mundo lusófono que vêm estudar português e letras.',
    expressions: [
      { phrase: 'Os estudantes aprendem juntos na biblioteca antiga.', meaning: 'Vocabulário académico clássico em português europeu.', locale: 'pt-PT' },
      { phrase: 'Queres fazer uma pergunta sobre a aula?', meaning: 'Uso natural de “tu” entre colegas.', locale: 'pt-PT' }
    ],
    discoveryWords: ['escola', 'aprender', 'pergunta']
  },
  {
    id: 'pt-evora',
    city: 'Évora',
    region: 'Alentejo · Planície Central',
    continent: 'Lisboa & Sul',
    country: 'Portugal',
    lat: 38.57,
    lon: -7.91,
    speakers: 'Capital cultural do Alentejo',
    landmarks: 'Templo Romano · Praça do Giraldo · Capela dos Ossos · Montado de Sobreiros',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/evora.jpg',
    alt: 'Templo Romano de Évora rodeado por casas caiadas de branco com barras amarelas e azuis no Alentejo.',
    headline: 'No coração do Alentejo, o ritmo da fala abranda e o canto alentejano ecoa entre oliveiras e sobreiros.',
    accentNotes: 'No Alentejo destaca-se o uso carinhoso do gerúndio (“estou escrevendo”, “vou andando”) mais próximo do sul e do Brasil, além de entoação pausada e musical.',
    cultureNote: 'Património da UNESCO, Évora combina ruínas romanas, casas caiadas de branco com barra azul ou ocre e o Cante Alentejano.',
    expressions: [
      { phrase: 'Vamos devagarinho até à praça.', meaning: 'Cadência serena típica do Alentejo.', locale: 'pt-PT' },
      { phrase: 'À mesa partilhamos pão, azeite e conversa.', meaning: 'Hospitalidade alentejana centrada na comida.', locale: 'pt-PT' }
    ],
    discoveryWords: ['mesa', 'comer', 'amigo']
  },
  {
    id: 'pt-algarve',
    city: 'Faro · Algarve',
    region: 'Sul · Costa Atlântica',
    continent: 'Lisboa & Sul',
    country: 'Portugal',
    lat: 37.02,
    lon: -7.93,
    speakers: 'Região do Algarve',
    landmarks: 'Ponta da Piedade · Ria Formosa · Cidade Velha de Faro · Sagres',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/algarve.webp',
    alt: 'Falésias douradas e arcos naturais de Ponta da Piedade junto ao mar azul-turquesa no Algarve.',
    headline: 'Falésias douradas, mar azul-turquesa e o sotaque meridional cantarolado do sul português.',
    accentNotes: 'Na fala tradicional algarvia sente-se uma melodia ligeiramente cantada nas frases e vocabulário ligado à pesca, aos figos, às amêndoas e ao turismo marítimo.',
    cultureNote: 'De Sagres a Faro e Tavira, o Algarve guarda história marítima dos Descobrimentos e gastronomia de amêijoas, cataplana e doces de amêndoa.',
    expressions: [
      { phrase: 'Hoje o mar está calmo e a água está ótima.', meaning: 'Expressões frequentes no litoral sul.', locale: 'pt-PT' },
      { phrase: 'Queria beber um sumo de laranja do Algarve.', meaning: 'Uso de “sumo” para bebida de fruta em Portugal.', locale: 'pt-PT' }
    ],
    discoveryWords: ['água', 'pequeno', 'feliz']
  },
  {
    id: 'pt-funchal',
    city: 'Funchal · Madeira',
    region: 'Arquipélago da Madeira',
    continent: 'Ilhas',
    country: 'Portugal',
    lat: 32.65,
    lon: -16.91,
    speakers: 'Região Autónoma da Madeira (~250 mil)',
    landmarks: 'Baía do Funchal · Jardins do Monte · Levadas da Laurissilva · Cabo Girão',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/funchal.webp',
    alt: 'Anfiteatro de casas brancas e telhados de terracota no Funchal junto à baía azul da Madeira.',
    headline: 'Ilha vulcânica de jardins subtropicais no Atlântico com sotaque insular cheio de ritmo.',
    accentNotes: 'O falar madeirense distingue-se por ditongações expressivas (“bôa”, “têa”), uso carinhoso de expressões locais como “pão com manteiga” em formas diminutivas e léxico ligado às levadas e banana da Madeira.',
    cultureNote: 'As levadas — antigos canais de irrigação — percorrem a floresta Laurissilva, enquanto o Funchal liga montanha e oceano.',
    expressions: [
      { phrase: 'Ao pequeno-almoço comi bolo do caco quentinho.', meaning: 'Pão tradicional da Madeira servido com manteiga de alho.', locale: 'pt-PT' },
      { phrase: 'Da janela vê-se o porto e o mar aberto.', meaning: 'Paisagem típica das encostas do Funchal.', locale: 'pt-PT' }
    ],
    discoveryWords: ['janela', 'porta', 'falar']
  },
  {
    id: 'pt-acores',
    city: 'Ponta Delgada · Açores',
    region: 'Arquipélago dos Açores · São Miguel',
    continent: 'Ilhas',
    country: 'Portugal',
    lat: 37.74,
    lon: -25.67,
    speakers: '9 ilhas atlânticas (~240 mil)',
    landmarks: 'Lagoa das Sete Cidades · Portas da Cidade · Furnas · Pico',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/acores.jpg',
    alt: 'Lagoas vulcânicas verde e azul das Sete Cidades com hortênsias azuis em São Miguel, Açores.',
    headline: 'Nove ilhas vulcânicas no meio do Atlântico com uma fonética muito própria e paisagens únicas.',
    accentNotes: 'Particularmente em São Miguel, as vogais arredondam-se (“u” próximo de som francês em certas palavras), criando uma das pronúncias mais reconhecíveis e fascinantes da língua portuguesa.',
    cultureNote: 'Entre cráteres vulcânicos, águas termais das Furnas e o ponto mais alto de Portugal (a montanha do Pico), os Açores ligam a Europa às Américas.',
    expressions: [
      { phrase: 'A ilha é muito verde e tem lagoas incríveis.', meaning: 'Descrição das ilhas vulcânicas açorianas.', locale: 'pt-PT' },
      { phrase: 'Acordamos cedo para ver o nascer do sol.', meaning: 'Rotina tranquila nas nove ilhas.', locale: 'pt-PT' }
    ],
    discoveryWords: ['acordar', 'manhã', 'árvore']
  }
];

const BRAZIL_PLACES = [
  {
    id: 'br-rio',
    city: 'Rio de Janeiro',
    region: 'Sudeste · Estado do Rio de Janeiro',
    continent: 'Sudeste',
    country: 'Brasil',
    lat: -22.91,
    lon: -43.17,
    speakers: 'Região Metropolitana: ~13 milhões',
    landmarks: 'Pão de Açúcar · Cristo Redentor · Copacabana · Floresta da Tijuca',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/rio.webp',
    alt: 'Vista panorâmica da Baía de Guanabara e do Pão de Açúcar no Rio de Janeiro.',
    headline: 'O sotaque carioca une “s” chiante herdado do século XIX, vogais abertas e fluidez musical.',
    accentNotes: 'No Rio pronuncia-se o “s” final como “sh” (“dois”, “festa”, “esquina”), palataliza-se “t/d” antes de “i” (“dia” -> djia) e usa-se “você” e “a gente” com muita naturalidade.',
    cultureNote: 'Berço do samba urbano e da bossa nova, o Rio é um cartão-postal entre montanhas de granito, mata atlântica e praias oceânicas.',
    expressions: [
      { phrase: 'Vou pegar o ônibus e descer perto da praia.', meaning: 'No Brasil usa-se “pegar o ônibus” (em Portugal: apanhar o autocarro).', locale: 'pt-BR' },
      { phrase: 'Valeu! A gente se vê amanhã de manhã.', meaning: '“Valeu!” expressa agradecimento informal; “a gente” significa “nós”.', locale: 'pt-BR' },
      { phrase: 'Me liga quando estiver chegando!', meaning: 'Uso natural do gerúndio e pronome no início da frase.', locale: 'pt-BR' }
    ],
    discoveryWords: ['feliz', 'água', 'falar']
  },
  {
    id: 'br-saopaulo',
    city: 'São Paulo',
    region: 'Sudeste · Estado de São Paulo',
    continent: 'Sudeste',
    country: 'Brasil',
    lat: -23.55,
    lon: -46.63,
    speakers: 'Maior metrópole lusófona (~22 milhões na região)',
    landmarks: 'Avenida Paulista · MASP · Parque Ibirapuera · Pinacoteca · Mercado Municipal',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/saopaulo.webp',
    alt: 'Avenida Paulista em São Paulo com o edifício do MASP e arranha-céus sob luz dourada da tarde.',
    headline: 'Motor cultural e económico do Brasil, com sotaque paulistano claro e enorme diversidade de povos.',
    accentNotes: 'Ao contrário do Rio, São Paulo pronuncia o “s” em fim de sílaba de forma sibilante (/s/, como em “escola”), e combina expressões de comunidades italianas, japonesas, nordestinas e mineiras.',
    cultureNote: 'Da arquitetura do MASP ao Parque Ibirapuera e aos museus da língua portuguesa (Museu da Língua Portuguesa na Estação da Luz), São Paulo celebra a língua viva.',
    expressions: [
      { phrase: 'Estou indo de metrô para a Avenida Paulista.', meaning: 'Gerúndio corrente e “metrô” com acento circunflexo no Brasil.', locale: 'pt-BR' },
      { phrase: 'Vamos tomar um café da manhã na padaria?', meaning: 'As padarias paulistanas são pontos de encontro diários.', locale: 'pt-BR' }
    ],
    discoveryWords: ['cidade', 'trabalho', 'livro']
  },
  {
    id: 'br-salvador',
    city: 'Salvador',
    region: 'Nordeste · Bahia',
    continent: 'Nordeste',
    country: 'Brasil',
    lat: -12.97,
    lon: -38.50,
    speakers: 'Primeira capital do Brasil (~2,4 milhões)',
    landmarks: 'Pelourinho · Elevador Lacerda · Baía de Todos-os-Santos · Farol da Barra',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/salvador.webp',
    alt: 'Casarões coloridos e palmeiras no centro histórico do Pelourinho em Salvador da Bahia.',
    headline: 'A capital da Bahia marca a língua pela musicalidade das vogais e pelas raízes africanas.',
    accentNotes: 'Na Bahia, as vogais antes da sílaba tónica abrem-se (“menino”, “coração”) e o vocabulário reúne heranças iorubás e bantas presentes em todo o país (“axé”, “dengo”, “caçula”, “acarajé”).',
    cultureNote: 'Salvador guarda o maior conjunto barroco colonial das Américas, a capoeira, o samba de roda e a gastronomia afro-baiana.',
    expressions: [
      { phrase: 'Que dia lindo! Essa música é muito massa!', meaning: '“Massa” é expressão muito usada no Nordeste para elogiar algo bom.', locale: 'pt-BR' },
      { phrase: 'Bom dia! Pois não, o que você deseja?', meaning: 'Uso acolhedor de “Pois não” para atender alguém.', locale: 'pt-BR' }
    ],
    discoveryWords: ['coração', 'amigo', 'bonito']
  },
  {
    id: 'br-brasilia',
    city: 'Brasília',
    region: 'Centro-Oeste · Distrito Federal',
    continent: 'Norte & Centro',
    country: 'Brasil',
    lat: -15.79,
    lon: -47.88,
    speakers: 'Capital federal (~2,8 milhões)',
    landmarks: 'Catedral Metropolitana · Congresso Nacional · Ponte JK · Lago Paranoá',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/brasilia.webp',
    alt: 'Catedral Metropolitana de Brasília com colunas brancas curvas refletidas num espelho de água.',
    headline: 'Capital modernista planeada por Lúcio Costa e Oscar Niemeyer, ponto de encontro de todos os sotaques brasileiros.',
    accentNotes: 'Construída em 1960 com migrantes de todo o país, Brasília formou um falar urbano neutro que mistura traços do Sudeste, Centro-Oeste e Nordeste, famoso pelas “quadras”, “tesourinhas” e eixos.',
    cultureNote: 'Património Mundial da UNESCO pela arquitetura moderna, rodeada pelo bioma do Cerrado e pelo grande céu aberto do Planalto Central.',
    expressions: [
      { phrase: 'Nosso encontro fica na quadra perto do parque.', meaning: 'Em Brasília os endereços organizam-se por asas e quadras.', locale: 'pt-BR' },
      { phrase: 'Preciso fazer uma pergunta sobre o projeto.', meaning: 'Construção clara para pedidos de informação.', locale: 'pt-BR' }
    ],
    discoveryWords: ['construir', 'pergunta', 'documento']
  },
  {
    id: 'br-iguacu',
    city: 'Foz do Iguaçu',
    region: 'Sul · Paraná',
    continent: 'Sul',
    country: 'Brasil',
    lat: -25.69,
    lon: -54.44,
    speakers: 'Tríplice Fronteira Sul do Brasil',
    landmarks: 'Cataratas do Iguaçu · Parque Nacional · Usina de Itaipu · Marco das Três Fronteiras',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/iguacu.webp',
    alt: 'Cataratas do Iguaçu em Foz do Iguaçu com enormes quedas de água e floresta verdejante sob arco-íris.',
    headline: 'Uma das maiores maravilhas naturais do planeta, onde o português encontra o espanhol na fronteira sul.',
    accentNotes: 'No Sul e interior do Paraná nota-se o “e” e “o” finais bem pronunciados (“leite”, “quente”), o “r” vibrante ou retroflexo e o contacto diário entre brasileiros, argentinos e paraguaios.',
    cultureNote: 'Mais de 275 quedas de água formam as Cataratas do Iguaçu no meio da Mata Atlântica preservada.',
    expressions: [
      { phrase: 'A força da água das cataratas impressiona todo mundo.', meaning: 'Uso de “todo mundo” no Brasil para “toda a gente”.', locale: 'pt-BR' },
      { phrase: 'Hoje o sol brilha depois da chuva forte.', meaning: 'Vocabulário natural de clima e paisagem.', locale: 'pt-BR' }
    ],
    discoveryWords: ['água', 'chuva', 'grande']
  },
  {
    id: 'br-manaus',
    city: 'Manaus · Amazónia',
    region: 'Norte · Amazonas',
    continent: 'Norte & Centro',
    country: 'Brasil',
    lat: -3.12,
    lon: -60.02,
    speakers: 'Coração da Amazónia (~2,1 milhões)',
    landmarks: 'Teatro Amazonas · Encontro das Águas · Floresta Amazónica · Mercado Adolpho Lisboa',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/manaus.jpg',
    alt: 'Teatro Amazonas em Manaus com a sua cúpula colorida e vista para o encontro das águas amazónicas ao entardecer.',
    headline: 'No coração da maior floresta tropical da Terra, o português acolheu centenas de nomes indígenas.',
    accentNotes: 'Na Amazónia brasileira preservam-se palavras de origem tupi e nheengatu em frutas, peixes e lugares (“tucumã”, “cupuaçu”, “igapó”, “igarapé”, “tambaqui”). Também se ouve muito o pronome “tu” na fala informal.',
    cultureNote: 'O Encontro das Águas entre os rios Negro e Solimões e a cúpula colorida do Teatro Amazonas marcam a identidade da cidade.',
    expressions: [
      { phrase: 'Os rios correm juntos por quilómetros sem se misturar.', meaning: 'Fenómeno famoso do Encontro das Águas.', locale: 'pt-BR' },
      { phrase: 'Na feira há muitas frutas bonitas da floresta.', meaning: 'Uso quotidiano e rico de nomes naturais.', locale: 'pt-BR' }
    ],
    discoveryWords: ['árvore', 'água', 'comer']
  },
  {
    id: 'br-recife',
    city: 'Recife e Olinda',
    region: 'Nordeste · Pernambuco',
    continent: 'Nordeste',
    country: 'Brasil',
    lat: -8.05,
    lon: -34.88,
    speakers: 'Grande Recife (~4 milhões)',
    landmarks: 'Recife Antigo · Ladeiras de Olinda · Capelas Coloniais · Frevo e Maracatu',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/recife.jpg',
    alt: 'Casas coloniais coloridas nas ladeiras históricas de Olinda com palmeiras e vista para o mar do Recife em Pernambuco.',
    headline: 'Pontes sobre rios, ladeiras coloridas de Olinda e o ritmo vibrante do frevo pernambucano.',
    accentNotes: 'O sotaque pernambucano mistura vogais pré-tónicas abertas com “t” e “d” dentais claros antes de “e/i” em várias regiões e uso expressivo de “tu” ao lado de “você”.',
    cultureNote: 'Olinda é Património Mundial da UNESCO e forma com o Recife um dos polos literários, musicais e históricos mais antigos do Brasil.',
    expressions: [
      { phrase: 'Sobe a ladeira devagar para ver o mar lá de cima.', meaning: 'Paisagem típica entre as colinas de Olinda e o oceano.', locale: 'pt-BR' },
      { phrase: 'A resposta chegou bem rápido!', meaning: 'Construção informal brasileira com advérbio curto.', locale: 'pt-BR' }
    ],
    discoveryWords: ['resposta', 'casa', 'porta']
  },
  {
    id: 'br-ouropreto',
    city: 'Ouro Preto',
    region: 'Sudeste · Minas Gerais',
    continent: 'Sudeste',
    country: 'Brasil',
    lat: -20.38,
    lon: -43.50,
    speakers: 'Serra do Espinhaço · Minas Gerais',
    landmarks: 'Praça Tiradentes · Obras de Aleijadinho · Serras Mineiras · Cozinha Mineira',
    varietyTag: 'pt-BR',
    image: '',
    alt: 'Ilustração das igrejas barrocas e montanhas históricas de Ouro Preto em Minas Gerais.',
    headline: 'Entre montanhas históricas de Minas Gerais, nasce um dos sotaques mais afetuosos e literários do Brasil.',
    accentNotes: 'Os mineiros são conhecidos por encurtar palavras com suavidade (“cê” para você, “ocê”, “uai”, “trem” para qualquer objeto ou assunto!) e pela hospitalidade à volta da mesa de café e pão de queijo.',
    cultureNote: 'Berço da arte barroca brasileira e da Inconfidência Mineira, terra de Carlos Drummond de Andrade e Guimarães Rosa.',
    expressions: [
      { phrase: 'Uai, esse pão de queijo acabou de sair da cozinha!', meaning: '“Uai!” é a interjeição de surpresa mais famosa de Minas Gerais.', locale: 'pt-BR' },
      { phrase: 'Puxa uma cadeira e toma um cafezinho com a gente.', meaning: 'Hospitalidade mineira à mesa.', locale: 'pt-BR' }
    ],
    discoveryWords: ['cozinha', 'cadeira', 'café']
  }
];

const LUSOPHONE_PLACES = [
  {
    id: 'lisboa',
    city: 'Lisboa',
    country: 'Portugal',
    continent: 'Europa',
    lat: 38.72,
    lon: -9.14,
    speakers: '10,6 milhões em Portugal',
    languages: 'Português (oficial) · Mirandês (co-oficial em Miranda do Douro)',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/lisboa.webp',
    alt: 'Elétrico amarelo numa rua inclinada de Alfama em Lisboa com vista para o rio Tejo.',
    headline: 'O berço atlântico da língua, onde as vogais átonas se fecham e o ritmo é marcado pelas consoantes.',
    accentNotes: 'No português europeu de Lisboa, o “s” no fim da sílaba soa chiante (“lápis”, “dois”) e as vogais não tónicas encurtam-se bastante (“pequeno”, “telefone”). Nos pronomes, predomina a colocação depois do verbo em frases afirmativas (“Dá-me um café”).',
    cultureNote: 'Entre colinas, azulejos e o estuário do Tejo, Lisboa liga a tradição do fado à literatura contemporânea de língua portuguesa.',
    expressions: [
      { phrase: 'Queria uma bica, se faz favor.', meaning: 'Pedido habitual para café expresso curto em Lisboa.', locale: 'pt-PT' },
      { phrase: 'Apanho o autocarro na paragem da frente.', meaning: 'Uso europeu: “autocarro” e “paragem”.', locale: 'pt-PT' },
      { phrase: 'Estou a chegar a casa.', meaning: 'Construção progressiva típica de Portugal: estar a + infinitivo.', locale: 'pt-PT' }
    ],
    discoveryWords: ['autocarro', 'pequeno-almoço', 'comboio']
  },
  {
    id: 'porto',
    city: 'Porto',
    country: 'Portugal',
    continent: 'Europa',
    lat: 41.15,
    lon: -8.61,
    speakers: 'Região Norte de Portugal',
    languages: 'Português europeu (variante nortenha)',
    varietyTag: 'pt-PT',
    image: 'assets/images/lingua/porto.webp',
    alt: 'Casas coloridas da Ribeira do Porto junto ao rio Douro, barcos rabelos e a ponte Dom Luís I.',
    headline: 'A capital do Norte preserva ditongos antigos e um léxico urbano cheio de personalidade.',
    accentNotes: 'Na pronúncia tradicional do Porto conserva-se o ditongo “ou” bem distinto de “oi” (“ouro”, “pouco”), vogais tónicas abertas e grande expressividade entoacional. No café, pede-se “um cimbalino” em vez de “uma bica”.',
    cultureNote: 'Da Ribeira ao Douro vinhateiro, o Porto é marcado pelo comércio marítimo, pelas pontes metálicas e pela hospitalidade direta.',
    expressions: [
      { phrase: 'Traga-me um cimbalino bem tirado.', meaning: 'No Porto, “cimbalino” designa o café expresso.', locale: 'pt-PT' },
      { phrase: 'Vou de comboio até ao centro.', meaning: 'Uso comum de “comboio” (PT) para o transporte ferroviário.', locale: 'pt-PT' },
      { phrase: 'Hoje está a chuviscar perto do rio.', meaning: '“Chuviscar” descreve chuva muito miúda.', locale: 'pt-PT' }
    ],
    discoveryWords: ['chuva', 'cidade', 'trabalho']
  },
  {
    id: 'rio',
    city: 'Rio de Janeiro',
    country: 'Brasil',
    continent: 'América',
    lat: -22.91,
    lon: -43.17,
    speakers: '212 milhões no Brasil',
    languages: 'Português brasileiro (maior comunidade lusófona do mundo)',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/rio.webp',
    alt: 'Vista panorâmica da Baía de Guanabara e do Pão de Açúcar no Rio de Janeiro ao amanhecer.',
    headline: 'Sotaque carioca cadenciado, vogais abertas e o gerúndio que dá fluidez à fala brasileira.',
    accentNotes: 'No Rio de Janeiro, o “s” em final de sílaba também é chiante (“festa”, “dois”), enquanto “t” e “d” antes de “i” ou “e” átono ganham som palatal (“dia”, “leite”). No quotidiano usa-se “você” e “a gente”, com gerúndio (“estou chegando”).',
    cultureNote: 'Entre o mar, a Floresta da Tijuca e os morros, o Rio difundiu o samba, a bossa nova e a literatura brasileira pelo mundo.',
    expressions: [
      { phrase: 'Vou pegar o ônibus e depois o trem.', meaning: 'Equivalentes brasileiros para “autocarro” e “comboio”.', locale: 'pt-BR' },
      { phrase: 'Tomei um cafezinho antes do trabalho.', meaning: 'O diminutivo “-inho” expressa afeto e proximidade no Brasil.', locale: 'pt-BR' },
      { phrase: 'Me liga quando estiver chegando!', meaning: 'Próclise natural em início de frase no português brasileiro.', locale: 'pt-BR' }
    ],
    discoveryWords: ['feliz', 'água', 'falar']
  },
  {
    id: 'salvador',
    city: 'Salvador',
    country: 'Brasil',
    continent: 'América',
    lat: -12.97,
    lon: -38.50,
    speakers: 'Nordeste do Brasil',
    languages: 'Português brasileiro · Herança lexical iorubá, quimbundo e tupi',
    varietyTag: 'pt-BR',
    image: 'assets/images/lingua/salvador.webp',
    alt: 'Rua histórica do Pelourinho em Salvador da Bahia com casarões coloridos e palmeiras sob céu azul.',
    headline: 'Onde o português dialogou profundamente com línguas africanas e indígenas na formação do léxico brasileiro.',
    accentNotes: 'A fala baiana distingue-se pela musicalidade suave das vogais pré-tónicas abertas (“coração”, “menino”) e por um vocabulário riquíssimo vindo do iorubá e das línguas bantas, hoje presente em todo o Brasil (“cafuné”, “caçula”, “moleque”, “dengo”).',
    cultureNote: 'Primeira capital do Brasil, Salvador reúne música afro-brasileira, culinária de dendê e património barroco atlântico.',
    expressions: [
      { phrase: 'O café da manhã hoje está uma delícia.', meaning: 'No Brasil diz-se “café da manhã” para a primeira refeição do dia.', locale: 'pt-BR' },
      { phrase: 'Essa música é muito massa!', meaning: 'Expressão informal baiana e brasileira para algo excelente.', locale: 'pt-BR' }
    ],
    discoveryWords: ['coração', 'música', 'amigo']
  },
  {
    id: 'mindelo',
    city: 'Mindelo',
    country: 'Cabo Verde',
    continent: 'África',
    lat: 16.89,
    lon: -24.99,
    speakers: '525 mil em Cabo Verde',
    languages: 'Português (oficial) · Crioulo cabo-verdiano (língua nacional)',
    varietyTag: 'CPLP',
    image: 'assets/images/lingua/mindelo.webp',
    alt: 'Porto e baía de Mindelo em São Vicente, Cabo Verde, com barcos coloridos e montanhas vulcânicas.',
    headline: 'Um arquipélago atlântico onde o português convive em bilinguismo vivo com o crioulo cabo-verdiano.',
    accentNotes: 'O português falado em Cabo Verde tem articulação nítida, vogais bem pronunciadas e segue principalmente a norma escrita europeia nas escolas e instituições, enriquecido pela musicalidade crioula de Mindelo e da morna.',
    cultureNote: 'Cidade portuária e cultural da ilha de São Vicente, Mindelo é o berço da morna e de vozes universais como Cesária Évora.',
    expressions: [
      { phrase: 'A morabeza recebe quem chega de longe.', meaning: '“Morabeza” traduz a arte cabo-verdiana de bem acolher.', locale: 'pt-PT' },
      { phrase: 'Gosto de ouvir música junto ao mar.', meaning: 'Articulação clara e melódica próxima do ensino formal.', locale: 'pt-PT' }
    ],
    discoveryWords: ['saudade', 'casa', 'janela']
  },
  {
    id: 'luanda',
    city: 'Luanda',
    country: 'Angola',
    continent: 'África',
    lat: -8.84,
    lon: 13.23,
    speakers: '37 milhões em Angola',
    languages: 'Português (língua oficial e mais falada) · Umbundo · Quimbundo · Quicongo',
    varietyTag: 'CPLP',
    image: 'assets/images/lingua/luanda.jpg',
    alt: 'Baía e marginal arborizada de Luanda em Angola com palmeiras e edifícios à beira-mar sob luz dourada.',
    headline: 'Uma das maiores metrópoles lusófonas, que renova o português com energia e termos bantos.',
    accentNotes: 'Em Angola, o português é língua materna de milhões de jovens urbanos. Combina estrutura próxima da variante europeia com vogais mais abertas, ritmo próprio e palavras do quimbundo e umbundo já integradas no dicionário (“kamba”, “bazar”, “kota”, “mambo”).',
    cultureNote: 'A marginal de Luanda liga a história atlântica à música semba e kizomba e a grandes escritores como Pepetela e Ondjaki.',
    expressions: [
      { phrase: 'Vou apanhar o candongueiro para o trabalho.', meaning: 'Em Luanda, “candongueiro” é a carrinha azul e branca de transporte.', locale: 'pt-PT' },
      { phrase: 'Está tudo tranquilo com o meu kamba.', meaning: '“Kamba” (do quimbundo) significa amigo próximo.', locale: 'pt-PT' }
    ],
    discoveryWords: ['amigo', 'escola', 'cidade']
  },
  {
    id: 'maputo',
    city: 'Maputo',
    country: 'Moçambique',
    continent: 'África',
    lat: -25.97,
    lon: 32.57,
    speakers: '34 milhões em Moçambique',
    languages: 'Português (oficial) · Emakhuwa · Xichangana · Cisena · Elomwe',
    varietyTag: 'CPLP',
    image: 'assets/images/lingua/maputo.webp',
    alt: 'Avenida costeira arborizada em Maputo junto à baía do Índico ao sol da tarde.',
    headline: 'Na costa do Índico, o português serve de ponte comum entre dezenas de línguas moçambicanas.',
    accentNotes: 'O português de Moçambique apresenta vogais muito claras, construções inovadoras nas preposições em registos coloquiais (“ir na escola” ao lado de “ir à escola”) e empréstimos expressivos como “maningue” (muito) e “chapa” (transporte coletivo).',
    cultureNote: 'Cidade das acácias e jacarandás, Maputo é referência na literatura lusófona através de Mia Couto, Paulina Chiziane e José Craveirinha.',
    expressions: [
      { phrase: 'Hoje está maningue calor na avenida.', meaning: 'Em Moçambique, “maningue” significa muito ou em grande quantidade.', locale: 'pt-PT' },
      { phrase: 'Apanho o chapa logo de manhã.', meaning: '“Chapa” designa os transportes coletivos urbanos em Maputo.', locale: 'pt-PT' }
    ],
    discoveryWords: ['manhã', 'árvore', 'livro']
  },
  {
    id: 'bissau',
    city: 'Bissau',
    country: 'Guiné-Bissau',
    continent: 'África',
    lat: 11.86,
    lon: -15.60,
    speakers: '2,1 milhões na Guiné-Bissau',
    languages: 'Português (oficial) · Crioulo guineense (kriol, língua franca)',
    varietyTag: 'CPLP',
    image: '',
    alt: 'Ilustração arquitetónica da zona ribeirinha e porto histórico de Bissau.',
    headline: 'O crioulo guineense une todo o país no dia a dia enquanto o português abre portas na educação e imprensa.',
    accentNotes: 'O português na Guiné-Bissau acompanha a norma europeia no ensino formal e ganha cadência pausada pela convivência diária com o kriol e línguas da África Ocidental como o fula, mandinga e balanta.',
    cultureNote: 'Voltada para o estuário do rio Geba e perto do arquipélago dos Bijagós, Bissau celebra a música gumbé e a narrativa oral.',
    expressions: [
      { phrase: 'Vamos aprender juntos passo a passo.', meaning: 'Na escrita formal segue o padrão ortográfico comum da CPLP.', locale: 'pt-PT' },
      { phrase: 'Bom dia, como está a família?', meaning: 'Cumprimentos atenciosos ocupam lugar central na conversa.', locale: 'pt-PT' }
    ],
    discoveryWords: ['família', 'aprender', 'perguntar']
  },
  {
    id: 'saotome',
    city: 'São Tomé',
    country: 'São Tomé e Príncipe',
    continent: 'África',
    lat: 0.34,
    lon: 6.73,
    speakers: '230 mil em São Tomé e Príncipe',
    languages: 'Português (falado por quase toda a população) · Forro · Lunguye · Angolar',
    varietyTag: 'CPLP',
    image: '',
    alt: 'Ilustração de ilha equatorial verdejante com arquitetura costeira em São Tomé e Príncipe.',
    headline: 'Duas ilhas equatoriais onde o espírito “leve-leve” molda o ritmo acolhedor da língua.',
    accentNotes: 'Em São Tomé e Príncipe, o português é falado pela grande maioria da população como primeira língua ou segunda língua muito próxima, com uma cadência tranquila e vocabulário ligado ao cacau, ao café e às roças históricas.',
    cultureNote: 'Conhecida pela expressão “leve-leve” (fazer as coisas com serenidade e cuidado), a ilha combina floresta tropical e praias atlânticas.',
    expressions: [
      { phrase: 'Aqui vivemos tudo com calma, leve-leve.', meaning: 'Expressão emblemática são-tomense para tranquilidade e paciência.', locale: 'pt-PT' },
      { phrase: 'Esta casa tem uma janela para o jardim.', meaning: 'Vogais bem marcadas e ritmo calmo na conversa diária.', locale: 'pt-PT' }
    ],
    discoveryWords: ['bonito', 'pequeno', 'porta']
  },
  {
    id: 'dili',
    city: 'Díli',
    country: 'Timor-Leste',
    continent: 'Ásia',
    lat: -8.56,
    lon: 125.57,
    speakers: '1,3 milhão em Timor-Leste',
    languages: 'Português e Tétum (línguas co-oficiais)',
    varietyTag: 'CPLP',
    image: '',
    alt: 'Ilustração da baía montanhosa de Díli em Timor-Leste ao nascer do sol.',
    headline: 'A presença viva da língua portuguesa no Sudeste Asiático, lado a lado com o tétum.',
    accentNotes: 'Em Timor-Leste, o tétum incorporou centenas de palavras portuguesas (“obrigado”, “janela”, “cadeira”, “escola”, “mesa”, “domingo”), tornando a aprendizagem do português familiar mesmo do outro lado do mundo.',
    cultureNote: 'Entre as montanhas e o mar de Banda, Díli simboliza a resistência cultural e a ligação histórica da língua portuguesa na Ásia.',
    expressions: [
      { phrase: 'A mesa e a cadeira ficam junto à janela.', meaning: 'Palavras portuguesas também usadas no tétum do dia a dia.', locale: 'pt-PT' },
      { phrase: 'Muito obrigado pela tua resposta.', meaning: '“Obrigado” é expressão de cortesia quotidiana em Díli.', locale: 'pt-PT' }
    ],
    discoveryWords: ['mesa', 'cadeira', 'resposta']
  }
];

const LUSOPHONE_COMPARISONS = [
  {
    id: 'autocarro-onibus',
    category: 'vocabulario',
    topic: 'Transporte urbano',
    ptPT: 'autocarro',
    ptBR: 'ônibus',
    lusofonia: 'candongueiro (Angola) · chapa (Moçambique)',
    note: 'Em Portugal diz-se autocarro; no Brasil, ônibus. Em Angola e Moçambique também ouvirás os nomes dos transportes locais.',
    examplePT: 'Apanho o autocarro às oito na paragem.',
    exampleBR: 'Pego o ônibus às oito no ponto.',
    lookupWord: 'autocarro'
  },
  {
    id: 'comboio-trem',
    category: 'vocabulario',
    topic: 'Ferrovia',
    ptPT: 'comboio',
    ptBR: 'trem',
    lusofonia: 'comboio (CPLP africana) · trem (Brasil)',
    note: 'Em Portugal, transporte ferroviário é sempre comboio. No Brasil usa-se trem.',
    examplePT: 'O comboio para o Porto parte agora.',
    exampleBR: 'O trem para o centro parte agora.',
    lookupWord: 'comboio'
  },
  {
    id: 'telemovel-celular',
    category: 'vocabulario',
    topic: 'Tecnologia do dia a dia',
    ptPT: 'telemóvel',
    ptBR: 'celular',
    lusofonia: 'telemóvel (PT/PALOP) · celular (BR)',
    note: 'Ambas as palavras são entendidas nos dois lados do Atlântico, mas cada país mantém a sua preferência firme.',
    examplePT: 'Esqueci-me do telemóvel em cima da mesa.',
    exampleBR: 'Esqueci o celular em cima da mesa.',
    lookupWord: 'telemóvel'
  },
  {
    id: 'pequeno-almoco-cafe',
    category: 'vocabulario',
    topic: 'Primeira refeição',
    ptPT: 'pequeno-almoço',
    ptBR: 'café da manhã',
    lusofonia: 'pequeno-almoço (PT/PALOP) · café da manhã (BR)',
    note: 'No Brasil, “almoço” é apenas a refeição do meio-dia; a refeição matinal chama-se café da manhã.',
    examplePT: 'Tomo o pequeno-almoço às sete e meia.',
    exampleBR: 'Tomo café da manhã às sete e meia.',
    lookupWord: 'manhã'
  },
  {
    id: 'frigorifico-geladeira',
    category: 'vocabulario',
    topic: 'Cozinha e casa',
    ptPT: 'frigorífico',
    ptBR: 'geladeira',
    lusofonia: 'frigorífico (PT) · geladeira (BR) · geleira (Angola)',
    note: 'Em Portugal, “geleira” é sobretudo uma caixa térmica portátil ou massa de gelo; em casa usa-se frigorífico.',
    examplePT: 'O leite fresco está no frigorífico.',
    exampleBR: 'O leite fresco está na geladeira.',
    lookupWord: 'geladeira'
  },
  {
    id: 'casa-de-banho-banheiro',
    category: 'vocabulario',
    topic: 'Espaços da casa',
    ptPT: 'casa de banho',
    ptBR: 'banheiro',
    lusofonia: 'casa de banho (PT/PALOP) · banheiro (BR)',
    note: 'Em locais públicos em Portugal também se vê “WC” ou “instalações sanitárias”.',
    examplePT: 'Com licença, onde fica a casa de banho?',
    exampleBR: 'Com licença, onde fica o banheiro?',
    lookupWord: 'casa'
  },
  {
    id: 'sumo-suco',
    category: 'vocabulario',
    topic: 'Bebidas',
    ptPT: 'sumo',
    ptBR: 'suco',
    lusofonia: 'sumo (PT/PALOP) · suco (BR)',
    note: 'Para pedir sumo natural de laranja, muda apenas o substantivo principal.',
    examplePT: 'Queria um sumo de laranja natural, por favor.',
    exampleBR: 'Eu gostaria de um suco de laranja natural, por favor.',
    lookupWord: 'água'
  },
  {
    id: 'paragem-ponto',
    category: 'vocabulario',
    topic: 'Rua e deslocações',
    ptPT: 'paragem',
    ptBR: 'ponto de ônibus',
    lusofonia: 'paragem (PT/PALOP) · ponto (BR)',
    note: 'Também na rua: “passadeira” (PT) corresponde a “faixa de pedestres” (BR), e “passeio” (PT) corresponde a “calçada” (BR).',
    examplePT: 'A paragem fica logo depois da passadeira.',
    exampleBR: 'O ponto fica logo depois da faixa de pedestres.',
    lookupWord: 'cidade'
  },
  {
    id: 'ecra-tela',
    category: 'vocabulario',
    topic: 'Ecrãs e leitura',
    ptPT: 'ecrã / ficheiro',
    ptBR: 'tela / arquivo',
    lusofonia: 'ecrã (PT) · tela (BR)',
    note: 'Em informática, PT usa ficheiro, rato e ecrã; BR usa arquivo, mouse e tela.',
    examplePT: 'Guardei o ficheiro e fechei a janela no ecrã.',
    exampleBR: 'Salvei o arquivo e fechei a janela na tela.',
    lookupWord: 'janela'
  },
  {
    id: 'vogais-atonas',
    category: 'pronuncia',
    topic: 'Ritmo das vogais átonas',
    ptPT: 'vogais fechadas e reduzidas (p’queno)',
    ptBR: 'vogais abertas e silabadas (pe-que-no)',
    lusofonia: 'África e Brasil mantêm vogais mais abertas',
    note: 'O português europeu tem ritmo acentual (comprime vogais átonas), enquanto o brasileiro e as variedades africanas articulam quase todas as sílabas.',
    examplePT: 'O pequeno telefone está na mesa.',
    exampleBR: 'O pequeno telefone está na mesa.',
    lookupWord: 'pequeno'
  },
  {
    id: 'd-t-palatal',
    category: 'pronuncia',
    topic: 'Sons de “t” e “d” antes de “i / e”',
    ptPT: 'som dental puro (ti-a, di-a)',
    ptBR: 'som palatal na maioria das regiões (tchia, djia)',
    lusofonia: 'PT, África e parte do Nordeste mantêm t/d puros',
    note: 'Em grande parte do Brasil (Rio, São Paulo, Minas), “dia” soa próximo de “djia” e “noite” de “noitchi”. Em Portugal e África mantém-se o “d” e o “t” secos.',
    examplePT: 'Bom dia! Hoje à noite vamos ler.',
    exampleBR: 'Bom dia! Hoje à noite vamos ler.',
    lookupWord: 'dia'
  },
  {
    id: 's-final',
    category: 'pronuncia',
    topic: '“S” no fim da sílaba',
    ptPT: 'sempre chiante /ʃ/ (dois, livros, escola)',
    ptBR: 'chiante no Rio (/ʃ/) ou sibilante em SP (/s/)',
    lusofonia: 'Lisboa, Porto, Rio, Luanda e Maputo fiam em /ʃ/',
    note: 'O “s” chiante em palavras como “dois” ou “festa” aproxima curiosamente o sotaque de Lisboa, do Rio de Janeiro e de Luanda.',
    examplePT: 'Estes dois livros são para a escola.',
    exampleBR: 'Estes dois livros são para a escola.',
    lookupWord: 'livro'
  },
  {
    id: 'l-final',
    category: 'pronuncia',
    topic: '“L” em fim de sílaba',
    ptPT: '“L” velar escuro (Portugal, sol)',
    ptBR: 'vocalizado como /u/ (Portugau, Brasiu, sou)',
    lusofonia: 'Em Portugal e PALOP sente-se a língua no “l” final',
    note: 'No Brasil, “mal” e “mau” pronunciam-se de forma idêntica (/maw/); em Portugal, “mal” conserva a consoante lateral no fim.',
    examplePT: 'O sol brilha em Portugal e no Brasil.',
    exampleBR: 'O sol brilha em Portugal e no Brasil.',
    lookupWord: 'falar'
  },
  {
    id: 'gerundio-infinitivo',
    category: 'gramatica',
    topic: 'Ação em curso',
    ptPT: 'estar a + infinitivo (estou a estudar)',
    ptBR: 'estar + gerúndio (estou estudando)',
    lusofonia: 'Sul de PT e África alternam, mas domina “estar a”',
    note: 'Ambas as construções são corretas. Usa “estou a estudar” em Portugal e “estou estudando” no Brasil.',
    examplePT: 'Agora estou a ler um livro novo.',
    exampleBR: 'Agora estou lendo um livro novo.',
    lookupWord: 'estudar'
  },
  {
    id: 'tu-voce',
    category: 'gramatica',
    topic: 'Tratamento informal',
    ptPT: 'tu (informal) · você / o senhor (formal)',
    ptBR: 'você (geral) · tu (em regiões do Sul/Norte)',
    lusofonia: 'Cabo Verde e Angola também usam muito “você” e “tu”',
    note: 'Em Portugal, chamar “você” diretamente a alguém próximo pode soar distante; usa-se “tu” ou o verbo na 3.ª pessoa sem pronome.',
    examplePT: 'Tu queres vir connosco hoje?',
    exampleBR: 'Você quer vir com a gente hoje?',
    lookupWord: 'perguntar'
  },
  {
    id: 'pronomes-cliticos',
    category: 'gramatica',
    topic: 'Posição dos pronomes (me, te, lhe)',
    ptPT: 'ênclise padrão: Dá-me · Disse-lhe',
    ptBR: 'próclise natural na fala: Me dá · Disse para ele',
    lusofonia: 'Na escrita formal, seguem regras clássicas nos dois países',
    note: 'Na fala brasileira é natural começar frases com “Me ajuda” ou “Te vejo amanhã”. Em Portugal diz-se “Ajuda-me” e “Vejo-te amanhã”.',
    examplePT: 'Podes ajudar-me? Responde-me depois.',
    exampleBR: 'Você pode me ajudar? Me responde depois.',
    lookupWord: 'responder'
  },
  {
    id: 'connosco-conosco',
    category: 'gramatica',
    topic: 'Ortografia de “connosco”',
    ptPT: 'connosco (com dois “n”)',
    ptBR: 'conosco (com um “n”)',
    lusofonia: 'Dupla grafia admitida pelo Acordo Ortográfico',
    note: 'Mantiveram-se diferenças ligadas à pronúncia aberta/fechada: económico/econômico, cómodo/cômodo, connosco/conosco.',
    examplePT: 'Vem almoçar connosco amanhã!',
    exampleBR: 'Vem almoçar conosco amanhã!',
    lookupWord: 'comer'
  },
  {
    id: 'telefone-saudacao',
    category: 'expressoes',
    topic: 'Atender o telefone',
    ptPT: 'Estou? / Está lá?',
    ptBR: 'Alô?',
    lusofonia: 'Estou? (PT/Angola) · Alô? (BR/Cabo Verde)',
    note: 'Em Lisboa ou Luanda ouve-se “Estou sim?”. No Brasil atende-se sempre com “Alô?”.',
    examplePT: 'Estou? Sim, sou eu a falar.',
    exampleBR: 'Alô? Sim, sou eu falando.',
    lookupWord: 'ouvir'
  },
  {
    id: 'fixe-legal',
    category: 'expressoes',
    topic: 'Reagir com entusiasmo',
    ptPT: 'Que fixe! · Boa!',
    ptBR: 'Que legal! · Massa! · Bacana!',
    lusofonia: 'fixe (PT/MZ/CV) · nice/bué fixe (Angola) · legal (BR)',
    note: 'São as interjeições mais frequentes entre amigos quando uma ideia agrada.',
    examplePT: 'Vens connosco? Que fixe!',
    exampleBR: 'Você vem com a gente? Que legal!',
    lookupWord: 'feliz'
  },
  {
    id: 'pois-nao',
    category: 'expressoes',
    topic: 'Atenção: “Pois não”',
    ptPT: 'Em Portugal soa raro; usa-se “Com certeza / Diga”',
    ptBR: 'No Brasil significa “Sim, com todo o gosto!”',
    lusofonia: 'Um clássico falso amigo entre variedades',
    note: 'Numa loja brasileira, “Pois não?” significa disponibilidade imediata para ajudar.',
    examplePT: 'Bom dia! Em que posso ajudar?',
    exampleBR: 'Bom dia! Pois não, em que posso ajudar?',
    lookupWord: 'responder'
  }
];

const LUSOPHONE_QUIZ = [
  {
    category: 'gramatica',
    question: 'Qual destas frases está escrita no padrão quotidiano de Portugal para “I am studying”?',
    options: ['Estou a estudar português.', 'Estou estudando português.', 'Eu fico estudou português.'],
    answer: 0,
    audioPhrase: 'Estou a estudar português.',
    audioLocale: 'pt-PT',
    explanation: 'Em Portugal utiliza-se a construção “estar a + infinitivo” (“estou a estudar”); no Brasil predomina o gerúndio (“estou estudando”).'
  },
  {
    category: 'vocabulario',
    question: 'Num café do Porto, se alguém pedir “um cimbalino”, o que vai receber?',
    options: ['Um sumo de laranja natural', 'Um café expresso', 'Um pequeno-almoço completo'],
    answer: 1,
    audioPhrase: 'Traga-me um cimbalino, por favor.',
    audioLocale: 'pt-PT',
    explanation: 'No Porto diz-se “um cimbalino” (em referência às antigas máquinas La Cimbali), enquanto em Lisboa se pede “uma bica”.'
  },
  {
    category: 'vocabulario',
    question: 'Qual é o equivalente no Brasil para “pequeno-almoço” e “frigorífico”?',
    options: ['Café da manhã e geladeira', 'Almoço leve e freezer', 'Lanche da manhã e fogão'],
    answer: 0,
    audioPhrase: 'Tomo café da manhã e abro a geladeira.',
    audioLocale: 'pt-BR',
    explanation: 'No português brasileiro, a primeira refeição do dia é “café da manhã” e o eletrodoméstico é “geladeira”.'
  },
  {
    category: 'pronuncia',
    question: 'Qual região portuguesa se destaca pelo uso tradicional do ditongo “ou” e palavras como “cimbalino” e “fino”?',
    options: ['Algarve', 'Porto e Norte de Portugal', 'Madeira'],
    answer: 1,
    audioPhrase: 'No Porto o ouro brilha perto do Douro.',
    audioLocale: 'pt-PT',
    explanation: 'No Porto e no Norte conserva-se a distinção de “ou” e usam-se termos próprios como “cimbalino” e “fino”.'
  },
  {
    category: 'cultura',
    question: 'No estado de Minas Gerais (Brasil), a expressão típica de surpresa ou curiosidade é:',
    options: ['Uai!', 'Bica!', 'Morabeza!'],
    answer: 0,
    audioPhrase: 'Uai, esse pão de queijo está ótimo!',
    audioLocale: 'pt-BR',
    explanation: 'Em Minas Gerais (como em Ouro Preto e Belo Horizonte), “Uai!” é uma das interjeições mais características.'
  },
  {
    category: 'vocabulario',
    question: 'Em Moçambique, a palavra “maningue” (muito comum em Maputo) significa:',
    options: ['Pouco', 'Muito / em grande quantidade', 'Transporte marítimo'],
    answer: 1,
    audioPhrase: 'Hoje está maningue calor na avenida.',
    audioLocale: 'pt-PT',
    explanation: '“Maningue” é um termo muito popular do português moçambicano com o sentido de “muito”.'
  },
  {
    category: 'cultura',
    question: 'Qual país asiático tem o português e o tétum como línguas co-oficiais?',
    options: ['Cabo Verde', 'Timor-Leste', 'São Tomé e Príncipe'],
    answer: 1,
    audioPhrase: 'A mesa e a cadeira ficam junto à janela.',
    audioLocale: 'pt-PT',
    explanation: 'Em Timor-Leste (capital Díli), o português e o tétum são as duas línguas oficiais do país.'
  },
  {
    category: 'cultura',
    question: 'Qual cidade brasileira guarda o Encontro das Águas e o Teatro Amazonas no coração da Amazónia?',
    options: ['Manaus', 'Salvador', 'Foz do Iguaçu'],
    answer: 0,
    audioPhrase: 'Os rios correm juntos na Amazónia.',
    audioLocale: 'pt-BR',
    explanation: 'Manaus, capital do Amazonas, fica junto ao Encontro das Águas dos rios Negro e Solimões.'
  },
  {
    category: 'pronuncia',
    question: 'Como soa geralmente o “L” em final de sílaba (como em “Brasil” ou “sol”) no português brasileiro coloquial?',
    options: ['Como um som próximo de /u/ (Brasiu, sou)', 'Como um “r” forte vibrante', 'Não se pronuncia nenhuma vogal antes dele'],
    answer: 0,
    audioPhrase: 'O sol brilha no Brasil e em Portugal.',
    audioLocale: 'pt-BR',
    explanation: 'No Brasil, o “L” em fim de sílaba vocaliza para /w/ (“Brasiu”, “sou”), enquanto em Portugal conserva a lateral velar.'
  },
  {
    category: 'pronuncia',
    question: 'Qual traço fonético é partilhado entre Lisboa, Rio de Janeiro e Luanda em palavras como “dois” ou “festa”?',
    options: ['O “s” em fim de sílaba soa chiante (/ʃ/)', 'Não existem vogais nasais', 'Todas as palavras terminam em vogal aberta'],
    answer: 0,
    audioPhrase: 'Estes dois livros estão na festa.',
    audioLocale: 'pt-PT',
    explanation: 'O “s” chiante em final de sílaba aproxima sonoramente o falar de Lisboa, do Rio de Janeiro e de Luanda.'
  },
  {
    category: 'gramatica',
    question: 'Num diálogo informal brasileiro, qual posição do pronome é mais natural em início de frase?',
    options: ['Me liga mais tarde!', 'Liga-me mais tarde! (com ênclise)', 'Ligando-me-ia sempre!'],
    answer: 0,
    audioPhrase: 'Me liga quando estiver chegando!',
    audioLocale: 'pt-BR',
    explanation: 'Na fala brasileira prefere-se a próclise (“Me liga”, “Te vejo”), enquanto em Portugal a ênclise (“Liga-me”, “Vejo-te”) é a norma em frases afirmativas.'
  },
  {
    category: 'cultura',
    question: 'Em São Tomé e Príncipe, que expressão resume a filosofia tranquila da ilha?',
    options: ['Leve-leve', 'Cimbalino', 'Festa rija'],
    answer: 0,
    audioPhrase: 'Aqui vivemos tudo com calma, leve-leve.',
    audioLocale: 'pt-PT',
    explanation: '“Leve-leve” é a expressão típica de São Tomé e Príncipe que significa viver com serenidade, calma e cuidado.'
  }
];

function linguaLandmarkSvg(id, city, country) {
  const palettes = {
    'pt-coimbra': { sky: '#e6eff3', sea: '#2c6b82', sun: '#e3b252', hill: '#5c816f', city: '#fffaf0', accent: '#9e4738' },
    'pt-evora': { sky: '#f6ebd7', sea: '#8aa07a', sun: '#e09a3e', hill: '#a38d58', city: '#fffdf7', accent: '#2c6475' },
    'pt-acores': { sky: '#e2f0ed', sea: '#1f6478', sun: '#eab84f', hill: '#2c6e50', city: '#ffffff', accent: '#276477' },
    'br-manaus': { sky: '#e4f2e8', sea: '#1d6952', sun: '#e8b646', hill: '#27693f', city: '#fff7e8', accent: '#c95c3c' },
    'br-recife': { sky: '#e7f2f4', sea: '#1f7080', sun: '#ebae42', hill: '#4f8b67', city: '#fff5e4', accent: '#d15a47' },
    'br-ouropreto': { sky: '#f4ece0', sea: '#51735a', sun: '#e2a346', hill: '#3e6b4f', city: '#fffcf4', accent: '#9c4e38' },
    luanda: { sky: '#f4e6d2', sea: '#286477', sun: '#e08d4f', hill: '#b8764b', city: '#f7f1e3', accent: '#c95c3c' },
    bissau: { sky: '#e8efe6', sea: '#2c6b6f', sun: '#eab44c', hill: '#6e8c68', city: '#f9f5ea', accent: '#b85b3f' },
    saotome: { sky: '#e3f1ec', sea: '#1e6968', sun: '#e8b948', hill: '#2c6d4d', city: '#fff8ec', accent: '#3d8b65' },
    dili: { sky: '#e6eff3', sea: '#215f7c', sun: '#e6a54b', hill: '#4b7869', city: '#fbf8f0', accent: '#276477' }
  };
  const p = palettes[id] || palettes.dili;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 540" role="img" aria-label="${city}, ${country}">
    <defs>
      <linearGradient id="sky_${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${p.sky}"/>
        <stop offset="100%" stop-color="#fffdf8"/>
      </linearGradient>
    </defs>
    <rect width="800" height="540" fill="url(#sky_${id})"/>
    <circle cx="620" cy="118" r="52" fill="${p.sun}" opacity="0.88"/>
    <path d="M0 300 Q170 215 360 275 T800 260 V360 H0 Z" fill="${p.hill}" opacity="0.45"/>
    <path d="M0 325 Q230 260 470 305 T800 295 V375 H0 Z" fill="${p.hill}" opacity="0.72"/>
    <rect y="365" width="800" height="175" fill="${p.sea}"/>
    <path d="M40 405 Q170 392 300 405 T560 405 T780 402" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.32" stroke-linecap="round"/>
    <path d="M80 448 Q220 434 360 448 T680 445" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.22" stroke-linecap="round"/>
    <rect x="75" y="295" width="76" height="72" rx="4" fill="${p.city}" stroke="#26352d22"/>
    <polygon points="69,295 113,262 157,295" fill="${p.accent}"/>
    <rect x="168" y="278" width="92" height="89" rx="4" fill="${p.city}" stroke="#26352d22"/>
    <rect x="184" y="298" width="18" height="24" rx="3" fill="${p.sea}" opacity="0.45"/>
    <rect x="220" y="298" width="18" height="24" rx="3" fill="${p.sea}" opacity="0.45"/>
    <rect x="278" y="305" width="64" height="62" rx="4" fill="${p.city}" stroke="#26352d22"/>
    <polygon points="274,305 310,280 346,305" fill="${p.sun}"/>
    <rect x="360" y="290" width="84" height="77" rx="4" fill="${p.city}" stroke="#26352d22"/>
    <path d="M510 365 C512 315 538 282 560 278 C544 294 538 328 538 365 Z" fill="#2c5d43"/>
    <path d="M532 280 Q502 260 482 282 M534 278 Q566 254 586 276 M533 276 Q532 246 552 240" fill="none" stroke="#2c5d43" stroke-width="6" stroke-linecap="round"/>
    <path d="M580 422 L668 422 L652 442 L592 442 Z" fill="${p.city}" stroke="#26352d33"/>
    <path d="M622 422 V372 L658 414 Z" fill="${p.sun}"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
