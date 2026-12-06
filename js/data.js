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
    subtitle: "RetroGaming, tutoriais e caça às conquistas. Central oficial com comandos da live, RetroAchievements e Hall dos Conquistadores.",
    isLive: false,
    stats: [
      { value: "8,85 mil", label: "inscritos no YouTube" },
      { value: "2 mil",    label: "vídeos publicados" },
      { value: "Semanal",  label: "vídeos novos toda semana" },
      { value: "RetroAch.", label: "caçador de conquistas" }
    ]
  },

  /* ---------- Comandos da live e comando de voz ---------- */
  categories: [
    { id: "todos",     label: "Todos" },
    { id: "voz",       label: "Comando de Voz" },
    { id: "minigames", label: "Economia / Minigames" },
    { id: "chat",      label: "Interação / Chat" },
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
    { id: "confuso",    style: "Sem entender nada",
