// Textos próprios de cada empreendimento (SEO/GEO).
// "sobre": o empreendimento, com base na ficha técnica (fonte: catálogo 11/2026).
// "regiao": contexto do bairro, compartilhado entre empreendimentos da mesma região.
// Para editar, mude o texto aqui; a página /imoveis/<slug> mostra automaticamente.

const REGIOES = {
  itaquera:
    "Itaquera fica na Zona Leste de São Paulo e é um dos bairros mais bem servidos de transporte da região. A Estação Corinthians-Itaquera reúne o Metrô (Linha 3-Vermelha) e a CPTM (Linha 11-Coral), e a Av. José Pinheiro Borges liga o bairro ao Tatuapé e ao centro. Perto dali estão a Neo Química Arena, o Shopping Metrô Itaquera e o Parque do Carmo. A Alpha7 tem escritório em Itaquera e conhece bem a região.",
  mooca:
    "A Mooca é um bairro tradicional da Zona Leste, perto do centro de São Paulo, com comércio forte, escolas, hospitais e acesso ao Metrô pela Linha 3-Vermelha. É uma opção para quem quer morar em região consolidada sem se afastar das principais vias da cidade.",
  santoAmaro:
    "Santo Amaro é um dos centros comerciais da Zona Sul de São Paulo, com Metrô (Linha 5-Lilás), trem da CPTM (Linha 9-Esmeralda) e corredores de ônibus. A região concentra empregos, comércio e serviços, o que facilita o dia a dia de quem trabalha na Zona Sul.",
  penha:
    "A Penha é um bairro tradicional da Zona Leste, com comércio de rua, serviços e acesso ao Metrô pela Linha 3-Vermelha. Fica a poucas estações do Tatuapé e do centro, o que atrai quem quer morar na Zona Leste com boa ligação com o resto da cidade.",
  patriarca:
    "O Patriarca fica na Zona Leste de São Paulo e é atendido pela Estação Patriarca, da Linha 3-Vermelha do Metrô. É um bairro residencial, com comércio de bairro e ligação rápida com Itaquera, Penha e Tatuapé.",
  sacoma:
    "A região do Sacomã, na Zona Sul de São Paulo, é atendida pela Linha 2-Verde do Metrô e pelo corredor de ônibus Expresso Tiradentes, o que facilita o acesso à Vila Mariana, à Paulista e ao centro. O bairro tem comércio, escolas e serviços em crescimento.",
  jabaquara:
    "O Jabaquara fica na Zona Sul de São Paulo e é ponto final da Linha 1-Azul do Metrô, com terminal de ônibus intermunicipal ao lado. Isso dá acesso direto ao centro e à região da Paulista, além do ABC e do litoral.",
  freguesia:
    "A Freguesia do Ó é um dos bairros mais antigos da Zona Norte de São Paulo, com centrinho histórico, comércio de bairro e acesso às marginais. É uma opção para quem trabalha na Zona Norte ou na Zona Oeste.",
  parqueDoCarmo:
    "O Parque do Carmo fica na Zona Leste de São Paulo, ao lado de um dos maiores parques da cidade, com áreas verdes e espaços de lazer. A região é vizinha de Itaquera, onde ficam a Estação Corinthians-Itaquera (Metrô e CPTM) e o Shopping Metrô Itaquera.",
  guarulhos:
    "Bonsucesso é um bairro de Guarulhos, na Região Metropolitana de São Paulo. Guarulhos tem comércio e indústria fortes e é uma alternativa para quem trabalha na cidade ou na Zona Leste e Zona Norte de São Paulo.",
  pirituba:
    "Pirituba fica na região noroeste de São Paulo e é atendida pela Linha 7-Rubi da CPTM, com acesso às rodovias Anhanguera e Bandeirantes. É um bairro residencial em crescimento, com comércio e serviços próprios.",
  cidadeAdemar:
    "A Cidade Ademar fica na Zona Sul de São Paulo, com comércio de bairro, escolas e linhas de ônibus que ligam a região ao Jabaquara, a Santo Amaro e ao centro.",
  limao:
    "O Limão fica na Zona Norte de São Paulo, perto da Marginal Tietê, o que facilita o acesso ao centro, à Zona Oeste e às rodovias. É um bairro residencial com comércio e serviços de bairro.",
  vilaCosmopolita:
    "A Vila Cosmopolita fica na Zona Leste de São Paulo, em região residencial com comércio de bairro e linhas de ônibus que ligam aos terminais e estações da Zona Leste.",
  butanta:
    "O Butantã fica na Zona Oeste de São Paulo, região que reúne a Cidade Universitária (USP) e o acesso à Rodovia Raposo Tavares. É uma alternativa para quem estuda ou trabalha na Zona Oeste.",
  vilaGuilherme:
    "A Vila Guilherme fica na Zona Norte de São Paulo, perto da Marginal Tietê e de grandes centros de compras e eventos da região, com fácil acesso ao centro e à Zona Leste.",
  itaimPaulista:
    "O Itaim Paulista fica no extremo leste de São Paulo e é atendido pela Linha 12-Safira da CPTM. É um bairro residencial com comércio próprio e ligação por trem com o Brás e o centro.",
  matarazzo:
    "O Jardim Matarazzo fica na Zona Leste de São Paulo, na região de Ermelino Matarazzo, com comércio de bairro e acesso por ônibus e trem às demais regiões da Zona Leste.",
  saoMateus:
    "São Mateus é um bairro da Zona Leste de São Paulo, com comércio forte ao longo da Av. Sapopemba e da Av. Mateo Bei. A região é atendida por terminal de ônibus e pela Linha 15-Prata do monotrilho, que segue em direção à Vila Prudente.",
  borbaGato:
    "A Chácara Santo Antônio fica na Zona Sul de São Paulo, região de escritórios e serviços próxima a Santo Amaro. O nome do empreendimento faz referência à Estação Borba Gato, da Linha 5-Lilás do Metrô.",
  arturAlvim:
    "Artur Alvim fica na Zona Leste de São Paulo e tem estação própria na Linha 3-Vermelha do Metrô, entre Itaquera e Patriarca. É um bairro residencial, com comércio de bairro e ligação direta com o centro.",
  camposEliseos:
    "Campos Elíseos fica no centro de São Paulo, perto da Estação da Luz e da Sala São Paulo, com acesso a várias linhas de Metrô e CPTM. É uma opção para quem quer morar perto do trabalho e dos serviços do centro.",
  bras: "O Brás fica entre o centro e a Zona Leste de São Paulo e é um dos principais polos de comércio da cidade. A Estação Brás reúne Metrô (Linha 3-Vermelha) e várias linhas da CPTM, o que dá acesso rápido a quase toda a cidade.",
  guaianases:
    "Guaianases fica no extremo leste de São Paulo e é atendido pela Linha 11-Coral da CPTM, que liga o bairro a Itaquera, ao Tatuapé e ao Brás. É um bairro residencial com comércio próprio.",
  altoIpiranga:
    "O Alto do Ipiranga fica na Zona Sul de São Paulo e tem estação própria na Linha 2-Verde do Metrô, que leva à Vila Mariana e à Av. Paulista. É um bairro residencial consolidado, na mesma região do Museu do Ipiranga e do Parque da Independência.",
  cidadeTiradentes:
    "Cidade Tiradentes fica no extremo leste de São Paulo, com terminal de ônibus que liga o bairro a Guaianases, Itaquera e São Mateus. O bairro é conhecido pelos grandes conjuntos habitacionais e tem recebido novos condomínios.",
  santoAndre:
    "O Jardim do Estádio fica em Santo André, no ABC Paulista. Santo André tem comércio, serviços e empregos próprios, e é uma alternativa para quem trabalha no ABC ou na Zona Sul e Zona Leste de São Paulo.",
  belenzinho:
    "O Belenzinho fica na Zona Leste de São Paulo, entre o Brás e o Tatuapé, e é atendido pela Estação Belém, da Linha 3-Vermelha do Metrô. É um bairro tradicional, perto do centro e com bastante comércio.",
  carrao:
    "A região do Carrão fica na Zona Leste de São Paulo, vizinha do Tatuapé, com comércio, escolas e acesso ao Metrô pela Linha 3-Vermelha. É uma das regiões mais procuradas da Zona Leste para morar.",
  saoMiguel:
    "São Miguel Paulista fica na Zona Leste de São Paulo, com comércio forte ao longo da Av. Marechal Tito e acesso à Linha 12-Safira da CPTM. É um dos centros comerciais do extremo leste da cidade.",
  saoBernardo:
    "Ferrazópolis fica em São Bernardo do Campo, no ABC Paulista. A cidade tem comércio, indústria e empregos próprios, e é uma alternativa para quem trabalha no ABC ou na Zona Sul de São Paulo.",
  capaoRedondo:
    "O Capão Redondo fica na Zona Sul de São Paulo e é atendido pela Linha 5-Lilás do Metrô, que liga a região a Santo Amaro e à Chácara Klabin. É um bairro com comércio próprio e muitas linhas de ônibus.",
} as const;

type Texto = { sobre: string; regiao: keyof typeof REGIOES };

const TEXTOS: Record<string, Texto> = {
  "casa8-viva-smart-itaquera": {
    sobre:
      "O Viva Smart Itaquera, da Casa8, é um condomínio pronto para morar na Rua Ioneji Matsubayashi, em Itaquera. São apartamentos de 2 dormitórios, de 38,71 a 41,30 m², com 1 vaga, enquadrados como HIS (Habitação de Interesse Social). O lazer inclui piscina, churrasqueira, espaço gourmet, quadra, horta, espaço pet, brinquedoteca e salão de jogos. Por estar pronto, é uma opção para quem quer se mudar logo, sem esperar obra.",
    regiao: "itaquera",
  },
  "eccoinc-onca-pintada": {
    sobre:
      "O Onça Pintada, da Eccoinc, está em obras na Rua Ponte Alta, 486, em Ferrazópolis, São Bernardo do Campo. Tem apartamentos de 2 dormitórios, de 38,92 a 44,53 m², com opções de vaga de carro ou de moto, dentro do Minha Casa Minha Vida. O condomínio aposta em áreas abertas: praça dos ipês, pista de caminhada, quadra gramada, boulevard, academia da 3ª idade, pet place, além de salão de festas, espaço gourmet e brinquedoteca.",
    regiao: "saoBernardo",
  },
  "emccamp-atlas-sacoma": {
    sobre:
      "O Atlas Sacomã, da Emccamp, está em obras na Rua Olympia Semeraro, 219, no Jardim Santa Emília, região do Sacomã. São apartamentos de 2 dormitórios, de 41,77 a 45,27 m², com opções de vaga de carro ou de moto, dentro do Minha Casa Minha Vida. A previsão de entrega da incorporadora é outubro de 2028. O lazer tem piscina adulto e infantil com deck molhado, academia, espaço gourmet com churrasqueira, quadra de areia, pomar, mini market e pet place.",
    regiao: "sacoma",
  },
  "emccamp-mob-campo-limpo": {
    sobre:
      "O Mob Campo Limpo, da Emccamp, está em obras na Rua Rudolf Alt, 40, no Capão Redondo. Tem apartamentos de 2 dormitórios, de 37,99 e 39,47 m², sem vaga de garagem, dentro do Minha Casa Minha Vida, com previsão de entrega em agosto de 2028. O condomínio tem piscina adulto e infantil, academia, coworking, lavanderia, mini market, salão de festas e espaço gourmet com churrasqueira.",
    regiao: "capaoRedondo",
  },
  "emccamp-nostro-mooca": {
    sobre:
      "O Nostro Mooca, da Emccamp, está pronto para morar na Rua da Mooca, 1.678. Tem apartamentos de 2 e 3 dormitórios com suíte, de 40 a 55 m², com opções de vaga, dentro do Minha Casa Minha Vida. O lazer é um dos mais completos do catálogo: piscina adulto de 24 m, quadra de beach tennis, pista de cooper, cinema, espaço gamer, estúdio de gravação, coworking, sport bar, pet care e mini market.",
    regiao: "mooca",
  },
  "emccamp-origem-itaquera": {
    sobre:
      "O Origem Itaquera, da Emccamp, está em obras na Rua Agrimensor Sugaya, 842, na Colônia, região de Itaquera. São apartamentos de 2 dormitórios com varanda, de 40,81 a 45,30 m², com opções de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em janeiro de 2028. O lazer tem piscina adulto e infantil, dois salões de festas, churrasqueira gourmet, quadra, academia, coworking, pomar e horta, pet place e mini market.",
    regiao: "itaquera",
  },
  "emccamp-sinfonia-santo-amaro": {
    sobre:
      "O Sinfonia Santo Amaro, da Emccamp, está em obras na Rua Ada Negri, 469, em Santo Amaro. Tem apartamentos de 2 e 3 dormitórios, de 41,17 a 69,85 m², com opções de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em fevereiro de 2029. As plantas maiores atendem famílias que precisam de mais espaço. O lazer inclui piscinas, spa, academia, quadra de areia, coworking, pet care, brinquedoteca e mini market.",
    regiao: "santoAmaro",
  },
  "emccamp-vision-penha": {
    sobre:
      "O Vision Penha, da Emccamp, está pronto para morar na Av. Amador Bueno da Veiga, 1.127, na Vila Santana, região da Penha. São apartamentos de 2 dormitórios, com opção de suíte, de 43 a 47 m², com opções de vaga, dentro do Minha Casa Minha Vida. O condomínio tem piscina adulto e infantil, academia, espaço yoga, coworking, espaço delivery, mini market, pet place e churrasqueira.",
    regiao: "penha",
  },
  "graal-brisas-da-praca-patriarca": {
    sobre:
      "O Brisas da Praça Patriarca, da Graal, é um lançamento na Praça Goiânia, 90, no Patriarca. Tem apartamentos de 2 a 3 dormitórios, de 42 a 83 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em setembro de 2029. O lazer inclui rooftop, piscina adulto e infantil, quadra, coworking, espaço delivery, salão de festas e brinquedoteca. Comprar na fase de lançamento costuma dar mais prazo para a entrada.",
    regiao: "patriarca",
  },
  "graal-hug-serenity": {
    sobre:
      "O Hug Serenity, da Graal, é um lançamento na Rua Botuporã, 511, em Itaquera. Tem apartamentos de 2 a 3 dormitórios, de 35 a 92 m², com opção de vaga, dentro do Minha Casa Minha Vida. A variedade de plantas atende desde o primeiro imóvel até famílias maiores. O lazer tem rooftop, sauna, piscina adulto e infantil, quadra, coworking, pet place e espaço delivery.",
    regiao: "itaquera",
  },
  "graal-lyon-penha": {
    sobre:
      "O Lyon Penha, da Graal, é um lançamento na Rua São Serafim, 326, na Penha de França. Tem apartamentos de 1 a 3 dormitórios, de 28 a 152 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em setembro de 2029. É uma das maiores variedades de planta do catálogo. O lazer tem piscina adulto e infantil, academia, coworking, quadra, pet care, redário e espaço gourmet.",
    regiao: "penha",
  },
  "graal-parque-home-resort": {
    sobre:
      "O Graal Parque Home Resort é um lançamento na Av. Afonso de Sampaio e Sousa, 1884, em Itaquera. Tem apartamentos de 2 dormitórios, de 38 a 80 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em outubro de 2029. O condomínio tem proposta de clube: piscina adulto e infantil, academia, quadra, coworking, pet place, redário, salão de jogos e espaço gourmet.",
    regiao: "itaquera",
  },
  "graal-pulse-itaquera": {
    sobre:
      "O Pulse Itaquera, da Graal, está em obras na Rua Victório Santim, 663, em Itaquera. Tem apartamentos de 1 a 3 dormitórios, de 26 a 87 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em março de 2029. Serve tanto a quem mora sozinho quanto a famílias. O lazer inclui piscina adulto e infantil, quadra, coworking, pet place, espaço delivery, redário e espaço gourmet.",
    regiao: "itaquera",
  },
  "kallas-arena-kz-itaquera-1": {
    sobre:
      "O Arena KZ Itaquera 1ª fase, da Kallas, está pronto para morar na Av. José Pinheiro Borges, em Itaquera. Tem apartamentos de 2 e 3 dormitórios, de 38 a 42 m², com opções com ou sem vaga, enquadrados como HIS (Habitação de Interesse Social). O lazer tem piscina, skate park, beach sports, fitness, coworking, espaço gourmet e brinquedoteca. Por estar pronto, permite mudança rápida.",
    regiao: "itaquera",
  },
  "kallas-arena-kz-itaquera-2": {
    sobre:
      "O Arena KZ Itaquera 2ª fase, da Kallas, está pronto para morar na Rua Eng. Sidney A. de Moraes, 12, em Itaquera. São apartamentos de 2 dormitórios com varanda grill, de 38 e 39 m², com opções com ou sem vaga, enquadrados como HIS (Habitação de Interesse Social). O lazer inclui piscina, solarium, espaço lareira, skate park, beach sports, fitness, coworking, minimercado, pet place e horta.",
    regiao: "itaquera",
  },
  "kallas-gran-kazzas-sacoma": {
    sobre:
      "O Gran Kazzas Sacomã 1ª fase, da Kallas, está pronto para morar na Av. Dep. Rubens Granja, 331, na Vila Vermelha, região do Sacomã. Tem apartamentos de 1, 2 e 3 dormitórios, de 37 a 60 m², com opções com ou sem vaga. O lazer tem piscina adulto e infantil, quadra, skate park, fitness, salão de festas, coworking, pet care e pet place.",
    regiao: "sacoma",
  },
  "kallas-grand-kazzas-sacoma-club": {
    sobre:
      "O Grand Kazzas Sacomã Club 2ª fase, da Kallas, está pronto para morar na Av. Dep. Rubens Granja, 331, na Vila Vermelha, região do Sacomã. Tem apartamentos de 1, 2 e 3 dormitórios, de 41 a 60 m², com opções com ou sem vaga, enquadrados como HIS (Habitação de Interesse Social). O lazer de clube inclui piscinas, spa, beach sports, chute a gol, skate park, espaço mulher, minimercado, pet care e horta.",
    regiao: "sacoma",
  },
  "kallas-kz-jabaquara": {
    sobre:
      "O KZ Jabaquara, da Kallas, está pronto para morar na Rua Conception Arenal, 447, na Vila Mira, região do Jabaquara. Tem apartamentos de 1 e 2 dormitórios, de 35 a 41 m², com opções com ou sem vaga, enquadrados como HIS (Habitação de Interesse Social). O condomínio tem piscina, sky view, quadra, fitness, coworking, espaço delivery, pet place e horta.",
    regiao: "jabaquara",
  },
  "kallas-kz-vision": {
    sobre:
      "O KZ Vision, da Kallas, está pronto para morar na Rua Barnabé Coutinho, 467, na Freguesia do Ó. Tem apartamentos de 1 e 2 dormitórios, de 36 a 42 m², com opções com ou sem vaga. O lazer inclui piscina, solarium, quadra, fitness interno e externo, coworking, espaço delivery, pet place e horta.",
    regiao: "freguesia",
  },
  "mark-invest-parque-creta": {
    sobre:
      "O Parque Creta, da Mark Invest, está em obras na Avenida Adriano Bertozzi, no Parque do Carmo. Tem apartamentos de 2 dormitórios, de 32,13 a 48,64 m², com ou sem vaga, dentro do Minha Casa Minha Vida. Chama atenção a segurança, com guarita blindada e reconhecimento facial, e o lazer com piscina adulto e infantil, quadra de beach tennis, quadra gramada, pizza bar, food square, espaço mulher e coworking.",
    regiao: "parqueDoCarmo",
  },
  "mrv-gran-arena-itaquera": {
    sobre:
      "O Gran Arena Itaquera, da MRV, está pronto para morar no Complexo Viário Arieta Calfat Khoury Farah, 280, em Itaquera. Tem apartamentos de 2 dormitórios, de 33,42 a 35,33 m², e unidades PCD adaptáveis de 45,74 e 56,51 m², com opções de vaga, dentro do Minha Casa Minha Vida. O lazer tem quadra coberta, churrasqueira, espaço gourmet, salão de festas e espaço kids.",
    regiao: "itaquera",
  },
  "mrv-gran-vista-itaquera": {
    sobre:
      "O Gran Vista Itaquera, da MRV, é um lançamento no Complexo Viário Arieta Farah, 240, em Itaquera. Tem apartamentos de 2 dormitórios, de 33 a 57 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em maio de 2029. O lazer inclui academia, quadra, salão de festas, espaço gourmet, espaço kids, redário, espaço piquenique e gazebo.",
    regiao: "itaquera",
  },
  "mrv-grand-garden": {
    sobre:
      "O Grand Garden, da MRV, é um lançamento na Rua Fernando Luz, 168, em Bonsucesso, Guarulhos. Tem apartamentos de 2 dormitórios, de 33 a 35 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em setembro de 2029. O condomínio tem piscina, academia, quadra, pet place, lavanderia, espaço kids, espaço piquenique e gazebo.",
    regiao: "guarulhos",
  },
  "mrv-nascente-pico-dos-marins": {
    sobre:
      "O Nascente Pico dos Marins, da MRV, está em obras na Rua Igarapé Abelhas, em Pirituba. Tem apartamentos de 2 dormitórios, de 33 a 36 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em fevereiro de 2029. O lazer inclui piscina, quadra, espaço gourmet, salão de festas, espaço kids, pet place e lavanderia.",
    regiao: "pirituba",
  },
  "mrv-parque-holandes": {
    sobre:
      "O Parque Holandês, da MRV, está em obras na Rua Baquirivu, 137, na Cidade Ademar. Tem apartamentos de 2 dormitórios, de 33 a 35 m², sem vaga de garagem, dentro do Minha Casa Minha Vida, e previsão de entrega em outubro de 2028. O condomínio tem academia, coworking, quadra, lavanderia, salão de festas, espaço kids e gazebo.",
    regiao: "cidadeAdemar",
  },
  "mrv-poente-flor-de-maio": {
    sobre:
      "O Poente Flor de Maio, da MRV, está em obras na Av. Raimundo Pereira de Magalhães, 6361, na região de Pirituba. Tem apartamentos de 1 e 2 dormitórios, de 22 a 43 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em julho de 2029. As plantas compactas atendem quem mora sozinho ou casais. O lazer inclui piscina, quadra, salão de jogos, pet place e lavanderia.",
    regiao: "pirituba",
  },
  "mrv-recanto-do-limoeiro": {
    sobre:
      "O Recanto do Limoeiro, da MRV, está em obras na Rua Bernardo Wrona, 17, no Limão. Tem apartamentos de 2 dormitórios, de 32 a 37 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em setembro de 2028. O condomínio tem academia, coworking, lavanderia, espaço gourmet, redário, salão de festas e espaço piquenique.",
    regiao: "limao",
  },
  "mrv-residencial-dos-ipes": {
    sobre:
      "O Residencial dos Ipês, da MRV, está em obras na Rua Carmem Silva, 70, na Vila Cosmopolita. Tem apartamentos de 2 dormitórios, de 34 a 35 m², sem vaga de garagem, dentro do Minha Casa Minha Vida, e previsão de entrega em agosto de 2028. O lazer inclui quadra, espaço gourmet, redário, salão de festas, playground, espaço piquenique e gazebo.",
    regiao: "vilaCosmopolita",
  },
  "mrv-residencial-vivenza": {
    sobre:
      "O Residencial Vivenza, da MRV, está em obras na Rua Adherbal Stresser, 482, no Jardim Arpoador, região do Butantã. Tem apartamentos de 2 dormitórios, de 32 a 36 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em março de 2029. O condomínio tem academia, coworking, lavanderia, salão de jogos, espaço gourmet e salão de festas.",
    regiao: "butanta",
  },
  "mrv-saint-guilherme": {
    sobre:
      "O Saint Guilherme, da MRV, está em obras na Rua José Bernardo Pinto, 864, na Vila Guilherme. Tem apartamentos de 2 dormitórios, de 33 a 37 m², sem vaga de garagem, dentro do Minha Casa Minha Vida, e previsão de entrega em maio de 2029. O lazer inclui piscina, academia, coworking, pet place, espaço gourmet, redário e espaço kids.",
    regiao: "vilaGuilherme",
  },
  "mrv-saint-virginia": {
    sobre:
      "O Saint Virginia, da MRV, está em obras na Rua Monsenhor Salim, 310, no Jardim das Oliveiras, Itaim Paulista. Tem apartamentos de 2 dormitórios, de 32 a 34 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em dezembro de 2028. O condomínio tem academia, quadra, churrasqueira, salão de festas, redário, espaço piquenique e gazebo.",
    regiao: "itaimPaulista",
  },
  "mrv-san-toledo": {
    sobre:
      "O San Toledo, da MRV, está em obras na Rua Flor de Carnaval, 190, no Jardim Matarazzo. Tem apartamentos de 2 dormitórios, de 36 a 40 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em março de 2029. O lazer inclui academia, pet place, espaço gourmet, churrasqueira, redário, espaço kids e espaço piquenique.",
    regiao: "matarazzo",
  },
  "mrv-spazio-saint-francis": {
    sobre:
      "O Spazio Saint Francis, da MRV, está em obras na Rua Ator Paulo Gustavo, 231, em São Mateus. Tem apartamentos de 2 dormitórios, de 34 a 37 m², com opção de vaga, dentro do Minha Casa Minha Vida, e previsão de entrega em outubro de 2028. O condomínio tem piscina, churrasqueira, salão de festas, pet place, redário, espaço piquenique e gazebo.",
    regiao: "saoMateus",
  },
  "mundo-apto-estacao-borba-gato": {
    sobre:
      "O MA Estação Borba Gato, da Mundo Apto, está em obras na Rua do Estilo Barroco, 278, na Chácara Santo Antônio. Tem apartamentos de 1 dormitório com varanda ou garden, de 25 a 36 m², e de 2 dormitórios com varanda, de 36 m², enquadrados como HIS (Habitação de Interesse Social), com previsão de entrega em abril de 2029. O lazer inclui piscina com deck molhado, lounge rooftop, cine outdoor, fire place, coworking, lavanderia e mini market.",
    regiao: "borbaGato",
  },
  "neon-abdon-batista": {
    sobre:
      "O Neon Abdon Batista, do Grupo Joal, está em obras em Artur Alvim. Tem apartamentos de 1 a 3 dormitórios, de 29,69 a 66,97 m², com opção de vaga em unidades selecionadas, dentro do Minha Casa Minha Vida, e previsão de entrega em novembro de 2027, uma das mais próximas do catálogo. O condomínio tem academia e área gourmet com churrasqueira.",
    regiao: "arturAlvim",
  },
  "planoeplano-barao-de-campinas": {
    sobre:
      "O Centro&Barão de Campinas, da Plano&Plano, está em obras na Rua Barão de Campinas, 305, em Campos Elíseos. Tem apartamentos de 1 e 2 dormitórios, de 26 a 34 m², dentro do Minha Casa Minha Vida, com previsão de entrega em outubro de 2028. O lazer inclui piscina adulto e infantil, coworking, lavanderia, minimercado, espaço delivery, pet place e redário.",
    regiao: "camposEliseos",
  },
  "planoeplano-itaquera-amoreira": {
    sobre:
      "O Plano&Itaquera Amoreira, da Plano&Plano, está em obras na Rua Ioneji Matsubayashi, em Itaquera. Tem apartamentos de 2 dormitórios, de 31 a 34 m², sem vaga de garagem, dentro do Minha Casa Minha Vida, e previsão de entrega em abril de 2029. O condomínio tem piscina adulto e infantil, sala de ginástica, quadra, coworking, pet care, redário e espaço delivery.",
    regiao: "itaquera",
  },
  "planoeplano-itaquera-ipe": {
    sobre:
      "O Plano&Itaquera Ipê, da Plano&Plano, está em obras na Rua Ioneji Matsubayashi, em Itaquera. Tem apartamentos de 2 dormitórios, de 32 a 34 m², sem vaga de garagem, dentro do Minha Casa Minha Vida, e previsão de entrega em agosto de 2028. O lazer inclui piscina adulto, quadra, coworking, pet care, salão de festas e brinquedoteca.",
    regiao: "itaquera",
  },
  "planoeplano-unni-bras": {
    sobre:
      "O Unni Brás, da Plano&Plano, está em obras na Rua Alegria, 200, no Brás. Tem apartamentos de 1 dormitório, de 33 a 62 m², dentro do Minha Casa Minha Vida, com previsão de entrega em junho de 2028. É uma opção para quem quer morar perto do centro e do trabalho. O lazer inclui rooftop, sauna, piscina adulto e infantil, coworking, lavanderia, pet care e espaço delivery.",
    regiao: "bras",
  },
  "s-quatro-full-guaianases": {
    sobre:
      "O Full Guaianases, da S.Quatro, está pronto para morar na Rua Cruz do Espírito Santo, em Guaianases. Tem apartamentos de 2 dormitórios, de 32 e 40 m², com opções de varanda e de vaga, dentro do Minha Casa Minha Vida. O condomínio tem piscina, sky lounge, quadra, fitness, coworking, espaço beleza, sala dos jovens e lavanderia.",
    regiao: "guaianases",
  },
  "tegra-ypy-alto-do-ipiranga": {
    sobre:
      "O YPY Alto do Ipiranga, da Tegra, está pronto para morar na Rua Marquês de Olinda, 336, no Alto do Ipiranga. Tem apartamentos de 2 dormitórios com 1 suíte, de 65 e 68 m², e de 3 dormitórios com 1 suíte, de 80 e 81 m², todos com 1 vaga. É uma opção de médio padrão para famílias. O lazer inclui piscina, fitness e funcional, coworking, churrasqueira com forno de pizza, horta, pet place e quadra recreativa.",
    regiao: "altoIpiranga",
  },
  "tenda-dandara": {
    sobre:
      "O Dandara, da Tenda, está em obras na Rua Santa Maria de Trastevere, na Chácara Santa Etelvina, Cidade Tiradentes. Tem apartamentos de 2 dormitórios, com opção de varanda, de 31,38 a 33,38 m², dentro do Minha Casa Minha Vida, e previsão de entrega em setembro de 2028. O lazer inclui quadra gramada, churrasqueira gourmet, fitness, sport bar, espaço office, espaço teen, pet place e mini market.",
    regiao: "cidadeTiradentes",
  },
  "tenda-jerivas": {
    sobre:
      "O Jerivás, da Tenda, está em obras na Rua Adriano Bertozzi, 950, no Parque do Carmo. Tem apartamentos de 2 dormitórios, de 31,20 e 31,42 m², dentro do Minha Casa Minha Vida, e previsão de entrega em fevereiro de 2029. O condomínio tem fitness interno e externo, sport bar, espaço office, espaço teen, churrasqueira gourmet, pet place e espaço delivery com mini market.",
    regiao: "parqueDoCarmo",
  },
  "tenda-palermo": {
    sobre:
      "O Palermo, da Tenda, está em obras em Cidade Tiradentes. Tem apartamentos de 2 dormitórios, de 31,20 a 31,64 m², em 2 torres de térreo mais 16 andares, dentro do Minha Casa Minha Vida, com previsão de entrega em outubro de 2027, uma das mais próximas do catálogo. Consulte um corretor da Alpha7 para endereço e itens de lazer.",
    regiao: "cidadeTiradentes",
  },
  "tenda-panorama": {
    sobre:
      "O Panorama, da Tenda, está em obras na Rua Adriático, 541, no Jardim do Estádio, Santo André. Tem apartamentos de 2 dormitórios, de 31,38 a 33,90 m², com e sem varanda, com vaga coberta ou descoberta, dentro do Minha Casa Minha Vida, e previsão de entrega em maio de 2028. O lazer inclui play pet, horta, praça dos sabores, churrasqueira gourmet, fitness e espaço office.",
    regiao: "santoAndre",
  },
  "tenda-reserva-sacoma": {
    sobre:
      "O Reserva Sacomã, da Tenda, está em obras na Rua José Paulino dos Santos, 166, no Jardim Clímax, região do Sacomã. Tem apartamentos de 2 dormitórios, de 31,26 a 33,27 m², com e sem varanda, dentro do Minha Casa Minha Vida, e previsão de entrega em junho de 2029. O condomínio tem piscina adulto e infantil, quadra de streetball, fitness, salão de festas com coworking, espaço teen, lavanderia e pet place.",
    regiao: "sacoma",
  },
  "vibra-belenzinho": {
    sobre:
      "O Belenzinho, da Vibra, é um lançamento na Rua Professor Rodolfo São Tiago, 200, no Belenzinho. Tem apartamentos de 1 e 2 dormitórios, de 27 a 43 m², dentro do Minha Casa Minha Vida, com previsão de entrega em março de 2029. Consulte um corretor da Alpha7 para vagas e itens de lazer.",
    regiao: "belenzinho",
  },
  "vibra-conselheiro-carrao": {
    sobre:
      "O Conselheiro Carrão, da Vibra, está em obras na Rua Diamante Preto, 956, na Chácara Califórnia, região do Carrão. Tem apartamentos de 1 e 2 dormitórios com varanda, de 26 a 42 m², dentro do Minha Casa Minha Vida, com previsão de entrega em outubro de 2028. O lazer inclui piscina adulto e infantil, academia, miniquadra, salão gourmet com coworking, espaço beleza, espaço luau, pet care e minimercado.",
    regiao: "carrao",
  },
  "vibra-estacao-sao-mateus": {
    sobre:
      "O Estação São Matheus, da Vibra, está em obras na Av. Sapopemba, 15.997, esquina com a Rua Rhéa, em São Mateus. Tem apartamentos de 2 dormitórios, de 32 a 37 m², dentro do Minha Casa Minha Vida, com previsão de entrega em novembro de 2027, uma das mais próximas do catálogo. Consulte um corretor da Alpha7 para vagas e itens de lazer.",
    regiao: "saoMateus",
  },
  "vibra-marechal-tito": {
    sobre:
      "O Marechal Tito, da Vibra, está em obras na Av. Marechal Tito, 3.000, em São Miguel Paulista. Tem apartamentos de 2 dormitórios, de 32 a 37 m², dentro do Minha Casa Minha Vida, com previsão de entrega em julho de 2027. O condomínio tem piscina adulto e infantil, academia, miniquadra, salão gourmet com coworking, espaço beleza, pet care e minimercado.",
    regiao: "saoMiguel",
  },
  "vibra-origem-mooca": {
    sobre:
      "O Origem Mooca, da Vibra, é um lançamento na Rua Frei Gaspar, 140, na Mooca. Tem apartamentos de 1 e 2 dormitórios, de 27 a 46 m², dentro do Minha Casa Minha Vida. Consulte um corretor da Alpha7 para previsão de entrega, vagas e itens de lazer.",
    regiao: "mooca",
  },
};

export const FECHAMENTO =
  "Os valores, a disponibilidade e o enquadramento em programas habitacionais dependem da análise de crédito e mudam com frequência. Fale com um consultor da Alpha7 para simular as condições e comparar com outras opções da região, sem custo.";

/** Parágrafos do texto "Sobre o empreendimento", ou null se não houver texto. */
export function textoEmpreendimento(slug: string): string[] | null {
  const t = TEXTOS[slug];
  if (!t) return null;
  return [t.sobre, REGIOES[t.regiao], FECHAMENTO];
}

export const SLUGS_COM_TEXTO = Object.keys(TEXTOS);
