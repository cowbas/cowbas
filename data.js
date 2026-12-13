/* ==========================================================================
   COWBAS® HUB — DADOS DO SITE
   Edite SOMENTE este arquivo para adicionar, alterar ou remover conteúdo.
   (Comandos, TTS/Voz, Emoções, RetroAchievements, Hall e links.)
   ========================================================================== */

/* Cada voz: command = o que digitar no chat, desc = descrição exibida no card.
   Para adicionar: { id: "tts-nome", command: "!nome", desc: "Fala com a voz ..." } */
const TTS_VOICES_LIST = [
  { id: "tts-tche", command: "!tche", desc: "Fala com a voz do Tchê." },
  { id: "tts-blum", command: "!blum", desc: "Fala com a voz do Blum." },
  { id: "tts-gori", command: "!gori", desc: "Fala com a voz do Gori." },
  { id: "tts-luiz", command: "!luiz", desc: "Fala com a voz do Luiz." },
  { id: "tts-james", command: "!james", desc: "Fala com a voz do James." },
  { id: "tts-nico", command: "!nico", desc: "Fala com a voz do Nico." },
  { id: "tts-klim", command: "!klim", desc: "Fala com a voz do Klim." },
  { id: "tts-kontrole", command: "!kontrole", desc: "Fala com a voz do Kontrole." },
  { id: "tts-thyrops", command: "!thyrops", desc: "Fala com a voz do Thyrops." },
  { id: "tts-zerei", command: "!zerei", desc: "Fala com a voz do Zerei." },
  { id: "tts-bart", command: "!bart", desc: "Fala com a voz do Bart Simpson." },
  { id: "tts-seubarriga", command: "!seubarriga", desc: "Fala com a voz do Seu Barriga (Chaves)." },
  { id: "tts-ken", command: "!ken", desc: "Fala com a voz do Ken." },
  { id: "tts-cowbas", command: "!cowbas", desc: "Fala com a voz do Cowbas." },
  { id: "tts-alexa", command: "!alexa", desc: "Fala com a voz da Alexa." },
  { id: "tts-rod", command: "!rod", desc: "Fala com a voz do Rod." },
  { id: "tts-ratinha", command: "!ratinha", desc: "Fala com a voz do Ratinha." },
  { id: "tts-aquino", command: "!aquino", desc: "Fala com a voz do Aquino." },
  { id: "tts-youtube", command: "!youtube", desc: "Fala com a voz estilo YouTube." },
  { id: "tts-tiktok", command: "!tiktok", desc: "Fala com a voz estilo TikTok." },
  { id: "tts-isabela", command: "!isabela", desc: "Fala com a voz da Isabela." },
  { id: "tts-michaelcaio", command: "!michaelcaio", desc: "Fala com a voz do Michael Caio." },
  { id: "tts-tiringa", command: "!tiringa", desc: "Fala com a voz do Tiringa." },
  { id: "tts-away", command: "!away", desc: "Fala com a voz do Away." },
  { id: "tts-carlinhos", command: "!carlinhos", desc: "Fala com a voz do Carlinhos." },
  { id: "tts-serjaoberranteiro", command: "!serjaoberranteiro", desc: "Fala com a voz do Sergião Berranteiro." },
  { id: "tts-luva", command: "!luva", desc: "Fala com a voz do Luva." },
  { id: "tts-luangameplays", command: "!luangameplays", desc: "Fala com a voz do Luan Gameplays." },
  { id: "tts-felipeneto", command: "!felipeneto", desc: "Fala com a voz do Felipe Neto." },
  { id: "tts-monark", command: "!monark", desc: "Fala com a voz do Monark." },
  { id: "tts-nandomoura", command: "!nandomoura", desc: "Fala com a voz do Nando Moura." },
  { id: "tts-eslen", command: "!eslen", desc: "Fala com a voz do Eslen." },
  { id: "tts-davyjones", command: "!davyjones", desc: "Fala com a voz do Davy Jones." },
  { id: "tts-jj", command: "!jj", desc: "Fala com a voz do JJ." },
  { id: "tts-vinheteiro", command: "!vinheteiro", desc: "Fala com a voz do Vinheteiro." },
  { id: "tts-mrbeast", command: "!mrbeast", desc: "Fala com a voz do MrBeast." },
  { id: "tts-superxandao", command: "!superxandao", desc: "Fala com a voz do Super Xandão." },
  { id: "tts-casimiro", command: "!casimiro", desc: "Fala com a voz do Casimiro." },
  { id: "tts-ibere", command: "!ibere", desc: "Fala com a voz do Iberê." },
  { id: "tts-serjaofoguetes", command: "!serjaofoguetes", desc: "Fala com a voz do Sergião dos Foguetes." },
  { id: "tts-cortella2", command: "!cortella2", desc: "Fala com a voz do Cortella (versão 2)." },
  { id: "tts-cortella", command: "!cortella", desc: "Fala com a voz do Mario Sergio Cortella." },
  { id: "tts-cristianoronaldo", command: "!cristianoronaldo", desc: "Fala com a voz do Cristiano Ronaldo." },
  { id: "tts-neymar", command: "!neymar", desc: "Fala com a voz do Neymar." },
  { id: "tts-manobrown", command: "!manobrown", desc: "Fala com a voz do Mano Brown." },
  { id: "tts-michaeljackson3", command: "!michaeljackson3", desc: "Fala com a voz do Michael Jackson (versão 3)." },
  { id: "tts-michaeljackson2", command: "!michaeljackson2", desc: "Fala com a voz do Michael Jackson (versão 2)." },
  { id: "tts-michaeljackson", command: "!michaeljackson", desc: "Fala com a voz do Michael Jackson." },
  { id: "tts-manoelgomes", command: "!manoelgomes", desc: "Fala com a voz do Manoel Gomes (Caneta Azul)." },
  { id: "tts-dilma", command: "!dilma", desc: "Fala com a voz da Dilma." },
  { id: "tts-eneas", command: "!eneas", desc: "Fala com a voz do Enéas." },
  { id: "tts-bolsonaro", command: "!bolsonaro", desc: "Fala com a voz do Bolsonaro." },
  { id: "tts-lula2", command: "!lula2", desc: "Fala com a voz do Lula (versão 2)." },
  { id: "tts-lula", command: "!lula", desc: "Fala com a voz do Lula." },
  { id: "tts-globinho", command: "!globinho", desc: "Fala com a voz do Globinho." },
  { id: "tts-bonner", command: "!bonner", desc: "Fala com a voz do William Bonner." },
  { id: "tts-craqueneto", command: "!craqueneto", desc: "Fala com a voz do Craque Neto." },
  { id: "tts-galvaobueno", command: "!galvaobueno", desc: "Fala com a voz do Galvão Bueno." },
  { id: "tts-sbt", command: "!sbt", desc: "Fala com a voz de locução estilo SBT." },
  { id: "tts-ratinho", command: "!ratinho", desc: "Fala com a voz do Ratinho." },
  { id: "tts-jacquin", command: "!jacquin", desc: "Fala com a voz do Érick Jacquin." },
  { id: "tts-alborghetti", command: "!alborghetti", desc: "Fala com a voz do Alborghetti." },
  { id: "tts-faustao", command: "!faustao", desc: "Fala com a voz do Faustão." },
  { id: "tts-silviosantos", command: "!silviosantos", desc: "Fala com a voz do Silvio Santos." },
  { id: "tts-waldo2", command: "!waldo2", desc: "Fala com a voz do Waldo (versão 2)." },
  { id: "tts-waldo", command: "!waldo", desc: "Fala com a voz do Waldo." },
  { id: "tts-vozgrossa", command: "!vozgrossa", desc: "Fala com a voz grossa e grave." },
  { id: "tts-alberto", command: "!alberto", desc: "Fala com a voz do Alberto." },
  { id: "tts-impacto", command: "!impacto", desc: "Fala com a voz de impacto, estilo trailer." },
  { id: "tts-contosterror", command: "!contosterror", desc: "Fala com a voz de narrador de contos de terror." },
  { id: "tts-narradorhistorias", command: "!narradorhistorias", desc: "Fala com a voz de narrador de histórias." },
  { id: "tts-cidmoreira", command: "!cidmoreira", desc: "Fala com a voz do Cid Moreira." },
  { id: "tts-saocipriano", command: "!saocipriano", desc: "Fala com a voz do São Cipriano." },
  { id: "tts-navi", command: "!navi", desc: "Fala com a voz da Navi (Zelda)." },
  { id: "tts-willsmith", command: "!willsmith", desc: "Fala com a voz do Will Smith." },
  { id: "tts-hermione", command: "!hermione", desc: "Fala com a voz da Hermione (Harry Potter)." },
  { id: "tts-dumbledore", command: "!dumbledore", desc: "Fala com a voz do Dumbledore (Harry Potter)." },
  { id: "tts-harry", command: "!harry", desc: "Fala com a voz do Harry Potter." },
  { id: "tts-pinoquio", command: "!pinoquio", desc: "Fala com a voz do Pinóquio." },
  { id: "tts-gatodebotas", command: "!gatodebotas", desc: "Fala com a voz do Gato de Botas." },
  { id: "tts-bibo", command: "!bibo", desc: "Fala com a voz do Bibo." },
  { id: "tts-capitao", command: "!capitao", desc: "Fala com a voz do Capitão." },
  { id: "tts-dean", command: "!dean", desc: "Fala com a voz do Dean Winchester (Supernatural)." },
  { id: "tts-sam", command: "!sam", desc: "Fala com a voz do Sam Winchester (Supernatural)." },
  { id: "tts-tommyshelby", command: "!tommyshelby", desc: "Fala com a voz do Tommy Shelby (Peaky Blinders)." },
  { id: "tts-house", command: "!house", desc: "Fala com a voz do Dr. House." },
  { id: "tts-walterwhite", command: "!walterwhite", desc: "Fala com a voz do Walter White (Breaking Bad)." },
  { id: "tts-trembala", command: "!trembala", desc: "Fala com a voz do Trembala." },
  { id: "tts-patria", command: "!patria", desc: "Fala com a voz do Patriota (The Boys)." },
  { id: "tts-jarvis", command: "!jarvis", desc: "Fala com a voz do Jarvis (Homem de Ferro)." },
  { id: "tts-coringa", command: "!coringa", desc: "Fala com a voz do Coringa." },
  { id: "tts-deadpool", command: "!deadpool", desc: "Fala com a voz do Deadpool." },
  { id: "tts-aranha2", command: "!aranha2", desc: "Fala com a voz do Homem-Aranha (versão 2)." },
  { id: "tts-aranha", command: "!aranha", desc: "Fala com a voz do Homem-Aranha." },
  { id: "tts-mita", command: "!mita", desc: "Fala com a voz do Mita." },
  { id: "tts-mortalkombat", command: "!mortalkombat", desc: "Fala com a voz de narrador de Mortal Kombat." },
  { id: "tts-geralt", command: "!geralt", desc: "Fala com a voz do Geralt (The Witcher)." },
  { id: "tts-eggman", command: "!eggman", desc: "Fala com a voz do Eggman (Sonic)." },
  { id: "tts-sonic", command: "!sonic", desc: "Fala com a voz do Sonic." },
  { id: "tts-evellyn", command: "!evellyn", desc: "Fala com a voz da Evellyn." },
  { id: "tts-ziggs", command: "!ziggs", desc: "Fala com a voz do Ziggs (League of Legends)." },
  { id: "tts-braum", command: "!braum", desc: "Fala com a voz do Braum (League of Legends)." },
  { id: "tts-lux", command: "!lux", desc: "Fala com a voz da Lux (League of Legends)." },
  { id: "tts-kratosstr", command: "!kratosstr", desc: "Fala com a voz do Kratos (versão alternativa)." },
  { id: "tts-kratos", command: "!kratos", desc: "Fala com a voz do Kratos (God of War)." },
  { id: "tts-mercador", command: "!mercador", desc: "Fala com a voz do Mercador (Resident Evil 4)." },
  { id: "tts-alice", command: "!alice", desc: "Fala com a voz da Alice." },
  { id: "tts-ashley", command: "!ashley", desc: "Fala com a voz da Ashley (Resident Evil 4)." },
  { id: "tts-leon", command: "!leon", desc: "Fala com a voz do Leon (Resident Evil)." },
  { id: "tts-bigsmoke", command: "!bigsmoke", desc: "Fala com a voz do Big Smoke (GTA San Andreas)." },
  { id: "tts-cj", command: "!cj", desc: "Fala com a voz do CJ (GTA San Andreas)." },
  { id: "tts-luigi", command: "!luigi", desc: "Fala com a voz do Luigi." },
  { id: "tts-jorel", command: "!jorel", desc: "Fala com a voz do Jorel (Irmão do Jorel)." },
  { id: "tts-gwentenysson", command: "!gwentenysson", desc: "Fala com a voz da Gwen Tennyson (Ben 10)." },
  { id: "tts-dora", command: "!dora", desc: "Fala com a voz da Dora Aventureira." },
  { id: "tts-theodore", command: "!theodore", desc: "Fala com a voz do Theodore (Alvin e os Esquilos)." },
  { id: "tts-alvin", command: "!alvin", desc: "Fala com a voz do Alvin (Alvin e os Esquilos)." },
  { id: "tts-sid", command: "!sid", desc: "Fala com a voz do Sid (A Era do Gelo)." },
  { id: "tts-madagascar", command: "!madagascar", desc: "Fala com a voz de personagem de Madagascar." },
  { id: "tts-buzz", command: "!buzz", desc: "Fala com a voz do Buzz Lightyear." },
  { id: "tts-mcqueen", command: "!mcqueen", desc: "Fala com a voz do Relâmpago McQueen (Carros)." },
  { id: "tts-gumball", command: "!gumball", desc: "Fala com a voz do Gumball." },
  { id: "tts-coragem", command: "!coragem", desc: "Fala com a voz do Coragem, o Cão Covarde." },
  { id: "tts-patodonald", command: "!patodonald", desc: "Fala com a voz do Pato Donald." },
  { id: "tts-sunny", command: "!sunny", desc: "Fala com a voz da Sunny." },
  { id: "tts-rarity", command: "!rarity", desc: "Fala com a voz da Rarity (My Little Pony)." },
  { id: "tts-twilight", command: "!twilight", desc: "Fala com a voz da Twilight Sparkle (My Little Pony)." },
  { id: "tts-fluttershy2", command: "!fluttershy2", desc: "Fala com a voz da Fluttershy (versão 2)." },
  { id: "tts-fluttershy", command: "!fluttershy", desc: "Fala com a voz da Fluttershy (My Little Pony)." },
  { id: "tts-cartman", command: "!cartman", desc: "Fala com a voz do Cartman (South Park)." },
  { id: "tts-petergriffin", command: "!petergriffin", desc: "Fala com a voz do Peter Griffin (Family Guy)." },
  { id: "tts-homersimpson2", command: "!homersimpson2", desc: "Fala com a voz do Homer Simpson (versão 2)." },
  { id: "tts-homersimpson", command: "!homersimpson", desc: "Fala com a voz do Homer Simpson." },
  { id: "tts-patolino", command: "!patolino", desc: "Fala com a voz do Patolino." },
  { id: "tts-pernalonga3", command: "!pernalonga3", desc: "Fala com a voz do Pernalonga (versão 3)." },
  { id: "tts-pernalonga2", command: "!pernalonga2", desc: "Fala com a voz do Pernalonga (versão 2)." },
  { id: "tts-pernalonga", command: "!pernalonga", desc: "Fala com a voz do Pernalonga." },
  { id: "tts-velma", command: "!velma", desc: "Fala com a voz da Velma (Scooby-Doo)." },
  { id: "tts-salsicha", command: "!salsicha", desc: "Fala com a voz do Salsicha (Scooby-Doo)." },
  { id: "tts-scoobydoo2", command: "!scoobydoo2", desc: "Fala com a voz do Scooby-Doo (versão 2)." },
  { id: "tts-scoobydoo", command: "!scoobydoo", desc: "Fala com a voz do Scooby-Doo." },
  { id: "tts-evilmorty", command: "!evilmorty", desc: "Fala com a voz do Evil Morty (Rick and Morty)." },
  { id: "tts-rick2", command: "!rick2", desc: "Fala com a voz do Rick (versão 2)." },
  { id: "tts-rick", command: "!rick", desc: "Fala com a voz do Rick (Rick and Morty)." },
  { id: "tts-teto", command: "!teto", desc: "Fala com a voz da Kasane Teto." },
  { id: "tts-miku3", command: "!miku3", desc: "Fala com a voz da Hatsune Miku (versão 3)." },
  { id: "tts-miku2", command: "!miku2", desc: "Fala com a voz da Hatsune Miku (versão 2)." },
  { id: "tts-miku", command: "!miku", desc: "Fala com a voz da Hatsune Miku." },
  { id: "tts-zerotwo", command: "!zerotwo", desc: "Fala com a voz da Zero Two (Darling in the FranXX)." },
  { id: "tts-dio", command: "!dio", desc: "Fala com a voz do Dio (JoJo)." },
  { id: "tts-jotaro", command: "!jotaro", desc: "Fala com a voz do Jotaro (JoJo)." },
  { id: "tts-hikainoue", command: "!hikainoue", desc: "Fala com a voz do Hikaru Inoue." },
  { id: "tts-yugi", command: "!yugi", desc: "Fala com a voz do Yugi (Yu-Gi-Oh!)." },
  { id: "tts-kaiba", command: "!kaiba", desc: "Fala com a voz do Kaiba (Yu-Gi-Oh!)." },
  { id: "tts-ash", command: "!ash", desc: "Fala com a voz do Ash (Pokémon)." },
  { id: "tts-bachira", command: "!bachira", desc: "Fala com a voz do Bachira (Blue Lock)." },
  { id: "tts-itoshisae", command: "!itoshisae", desc: "Fala com a voz do Itoshi Sae (Blue Lock)." },
  { id: "tts-ryuk", command: "!ryuk", desc: "Fala com a voz do Ryuk (Death Note)." },
  { id: "tts-misaamane", command: "!misaamane", desc: "Fala com a voz da Misa Amane (Death Note)." },
  { id: "tts-lawliet2", command: "!lawliet2", desc: "Fala com a voz do L Lawliet (versão 2)." },
  { id: "tts-lawliet", command: "!lawliet", desc: "Fala com a voz do L Lawliet (Death Note)." },
  { id: "tts-mitsuri", command: "!mitsuri", desc: "Fala com a voz da Mitsuri (Demon Slayer)." },
  { id: "tts-shinobu", command: "!shinobu", desc: "Fala com a voz da Shinobu (Demon Slayer)." },
  { id: "tts-megumi", command: "!megumi", desc: "Fala com a voz do Megumi (Jujutsu Kaisen)." },
  { id: "tts-sukuna3", command: "!sukuna3", desc: "Fala com a voz do Sukuna (versão 3)." },
  { id: "tts-sukuna2", command: "!sukuna2", desc: "Fala com a voz do Sukuna (versão 2)." },
  { id: "tts-sukuna", command: "!sukuna", desc: "Fala com a voz do Sukuna (Jujutsu Kaisen)." },
  { id: "tts-satorugojo", command: "!satorugojo", desc: "Fala com a voz do Satoru Gojo (Jujutsu Kaisen)." },
  { id: "tts-gojo3", command: "!gojo3", desc: "Fala com a voz do Gojo (versão 3)." },
  { id: "tts-gojo2", command: "!gojo2", desc: "Fala com a voz do Gojo (versão 2)." },
  { id: "tts-gojo", command: "!gojo", desc: "Fala com a voz do Gojo (Jujutsu Kaisen)." },
  { id: "tts-zabuza", command: "!zabuza", desc: "Fala com a voz do Zabuza (Naruto)." },
  { id: "tts-kakashi", command: "!kakashi", desc: "Fala com a voz do Kakashi (Naruto)." },
  { id: "tts-maitogaitriste", command: "!maitogaitriste", desc: "Fala com a voz do Might Guy (Naruto, versão triste)." },
  { id: "tts-maitogai", command: "!maitogai", desc: "Fala com a voz do Might Guy (Naruto)." },
  { id: "tts-rocklee", command: "!rocklee", desc: "Fala com a voz do Rock Lee (Naruto)." },
  { id: "tts-tsunade", command: "!tsunade", desc: "Fala com a voz da Tsunade (Naruto)." },
  { id: "tts-hinata", command: "!hinata", desc: "Fala com a voz da Hinata (Naruto)." },
  { id: "tts-sasuke", command: "!sasuke", desc: "Fala com a voz do Sasuke (Naruto)." },
  { id: "tts-naruto3", command: "!naruto3", desc: "Fala com a voz do Naruto (versão 3)." },
  { id: "tts-naruto2", command: "!naruto2", desc: "Fala com a voz do Naruto (versão 2)." },
  { id: "tts-naruto", command: "!naruto", desc: "Fala com a voz do Naruto." },
  { id: "tts-babidi", command: "!babidi", desc: "Fala com a voz do Babidi (Dragon Ball Z)." },
  { id: "tts-narradordragonball", command: "!narradordragonball", desc: "Fala com a voz de narrador de Dragon Ball." },
  { id: "tts-piccolo", command: "!piccolo", desc: "Fala com a voz do Piccolo (Dragon Ball Z)." },
  { id: "tts-freeza", command: "!freeza", desc: "Fala com a voz do Freeza (Dragon Ball Z)." },
  { id: "tts-freezaptpt", command: "!freezaptpt", desc: "Fala com a voz do Freeza (versão português de Portugal)." },
  { id: "tts-cell", command: "!cell", desc: "Fala com a voz do Cell (Dragon Ball Z)." },
  { id: "tts-gohan", command: "!gohan", desc: "Fala com a voz do Gohan (Dragon Ball Z)." },
  { id: "tts-vegeta", command: "!vegeta", desc: "Fala com a voz do Vegeta (Dragon Ball Z)." },
  { id: "tts-goku", command: "!goku", desc: "Fala com a voz do Goku (Dragon Ball Z)." },
  { id: "tts-plankton", command: "!plankton", desc: "Fala com a voz do Plankton (Bob Esponja)." },
  { id: "tts-sirigueijo", command: "!sirigueijo", desc: "Fala com a voz do Siri Cascudo (Bob Esponja)." },
  { id: "tts-bobsponja2", command: "!bobsponja2", desc: "Fala com a voz do Bob Esponja (versão 2)." },
  { id: "tts-bobsponja", command: "!bobsponja", desc: "Fala com a voz do Bob Esponja." },
  { id: "tts-zejacare", command: "!zejacare", desc: "Fala com a voz do Zé Jacaré." },
  { id: "tts-dooley", command: "!dooley", desc: "Fala com a voz do Dooley." },
  { id: "tts-leoncio", command: "!leoncio", desc: "Fala com a voz do Leôncio (Pica-Pau)." },
  { id: "tts-narradorpicapau", command: "!narradorpicapau", desc: "Fala com a voz de narrador do Pica-Pau." },
  { id: "tts-picapau", command: "!picapau", desc: "Fala com a voz do Pica-Pau." },
  { id: "tts-zacarias", command: "!zacarias", desc: "Fala com a voz do Zacarias (Os Trapalhões)." },
  { id: "tts-greg", command: "!greg", desc: "Fala com a voz do Greg (Diário de um Banana)." },
  { id: "tts-rochele", command: "!rochele", desc: "Fala com a voz da Rochelle (Todo Mundo Odeia o Chris)." },
  { id: "tts-chris2", command: "!chris2", desc: "Fala com a voz do Chris (versão 2)." },
  { id: "tts-chris", command: "!chris", desc: "Fala com a voz do Chris (Todo Mundo Odeia o Chris)." },
  { id: "tts-donaflorinda", command: "!donaflorinda", desc: "Fala com a voz da Dona Florinda (Chaves)." },
  { id: "tts-kiko", command: "!kiko", desc: "Fala com a voz do Kiko (Chaves)." },
  { id: "tts-seumadruga", command: "!seumadruga", desc: "Fala com a voz do Seu Madruga (Chaves)." },
  { id: "tts-chaves2", command: "!chaves2", desc: "Fala com a voz do Chaves (versão 2)." },
  { id: "tts-chaves", command: "!chaves", desc: "Fala com a voz do Chaves." },
  { id: "tts-anya", command: "!anya", desc: "Fala com a voz da Anya (Spy x Family)." },
  { id: "tts-barney", command: "!barney", desc: "Fala com a voz do Barney." },
  { id: "tts-srdonizildo", command: "!srdonizildo", desc: "Fala com a voz do Sr. Donizildo." }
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

basicCommands: [
   { id: "bc-fichas",  command: "!fichas",              desc: "Ver quantidade de fichas." },
   { id: "bc-filtro",  command: "!filtro",              desc: "Comando para acessar filtros." },
   { id: "bc-memes",  command: "!memes",              desc: "Comando para acessar filtros." },
   { id: "bc-pc",  command: "!pc",              desc: "Configuração do PC." },
   { id: "bc-setup",  command: "!setup",              desc: "Configuração do Pc." },
   { id: "bc-config",  command: "!config",              desc: "Digite !config no chat." },
   { id: "bc-discord",  command: "!discord",              desc: "Link do Discord." },
   { id: "bc-eu",  command: "!eu",              desc: "Divulga seu canal." },
   { id: "bc-doar",  command: "!doar",              desc: "Info para doar para o canal." },
   { id: "bc-insta",  command: "!insta",              desc: "Acesse o Instagram." },
   { id: "bc-parceria",  command: "!parceria",              desc: "Sistema de Parcerias." },
   { id: "bc-pix",  command: "!pix",              desc: "Info para doar pix para o canal." },
   { id: "bc-rank",  command: "!rank",              desc: "Verificar Ranking." },
   { id: "bc-remoteplay",  command: "!remoteplay",              desc: "Como Jogar RemotePlay." },
   { id: "bc-tiposrank",  command: "!tiposrank",              desc: "Tipos de Ranking." },
   { id: "bc-toprank",  command: "!toprank",              desc: "Top Ranking!." },
   { id: "bc-topfichas",  command: "!topfichas",              desc: "Top Fichas." }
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
    "!careca", "!capitaoamerica", "!homemdeferro", "!rafa",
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
