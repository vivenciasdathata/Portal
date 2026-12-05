// Modelos de etapas que a terapeuta aplica com um toque.
// Cada função devolve a lista de itens (sem consulente_id/ordem, que o painel completa).

export const MODELOS = {
  investigacao: {
    nome: "Fase 1 — Sua queixa e o nosso caminho",
    itens: () => [
      { secao: "Investigação", tipo: "texto", fase: 1, subtitulo: "Nosso ponto de partida", titulo: "Sua queixa e o nosso caminho", descricao: "[Escreva aqui, com as suas palavras, o que a consulente trouxe como queixa e a proposta de como seguiremos juntas no trabalho integrativo. Lembre-se: ela vai ler este texto.]", dados: { eyebrow_secao: "Fase 1" } },
      { secao: "Investigação", tipo: "pdf", fase: 1, modo: "consultar", subtitulo: "Proposta de acompanhamento", titulo: "Meu plano integrativo", descricao: "O caminho que vamos percorrer juntas, preparado especialmente para você.", dados: { botao: "Abrir meu plano" } },
    ],
  },
  sentido_biologico: {
    nome: "Primeira vivência — Sentido Biológico",
    itens: () => [
      { secao: "Sentido Biológico", tipo: "pdf", titulo: "Seu material", descricao: "Um documento pessoal, preparado para o seu processo.", fase: 2, modo: "consultar", dimensoes: ["Emocional", "Mental"], dados: { eyebrow_secao: "Primeira vivência", botao: "Consultar meu material" } },
      { secao: "Sentido Biológico", tipo: "audio", subtitulo: "Áudio 01", titulo: "Preparação", descricao: "Prepare seu ambiente e conheça as orientações para iniciar sua vivência.", url: "https://youtu.be/SWm2YRnjkO8", capa: "img/audio-01.jpg", fase: 2, modo: "vivenciar", dimensoes: ["Emocional", "Mental"], dados: { audio: "audio/audio-01-preparacao.m4a", botao: "Ouvir áudio 01", guia: "img/guia-preparacao.jpg", guia_titulo: "Ver guia visual de preparação" } },
      { secao: "Sentido Biológico", tipo: "audio", subtitulo: "Áudio 02", titulo: "Decodificação do Sintoma", descricao: "Explore as reflexões e faça suas anotações para a próxima etapa.", url: "https://youtu.be/eXo3Z7OGYeU", capa: "img/audio-02.jpg", fase: 2, modo: "vivenciar", dimensoes: ["Emocional", "Mental"], dados: { audio: "audio/audio-02-decodificacao.m4a", botao: "Ouvir áudio 02" } },
      { secao: "Sentido Biológico", tipo: "audio", subtitulo: "Áudio 03", titulo: "Liberação", descricao: "Acompanhe a condução da etapa final da sua vivência.", url: "https://youtu.be/OKVATvgj9vM", capa: "img/audio-03.jpg", fase: 2, modo: "vivenciar", dimensoes: ["Emocional", "Mental"], dados: { audio: "audio/audio-03-liberacao.m4a", botao: "Ouvir áudio 03" } },
      { secao: "Sentido Biológico", tipo: "relato", fase: 2, subtitulo: "Depois das vivências", titulo: "Compartilhe seu relato", descricao: "Ao concluir as três etapas, compartilhe comigo o seu relato com as percepções que surgiram. Você escolhe como se expressar: texto, áudio ou vídeo.\n\nA partir dele, vou elaborar os próximos passos da sua jornada, de forma totalmente personalizada." },
    ],
  },
  relatorio: {
    nome: "Relatório de acompanhamento integrativo",
    itens: () => [
      { secao: "Integração e sustentação", tipo: "pdf", fase: 4, modo: "consultar", subtitulo: "Relatório de acompanhamento integrativo", titulo: "Uma jornada de consciência e integração", descricao: "Um olhar cuidadoso sobre o caminho que percorremos juntas, preparado especialmente para você.", dados: { eyebrow_secao: "Nova etapa", botao: "Acessar meu relatório" } },
    ],
  },
  jornada21: {
    nome: "Jornada de 21 dias — O reencontro com a minha essência",
    itens: () => [
      { secao: "Integração e sustentação", tipo: "meditacao", subtitulo: "Sustentação consciente · Jornada de 21 dias", titulo: "O reencontro com a minha essência", descricao: "Após tudo o que vivenciamos até aqui, iniciamos uma nova etapa, dedicada à integração e à sustentação das transformações.\n\nDurante os próximos 21 dias, convido você a reservar um momento diário de conexão consigo mesma, cultivando presença, autenticidade e acolhimento.", url: "", capa: "img/capa-meditacao.jpg", fase: 4, modo: "vivenciar", dimensoes: ["Espiritual", "Emocional"], dados: { eyebrow_secao: "Nova etapa", botao: "Iniciar minha meditação", checklist: ["Consegui desacelerar e estar presente", "Senti minha respiração encontrar o próprio ritmo", "Reconheci uma força que já existe em mim", "Usei meu gesto de reconexão", "As afirmações fizeram sentido para mim", "Me imaginei vivendo essa nova consciência no dia a dia"] } },
      { secao: "Integração e sustentação", tipo: "imagem", fase: 4, modo: "consultar", subtitulo: "Orientações", titulo: "Meu guia para a vivência", descricao: "Toque na imagem para ampliar.", capa: "img/guia-21-dias.jpg" },
      { secao: "Integração e sustentação", tipo: "calendario", fase: 4, subtitulo: "Meus 21 dias", titulo: "Calendário da jornada", dados: { dias: 21, afirmacao: "Meu valor está na minha essência. Eu me acolho, me reconheço e confio em quem sou." } },
    ],
  },
  encontro: {
    nome: "Encontro de integração (videochamada)",
    itens: () => [
      { secao: "Integração e sustentação", tipo: "encontro", fase: 4, subtitulo: "Nosso próximo encontro", titulo: "Encontro de integração", descricao: "Neste encontro, vou apresentar detalhadamente a leitura integrativa, esclarecer suas dúvidas, acolher suas percepções e alinhar a continuidade da sua jornada.\n\nO link da videochamada será enviado pelo WhatsApp.", dados: { quando: "", modalidade: "Videochamada", aviso: "Reserve esse momento para você." } },
    ],
  },
};

export const TIPOS = {
  pdf: "PDF / material",
  audio: "Áudio (YouTube)",
  meditacao: "Meditação (vídeo na página)",
  video: "Vídeo (YouTube na página)",
  imagem: "Imagem ampliável",
  calendario: "Calendário de dias",
  encontro: "Encontro",
  relato: "Relato pelo WhatsApp",
  texto: "Texto / aviso",
};

export const FASES = [
  [1, "Investigação"], [2, "Liberação e ressignificação"], [3, "Harmonização"], [4, "Integração e sustentação"], [5, "Autonomia"],
];
export const DIMENSOES = ["Emocional", "Mental", "Relacional e sistêmica", "Energética", "Espiritual", "Fisiológica"];
export const MODOS = { consultar: "Consultar (guias, materiais)", compreender: "Compreender (vídeos)", vivenciar: "Vivenciar (áudios, meditações)" };
