/* ==========================================================================
   COWBAS® HUB — DADOS DO SITE
   Edite SOMENTE este arquivo para adicionar, alterar ou remover conteúdo.
   (Comandos, TTS/Voz, Emoções, RetroAchievements, Hall e links.)
   ========================================================================== */

const TTS_VOICES_LIST = [
  "alberto", "alborghetti", "alice", "alvin", "anya", "aranha", "aranha2", "ash",
  "ashley", "away", "babidi", "bachira", "barney", "bibo", "bigsmoke", "bobsponja",
  "bobsponja2", "bolsonaro", "bonner", "braum", "buzz", "capitao", "carlinhos",
  "cartman", "casimiro", "cell", "chaves", "chaves2", "chris", "chris2",
  "cidmoreira", "cj", "contosterror", "coragem", "coringa", "cortella", "cortella2",
  "craqueneto", "cristianoronaldo", "davyjones", "deadpool", "dean", "dilma", "dio",
  "donaflorinda", "dooley", "dora", "dumbledore", "eggman", "eneas", "eslen",
  "evellyn", "evilmorty", "faustao", "felipeneto", "fluttershy", "fluttershy2",
  "freeza", "freezaptpt", "galvaobueno", "gatodebotas", "geralt", "globinho",
  "gohan", "gojo", "gojo2", "gojo3", "goku", "greg", "gumball", "gwentenysson",
  "harry", "hermione", "hikainoue", "hinata", "homersimpson", "homersimpson2",
  "house", "ibere", "impacto", "irmaodojorel", "isabela", "itoshisae", "jacquin",
  "jarvis", "jj", "jotaro", "kaiba", "kakashi", "kiko", "kratos", "kratosstr",
  "lawliet", "lawliet2", "leon", "leoncio", "luangameplays", "luigi", "lula",
  "lula2", "luva", "lux", "madagascar", "maitogai", "maitogaitriste", "manobrown",
  "manoelgomes", "mcqueen", "megumi", "mercador", "michaelcaio", "michaeljackson",
  "michaeljackson2", "michaeljackson3", "miku", "miku2", "miku3", "misaamane",
  "mita", "mitsuri", "monark", "mortalkombat", "mrbeast", "nandomoura",
  "narradordragonball", "narradorhistorias", "narradorpicapau", "naruto",
  "naruto2", "naruto3", "navi", "neymar", "patodonald", "patolino", "patria",
  "pernalonga", "pernalonga2", "pernalonga3", "petergriffin", "picapau",
  "piccolo", "pinoquio", "plankton", "ranheta", "rarity", "ratinho", "rick",
  "rick2", "rochele", "rocklee", "ryuk", "salsicha", "sam", "saocipriano",
  "sasuke", "satorugojo", "sbt", "scoobydoo", "scoobydoo2", "serjaoberranteiro",
  "serjaofoguetes", "seumadruga", "shinobu", "sid", "silviosantos", "sirigueijo",
  "sonic", "srdonizildo", "sukuna", "sukuna2", "sukuna3", "sunny", "superxandao",
  "teste", "teto", "theodore", "tiktok", "tiringa", "tommyshelby", "trembala",
  "tsunade", "twilight", "vegeta", "velma", "vinheteiro", "vozgrossa", "waldo",
  "waldo2", "walterwhite", "willsmith", "youtube", "yugi", "zabuza", "zacarias",
  "zejacare", "zerotwo", "ziggs", "aquino", "bart", "seubarriga", "ken",
  "cowbas", "alexa", "rod"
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
    { id: "mg-roubar",    command: "!roubar",                    desc: "Tenta roubar moedas de outro participante no chat.", category: "minigames" },
    { id: "mg-seguranca", command: "!segurança",                 desc: "Ativa proteção contra tentativas de roubo no chat.", category: "minigames" },
    { id: "mg-enviar",    command: "!enviar @pessoa $quantidade", desc: "Transfere moedas para outra pessoa do chat (ex.: !enviar @cowbas 100).", category: "minigames" },
    { id: "info-ra",      command: "!ra",                        desc: "Mostra o link do perfil no RetroAchievements.", category: "info" },
    { id: "info-hall",    command: "!hall",                      desc: "Mostra o link do Hall dos Conquistadores.", category: "info" }
  ],

  /* ---------- Comandos Básicos ---------- */
  basicCommands: [
    "!verfichas", "!voz", "!site", "!voz1", "!audio1", "!voz2", "!audio2",
    "!filtro", "!filtros", "!comandos", "!memes", "!pc", "!setup", "!config",
    "!discord", "!eu", "!doar", "!insta", "!parceria", "!pix", "!rank",
    "!remoteplay", "!tiposrank", "!toprank", "!topfichas"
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

  /* Link de referência/fallback para o Comando de Voz (biolink antigo) */
  voiceFallback: {
    label: "Acessar o Comando de Voz no biolink",
    url: "https://biolink.website/comandodevoz",
    note: "Se algo não aparecer aqui, a página original continua disponível:"
  },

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
    { icon: "🎙", title: "Comando de Voz", desc: "Página original do biolink.", url: "https://biolink.website/comandodevoz" },
    { icon: "📘", title: "Facebook", desc: "Página no Facebook (ajuste o link).", url: "https://www.facebook.com/cowbas" }
  ],

  playlists: [
    { icon: "🎮", title: "Gameplays RetroGames", desc: "Troque pelo link da sua playlist.", url: "https://www.youtube.com/@cowbas/playlists" },
    { icon: "🛠", title: "Tutoriais", desc: "Troque pelo link da sua playlist.", url: "https://www.youtube.com/@cowbas/playlists" },
    { icon: "🔴", title: "Lives", desc: "Transmissões ao vivo e gravadas.", url: "https://www.youtube.com/@cowbas/streams" }
  ]
};
