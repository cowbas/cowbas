/* ==========================================================================
   COWBAS® HUB — DADOS DO SITE
   Edite SOMENTE este arquivo para adicionar, alterar ou remover conteúdo.
   (Comandos, TTS/Voz, Emoções, RetroAchievements, Hall e links.)
   ========================================================================== */

const TTS_VOICES_LIST = [
  "tche", "blum", "gori", "luiz", "james", "nico", "klim", "kontrole",
  "thyrops", "zerei", "bart", "seubarriga", "ken", "cowbas", "alexa", "rod",
  "ratinha", "aquino", "youtube", "tiktok", "isabela", "michaelcaio",
  "tiringa", "away", "carlinhos", "serjaoberranteiro", "luva", "luangameplays",
  "felipeneto", "monark", "nandomoura", "eslen", "davyjones", "jj",
  "vinheteiro", "mrbeast", "superxandao", "casimiro", "ibere",
  "serjaofoguetes", "cortella2", "cortella", "cristianoronaldo", "neymar",
  "manobrown", "michaeljackson3", "michaeljackson2", "michaeljackson",
  "manoelgomes", "dilma", "eneas", "bolsonaro", "lula2", "lula", "globinho",
  "bonner", "craqueneto", "galvaobueno", "sbt", "ratinho", "jacquin",
  "alborghetti", "faustao", "silviosantos", "waldo2", "waldo", "vozgrossa",
  "alberto", "impacto", "contosterror", "narradorhistorias", "cidmoreira",
  "saocipriano", "navi", "willsmith", "hermione", "dumbledore", "harry",
  "pinoquio", "gatodebotas", "bibo", "capitao", "dean", "sam", "tommyshelby",
  "house", "walterwhite", "trembala", "patria", "jarvis", "coringa",
  "deadpool", "aranha2", "aranha", "mita", "mortalkombat", "geralt", "eggman",
  "sonic", "evellyn", "ziggs", "braum", "lux", "kratosstr", "kratos",
  "mercador", "alice", "ashley", "leon", "bigsmoke", "cj", "luigi", "jorel",
  "gwentenysson", "dora", "theodore", "alvin", "sid", "madagascar", "buzz",
  "mcqueen", "gumball", "coragem", "patodonald", "sunny", "rarity", "twilight",
  "fluttershy2", "fluttershy", "cartman", "petergriffin", "homersimpson2",
  "homersimpson", "patolino", "pernalonga3", "pernalonga2", "pernalonga",
  "velma", "salsicha", "scoobydoo2", "scoobydoo", "evilmorty", "rick2", "rick",
  "teto", "miku3", "miku2", "miku", "zerotwo", "dio", "jotaro", "hikainoue",
  "yugi", "kaiba", "ash", "bachira", "itoshisae", "ryuk", "misaamane",
  "lawliet2", "lawliet", "mitsuri", "shinobu", "megumi", "sukuna3", "sukuna2",
  "sukuna", "satorugojo", "gojo3", "gojo2", "gojo", "zabuza", "kakashi",
  "maitogaitriste", "maitogai", "rocklee", "tsunade", "hinata", "sasuke",
  "naruto3", "naruto2", "naruto", "babidi", "narradordragonball", "piccolo",
  "freeza", "freezaptpt", "cell", "gohan", "vegeta", "goku", "plankton",
  "sirigueijo", "bobsponja2", "bobsponja", "zejacare", "dooley", "leoncio",
  "narradorpicapau", "picapau", "zacarias", "greg", "rochele", "chris2",
  "chris", "donaflorinda", "kiko", "seumadruga", "chaves2", "chaves", "anya",
  "barney", "srdonizildo"
];

window.SITE_DATA = {

  /* ---------- Perfil geral / cabeçalho ---------- */
  profile: {
    name: "Cowbas®",
    handle: "@cowbas",
    // Altere este caminho/URL quando quiser trocar o thumbnail do brand e o ícone (.ico/imagem) futuramente:
    avatar: "assets/Logo Cowbas.jpg",
    subtitle: "RetroGaming, tutoriais e caça às conquistas. Central oficial com comandos da live, RetroAchievements e Hall dos Conquistadores.",
    isLive: false,
    stats: [
      { value: "8,87 mil", label: "inscritos no YouTube" },
      { value: "2 mil",    label: "vídeos publicados" },
      { value: "Semanal",  label: "vídeos novos toda semana" },
      { value: "RetroAch.", label: "caçador de conquistas" }
    ]
  },

  /* ---------- Comandos da live ---------- */
  categories: [
    { id: "todos",     label: "Todos" },
    { id: "minigames", label: "Economia / Minigames" },
    { id: "info",      label: "Info / Canal" }
  ],

  /* Lista completa de comandos/vozes de TTS */
  ttsVoices: TTS_VOICES_LIST,

  /* Emoções disponíveis para modular o tom da fala */
  ttsEmotions: [
    { id: "animado",    style: "Feliz e com energia",    example: "!cowbas animado hoje é dia de vitória!" },
    { id: "agitado",    style: "Empolgado e acelerado",  example: "!cowbas agitado vai, vai, vai!" },
    { id: "gritando",   style: "Comemoração ou susto",   example: "!cowbas gritando GOOOOOOL!" },
    { id: "raivoso",    style: "Bronca de jogo",         example: "!cowbas raivoso juiz ladrão, isso não foi falta!" },
    { id: "triste",     style: "Derrota e decepção",     example: "!cowbas triste não era pra terminar assim" },
    { id: "gemendo",    style: "Sofrimento engraçado",   example: "!cowbas gemendo ai meu Deus, que dor" },
    { id: "misterio",   style: "Suspense",               example: "!cowbas misterio tem algo estranho acontecendo" },
    { id: "narrador",   style: "Lance épico",            example: "!cowbas narrador ele chutou... é rede!" },
    { id: "bebado",     style: "Fala cambaleante",        example: "!cowbas bebado hoje eu ganho, confia" },
    { id: "alien",      style: "Voz estranha",           example: "!cowbas alien humanos estranhos, tragam cerveja" },
    { id: "npc",        style: "Robótico",               example: "!cowbas npc mensagem recebida" },
    { id: "troll",      style: "Zoeira e deboche",        example: "!cowbas troll parabéns, conseguiu perder sozinho" },
    { id: "rindo",      style: "Ri durante a fala",      example: "!cowbas rindo isso foi muito bom" },
    { id: "suspiro",    style: "Solta um suspiro",        example: "!cowbas suspiro eu não aguento mais" },
    { id: "pausa",      style: "Pausa dramática",        example: "!cowbas pausa agora tudo faz sentido" },
    { id: "enfase",     style: "Destaca a fala",         example: "!cowbas enfase isso é muito importante" },
    { id: "assustado",  style: "Susto e pânico",         example: "!cowbas assustado que barulho foi esse?" },
    { id: "cansado",    style: "Voz de sono",            example: "!cowbas cansado hoje não dá mais" },
    { id: "confuso",    style: "Sem entender nada",      example: "!cowbas confuso mas o que aconteceu?" },
    { id: "debochado",  style: "Ironia",                 example: "!cowbas debochado parabéns pelo esforço" },
    { id: "surpreso",   style: "Choque",                 example: "!cowbas surpreso não acredito nisso" },
    { id: "sarcástico", style: "Zoeira fina",            example: "!cowbas sarcástico claro, foi uma ótima ideia" }
  ],

  commands: [
    { id: "mg-tigrinho",  command: "!tigrinho 500",              desc: "Sistema de apostas: informe o valor em seguida (ex.: !tigrinho 500). Máximo permitido: 25k.", category: "minigames" },
    { id: "mg-roubar",    command: "!roubar @pessoa",            desc: "Tenta roubar fichas de outro participante no chat.", category: "minigames" },
    { id: "mg-seguranca", command: "!segurança",                 desc: "Ativa proteção contra tentativas de roubo no chat. Custo 10k Fichas.", category: "minigames" },
    { id: "mg-enviar",    command: "!enviar @pessoa $quantidade",desc: "Transfere fichas para outra pessoa do chat (ex.: !enviar @cowbas 100).", category: "minigames" },
    { id: "info-ra",      command: "!ra",                        desc: "Mostra o link do perfil no RetroAchievements.", category: "info" },
    { id: "info-hall",    command: "!hall",                      desc: "Mostra o link do Hall dos Conquistadores.", category: "info" }
  ],

  /* ---------- Comandos Básicos ---------- */
 basicCommandsList: [
    { command: "!verfichas", desc: "Consulta seu saldo atual de fichas na live." },
    { command: "!voz", desc: "Mostra como funciona o sistema de voz (TTS) no chat." },
    { command: "!site", desc: "Envia o link da central oficial do canal." },
    { command: "!voz1", desc: "Ativa ou consulta a configuração da voz 1." },
    { command: "!audio1", desc: "Reproduz ou informa sobre o áudio 1." },
    { command: "!voz2", desc: "Ativa ou consulta a configuração da voz 2." },
    { command: "!audio2", desc: "Reproduz ou informa sobre o áudio 2." },
    { command: "!filtro", desc: "Explica como usar filtros na webcam." },
    { command: "!filtros", desc: "Lista os filtros disponíveis para a webcam." },
    { command: "!comandos", desc: "Mostra a lista geral de comandos da live." },
    { command: "!memes", desc: "Exibe os comandos de memes disponíveis." },
    { command: "!pc", desc: "Mostra as especificações do PC." },
    { command: "!setup", desc: "Detalhes dos periféricos e equipamentos do setup." },
    { command: "!config", desc: "Informações de configurações de jogo ou transmissão." },
    { command: "!discord", desc: "Envia o convite do servidor no Discord." },
    { command: "!eu", desc: "Exibe informações do seu perfil/usuário na live." },
    { command: "!doar", desc: "Mostra como apoiar ou fazer doações para o canal." },
    { command: "!insta", desc: "Envia o link do perfil no Instagram." },
    { command: "!parceria", desc: "Informações sobre parcerias e contato." },
    { command: "!pix", desc: "Exibe a chave/instruções para apoiar via Pix." },
    { command: "!rank", desc: "Mostra a sua posição atual no ranking." },
    { command: "!remoteplay", desc: "Explica como funciona o Remote Play." },
    { command: "!tiposrank", desc: "Lista os diferentes tipos de ranking da live." },
    { command: "!toprank", desc: "Mostra os primeiros colocados do ranking." },
    { command: "!topfichas", desc: "Exibe quem tem mais fichas no momento." }
  ],

  /* ---------- Comandos de Voz ---------- */
  voiceCommands: [
    "!acabou", "!among", "!choranao", "!derrotado", "!dislike", "!elefezdenovo",
    "!eopix", "!fodao", "!homembom", "!impossivel", "!kikorisada", "!nervosinha",
    "!pancada", "!spiderman", "!tiringa", "!tofoda", "!uepa", "!umamaquina",
    "!vaomatar", "!beberisada", "!burro", "!chavesrisada", "!despedida",
    "!egalera", "!esseeotaldomula", "!filhodeoitocentos", "!filmepele",
    "!idiota", "!ifudeu", "!morrer", "!muitoburro", "!mula", "!putaria",
    "!tecnologia", "!xaropinho", "!acordafdp", "!fdp", "!fodase",
    "!tataoengracado", "!bebado", "!nervoso"
  ],

  /* ---------- Memes ---------- */
  memeCommands: [
    "!charlene", "!salveamigo", "!otario", "!palavraoae", "!limiteburro",
    "!faseimpossivel", "!respeitaae", "!amigo", "!amostradinho", "!bonitao",
    "!burro", "!fazol", "!idiotas", "!mentira", "!mula", "!ninguemvaiacreditar",
    "!palavrao", "!vergonha"
  ],

  /* ---------- Filtros de Webcam ---------- */
  filterCommands: [
    "!dançagatinho", "!farmaraura", "!pitbixa", "!capeta", "!lulinha",
    "!careca", "!superman", "!capitaoamerica", "!homemdeferro", "!ag",
    "!harrypotter", "!spider", "!jason", "!coringa", "!bigodao",
    "!caradecowboy", "!cartoon", "!fucinho", "!las", "!mascarabatman",
    "!oculosestiloso", "!oculosfodao", "!pestenegra", "!sembarba", "!sid",
    "!triste"
  ],

  /* ---------- Comandos exclusivos para moderadores ---------- */
  modCommands: [
    "!desligarwebcam", "!fecharlive", "!pausa"
  ],

  /* ---------- RetroAchievements ---------- */
  retroachievements: {
    user: "Cowbas",
    url: "https://retroachievements.org/user/Cowbas",
    avatar: "",
    updated: "2026-11-27",
    summary: {
      points: "—",
      softcore: "—",
      mastered: "—",
      beaten: "—"
    },
    featured: [
      {
        title: "Hellfire",
        console: "Mega Drive",
        cover: "",
        achievements: 23,
        unlocked: 22,
        points: 238,
        retroPoints: "12.53",
        status: "Zerado (beaten)",
        rarity: "4 conquistas raras",
        url: "https://retroachievements.org/user/Cowbas"
      }
    ]
  },

  /* ---------- Hall dos Conquistadores ---------- */
  hall: {
    name: "Hall dos Conquistadores",
    url: "https://halldosconquistadores.wpcomstaging.com/cowbas/",
    description: "Perfil de Cowbas no Hall dos Conquistadores, a comunidade que reconhece quem zera e completa jogos com conquistas.",
    milestones: [
      { icon: "🏆", title: "Participação no Hall", text: "Membro do Hall dos Conquistadores (edite este texto)." },
      { icon: "🎮", title: "Marco de zeramento",   text: "Ex.: Hellfire (Mega Drive) zerado ao vivo." },
      { icon: "⭐", title: "Mastery em destaque",  text: "Adicione aqui seus masteries mais marcantes." }
    ]
  },

  /* ---------- Canal do YouTube e links úteis ---------- */
  links: [
    { icon: "▶", title: "Canal do YouTube", desc: "Cowbas® (@cowbas), vídeos novos toda semana.", url: "https://www.youtube.com/@cowbas" },
    { icon: "🏆", title: "RetroAchievements", desc: "Perfil Cowbas.", url: "https://retroachievements.org/user/Cowbas" },
    { icon: "🥇", title: "Hall dos Conquistadores", desc: "Perfil completo.", url: "https://halldosconquistadores.wpcomstaging.com/cowbas/" },
    { icon: "📘", title: "Facebook", desc: "Página no Facebook (ajuste o link).", url: "https://www.facebook.com/cowbas" }
  ],

  playlists: [
    { icon: "🎮", title: "Gameplays RetroGames", desc: "Troque pelo link da sua playlist.", url: "https://www.youtube.com/@cowbas/playlists" },
    { icon: "🛠", title: "Tutoriais", desc: "Troque pelo link da sua playlist.", url: "https://www.youtube.com/@cowbas/playlists" },
    { icon: "🔴", title: "Lives", desc: "Transmissões ao vivo e gravadas.", url: "https://www.youtube.com/@cowbas/streams" }
  ]
};
