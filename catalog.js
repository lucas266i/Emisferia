// ISO 3166-1 geographic grouping, used only for browsing, not political assertions.
const GEOGRAPHY={
"América":{
"Norteamérica":"CA US MX BM GL PM",
"Centroamérica":"BZ CR SV GT HN NI PA",
"Caribe":"AI AG AW BS BB BQ VG KY CU CW DM DO GD GP HT JM MQ MS PR BL KN LC MF VC SX TT TC VI",
"Sudamérica":"AR BO BR CL CO EC FK GF GY PY PE SR UY VE"},
"Europa":{
"Europa occidental":"BE FR IE LU NL GB GG IM JE",
"Europa central":"AT CZ DE HU LI PL SK CH",
"Europa septentrional":"AX DK EE FI FO IS LV LT NO SJ SE",
"Europa meridional":"AL AD BA HR GI GR IT MT ME MK MC PT SM RS SI ES VA",
"Europa oriental":"BY BG MD RO RU UA"},
"África":{
"África septentrional":"DZ EG LY MA SD TN EH",
"África occidental":"BJ BF CV CI GM GH GN GW LR ML MR NE NG SN SL TG SH",
"África central":"AO CM CF TD CG CD GQ GA ST",
"África oriental":"BI KM DJ ER ET KE MG MW MU YT MZ RE RW SC SO SS TZ UG ZM ZW IO",
"África meridional":"BW SZ LS NA ZA"},
"Asia":{
"Asia oriental":"CN HK JP KP KR MO MN TW",
"Asia meridional":"AF BD BT IN IR MV NP PK LK",
"Asia central":"KZ KG TJ TM UZ",
"Asia occidental":"AM AZ BH CY GE IQ IL JO KW LB OM PS QA SA SY TR AE YE",
"Sudeste asiático":"BN KH ID LA MY MM PH SG TH TL VN"},
"Oceanía":{
"Australia y Nueva Zelanda":"AU NZ NF CX CC HM",
"Melanesia":"FJ NC PG SB VU",
"Micronesia":"GU KI MH FM NR MP PW",
"Polinesia":"AS CK NU PF PN WS TK TO TV WF UM"},
"Antártida":{"Antártida y territorios australes":"AQ BV GS TF"}
};
const GENRES={
"Raíces puertorriqueñas y jíbaras":"música jíbara|musica jibara|jibaro|jibara|puerto rican folk|aguinaldos|seis puertorriqueño|plena|bomba puertorriqueña|décima|trova puertorriqueña|cuatro puertorriqueño",
"Música tradicional cubana":"son cubano|son montuno|cuban son|música cubana|musica cubana|cuban music|timba|guaracha|danzón|rumba cubana|bolero cubano|punto guajiro|nueva trova|chachachá|mambo",
"Música europea por país":"italian music|italian pop|musica italiana|italo disco|french music|chanson française|french pop|german music|schlager|deutschpop|volksmusik",
"Salsa y música tropical":"salsa|salsa clásica|salsa dura|salsa brava|salsa romántica|salsa caleña|salsa cubana|salsa choke|salsa venezolana|salsa colombiana|son cubano|timba|guaracha|mambo|chachacha|bolero son|merengue|merengue típico|merengue urbano|bachata|bachata romántica|bachata sensual|tropical|latin jazz|boogaloo|pachanga|descarga|danzón|guaguancó|rumba cubana",
"Colombia y Andes":"vallenato|vallenato clásico|vallenato romántico|vallenato nueva ola|cumbia|cumbia colombiana|cumbia villera|cumbia peruana|chicha|champeta|porro|bullerengue|mapalé|carranga|bambuco|pasillo|joropo|música llanera|música andina|huayno|tonada|sanjuanito|música del pacífico|currulao|guabina|música popular colombiana|música carrilera",
"Caribe y reggae":"reggae|roots reggae|dancehall|dub|ska|rocksteady|reggaeton|soca|calypso|zouk|kompa|cadence|bouyon|chutney|ragga|mento|gwo ka|punta|garifuna|souk",
"México y Centroamérica":"regional mexicano|mariachi|ranchera|norteña|banda|grupera|corridos|corridos tumbados|sierreño|tejano|duranguense|huapango|son jarocho|son huasteco|marimba|música norteña|ranchero|quebradita|banda sinaloense|música mexicana",
"Brasil y Cono Sur":"samba|bossa nova|sertanejo|forro|pagode|mpb|axé|funk carioca|música brasileira|choro|tropicália|lambada|brega|tango|milonga|chamamé|cuarteto|zamba|chacarera|folk argentino|candombe|cueca|música chilena|música paraguaya",
"Pop y éxitos":"pop|pop latino|pop rock|indie pop|synthpop|dance pop|electropop|power pop|art pop|dream pop|teen pop|europop|britpop|adult contemporary|top 40|hits|soft pop|jangle pop|chamber pop|baroque pop|disco|nu disco|funk pop|glam pop",
"Rock y alternativas":"rock|classic rock|alternative rock|indie rock|progressive rock|hard rock|psychedelic rock|punk rock|folk rock|blues rock|garage rock|surf rock|post rock|new wave|post punk|grunge|shoegaze|emo|rockabilly|southern rock|glam rock|art rock|krautrock|rock en español|rock latino|rock nacional|stoner rock|industrial rock|math rock|noise rock",
"Metal y punk":"metal|heavy metal|thrash metal|death metal|black metal|doom metal|power metal|symphonic metal|progressive metal|folk metal|gothic metal|nu metal|metalcore|deathcore|grindcore|industrial metal|speed metal|punk|hardcore punk|ska punk|pop punk|crust punk|sludge metal|viking metal",
"Electrónica y dance":"electronic|dance|edm|house|deep house|tech house|progressive house|acid house|tropical house|future house|afro house|techno|minimal techno|hard techno|detroit techno|trance|uplifting trance|psytrance|goa trance|progressive trance|drum and bass|jungle|liquid drum and bass|dubstep|future bass|breakbeat|breaks|hardstyle|hardcore|gabber|eurodance|eurobeat|uk garage|speed garage|grime|electro|electro swing|synthwave|vaporwave|chiptune|idm|experimental electronic|downtempo|ambient techno|acid techno|2 step|leftfield",
"Jazz, blues y soul":"jazz|smooth jazz|bebop|hard bop|cool jazz|free jazz|swing|big band|acid jazz|jazz fusion|nu jazz|gypsy jazz|vocal jazz|jazz funk|soul jazz|blues|delta blues|chicago blues|electric blues|rhythm and blues|rnb|neo soul|soul|funk|motown|northern soul|deep soul|gospel blues|boogie woogie",
"Urbano y hip-hop":"hip hop|rap|old school hip hop|boom bap|conscious rap|trap|latin trap|drill|uk drill|gangsta rap|southern hip hop|west coast hip hop|east coast hip hop|lofi hip hop|underground hip hop|alternative hip hop|crunk|phonk|reggaeton old school|dembow|latin urban|rap español|rap latino|freestyle rap|afro trap",
"Clásica y académica":"classical|baroque|renaissance|medieval|romantic classical|modern classical|contemporary classical|opera|operetta|symphony|chamber music|choral|sacred music|gregorian chant|piano classical|violin|concertos|orchestral|minimalism|avant garde|classical guitar|string quartet",
"Relajación e instrumental":"ambient|chillout|lofi|lo-fi|new age|meditation|relaxation|nature sounds|sleep music|study music|instrumental|piano|acoustic guitar|soundscapes|drone|spa|yoga|binaural|easy listening|lounge|exotica|beautiful music|world ambient|soundtrack|cinematic|saxophone",
"África y Medio Oriente":"afrobeats|afrobeat|highlife|hiplife|amapiano|kizomba|semba|kuduro|soukous|ndombolo|makossa|bikutsi|juju|fuji|gqom|kwaito|mbaqanga|maskandi|bongo flava|taarab|ethiopian music|african music|gnawa|rai|chaabi|arabic|arabic pop|tarab|dabke|khaliji|mahraganat|persian music|turkish music|anatolian rock|kurdish music",
"Asia y Oceanía":"k-pop|j-pop|c-pop|mandopop|cantopop|thai pop|v-pop|opm|pinoy rock|dangdut|malay pop|enka|city pop|anime|j-rock|visual kei|bollywood|bhangra|ghazal|qawwali|hindustani|carnatic|indian classical|tamil|telugu|punjabi|desi|korean music|japanese music|chinese music|indonesian music|maori|polynesian|hawaiian music|island music",
"Europa y folk internacional":"folk|traditional|world music|celtic|irish folk|scottish folk|fado|flamenco|sevillanas|copla|rumba catalana|chanson|schlager|volksmusik|polka|klezmer|balkan|sevdah|rebetiko|greek music|manouche|turbofolk|eurofolk|french music|italian music|nordic folk|russian folk|ukrainian folk|romani music",
"Country y americana":"country|classic country|country rock|bluegrass|americana|alt country|outlaw country|honky tonk|western swing|country pop|cowboy music|roots music|appalachian folk|texas country",
"Retro y décadas":"40s|50s|60s|70s|80s|90s|00s|10s|20s|oldies|golden oldies|nostalgia|retro|classic hits|vintage|doowop|rock and roll|disco 70s|italo disco|euro disco",
"Romántica y espiritual":"romantic|ballads|baladas|baladas románticas|bolero|love songs|romantic pop|soft rock|christian|christian contemporary|gospel|christian rock|worship|praise|catholic|música cristiana|hymns|spiritual|religious|islamic|quran|jewish music",
"Noticias, deportes y cultura":"news|talk|sports|football|sports talk|politics|business|economics|culture|education|science|technology|comedy|interviews|public radio|community radio|traffic|weather|documentary|podcast|children|kids|variety|local news"
};
const QUICK=[["Salsa","salsa"],["Vallenato","vallenato"],["Merengue","merengue"],["Bachata","bachata"],["Rock","rock"],["Jazz","jazz"],["Pop","pop"],["Electrónica","electronic"],["Cumbia","cumbia"],["Reggae","reggae"],["Clásica","classical"],["Noticias","news"]];

// Lingüística: agrupaciones editoriales para encontrar radios sin depender del país.
// Los códigos se traducen con Intl.DisplayNames; la API aporta nombres y cantidades reales.
const LANGUAGE_GROUPS={
"Idiomas internacionales":"es en pt fr de it ar zh ja ru hi ko tr nl",
"Europa":"ca eu gl oc ast br co ga gd cy is fo no nb nn sv da fi et lv lt pl cs sk hu ro bg el uk be sr hr bs sl mk sq mt lb fy rm yi la",
"América y lenguas originarias":"qu ay gn nah nv ik iu chr cr oj kl ht pap",
"África":"af am ti om so sw ha yo ig zu xh st tn ts ve ss nr rw rn lg ln kg ak ff wo bm sn ny mg sg ee",
"Asia y Oriente Medio":"fa he ps ku sd ur bn pa gu mr ne ta te kn ml si as or dz bo my th lo km vi id ms jv su tl ceb mn kk ky uz tk tg az hy ka",
"Oceanía y Pacífico":"mi sm to fj ty bi ho tpi na mh ch",
"Lenguas y variantes adicionales":"eo"
};
const LANGUAGE_EXTRAS=[
["chinese","Chino"],["mandarin","Mandarín"],["cantonese","Cantonés"],["taiwanese","Taiwanés"],["filipino","Filipino"],["punjabi","Punyabí"],["haitian creole","Criollo haitiano"],["scottish gaelic","Gaélico escocés"],["sami","Sami"],["tamazight","Tamazight"],["kurdish","Kurdo"],
["mapudungun","Mapudungun"],["quechua","Quechua"],["aymara","Aimara"],["wayuunaiki","Wayuunaiki"],["mayan","Maya"],["nahuatl","Náhuatl"],["guarani","Guaraní"],["papiamento","Papiamento"]
];
const EXTERNAL_SOURCES=[
 {name:"ARadio",initial:"AR",type:"Mapa y ciudades",desc:"Descubre radios por municipio, país y ficha individual.",url:"https://aradio.org/es/",links:[["Cartagena","https://aradio.org/es/places/vFPfo5Au/cartagena-colombia"],["Colombia","https://aradio.org/es/countries/colombia"]]},
 {name:"GeoRadios",initial:"GR",type:"Globo y géneros",desc:"Explora su globo interactivo y directorios de países y estilos.",url:"https://georadios.com/es/",links:[["Países","https://georadios.com/es/paises/"],["Géneros","https://georadios.com/es/generos/"],["Colombia","https://georadios.com/es/paises/colombia/"]]},
 {name:"World Radio Map",initial:"WR",type:"Frecuencias AM y FM",desc:"Consulta bandas de radiodifusión, ciudades y estaciones locales.",url:"https://www.worldradiomap.com/espanol",links:[["Ciudades","https://www.worldradiomap.com/list/"],["Colombia","https://worldradiomap.com/co/"]]},
 {name:"Radio Garden",initial:"RG",type:"Mapa mundial de radio",desc:"Recorre el globo y descubre radios locales.",url:"https://radio.garden/",links:[]},
 {name:"Radio Browser",initial:"RB",type:"API de reproducción",desc:"Fuente principal del catálogo dinámico y de las señales de audio que se consultan en EMISFERIA.",url:"https://www.radio-browser.info/",links:[["Documentación","https://docs.radio-browser.info/"]]}
];
const COLOMBIA_CITIES=[
 ["Cartagena","https://aradio.org/es/places/vFPfo5Au/cartagena-colombia"],["Bogotá","https://aradio.org/es/places/E8VuzNNU/bogota-colombia"],["Medellín","https://aradio.org/es/places/4bt53WGI/medellin-colombia"],["Cali","https://aradio.org/es/places/4oT76Ufe/cali-colombia"],["Barranquilla","https://aradio.org/es/places/kvHh2EYU/barranquilla-colombia"]
];
// Referencias de fichas públicas consultadas en ARadio (Cartagena), no URLs de audio.
const CARTAGENA_REFERENCES=[
 ["ALR Jazz Radio","YuibFNET/alr-jazz-radio","ALR Jazz"],
 ["Alerta Cartagena AM 1270","OhBFZtlB/alerta-cartagena-am-1270","Alerta Cartagena"],
 ["Cristiana Radio","YY15S4el/cristiana-radio","Cristiana Radio"],
 ["Dimensión Estéreo","QlhTibEP/dimension-estereo","Dimensión"],
 ["El Sol 102.5 FM","cWXBZ5xb/el-sol-102-5-fm","El Sol"],
 ["Emisora la Voz de Dios","wVOybsIC/emisora-la-voz-de-dios","Voz de Dios"],
 ["La FM Cartagena","8Kk8LLjR/la-fm-cartagena","La FM"],
 ["La Mega FM 94.5","dYUIyv6O/la-mega-fm-94-5","La Mega"],
 ["La Reina","ViMhtAK2/la-reina","La Reina"],
 ["Olímpica Stereo FM 90.5","iMPHmxuO/olimpica-stereo-fm-90-5","Olímpica"],
 ["Radio Esperanza 1140 AM","ZFrI3CJY/radio-esperanza-1140-am","Radio Esperanza"],
 ["Radio Misión Celestial FM 104.1","EGSHQAyV/radio-mision-celestial-fm-104-1","Misión Celestial"],
 ["Radio Tiempo FM 88.5","yN1beXeL/radio-tiempo-fm-88-5","Radio Tiempo"],
 ["Santificate Radio FM 106.9","ZzEr7Piv/santificate-radio-fm-106-9","Santificate"],
 ["Sonido Virtual","6VQHV0iv/sonido-virtual","Sonido Virtual"],
 ["Sra. Arepa Radio","6iGAm4cV/sra-arepa-radio","Arepa"],
 ["Tropicana Cartagena","-K015O8r/tropicana-cartagena","Tropicana"]
].map(([name,path,query])=>({name,source:"ARadio",url:"https://aradio.org/es/stations/"+path,query,city:"Cartagena",countrycode:"CO"}));


// Selecciones dinámicas, con objetivos de cobertura por estilo (no son cifras inventadas de emisoras).
const MUSIC_COLLECTIONS=[
  {
    "id": "blu",
    "label": "Blu Radio Colombia",
    "description": "Información y noticias · Colombia",
    "quota": 6,
    "queries": [
      {
        "name": "Blu Radio",
        "countrycode": "CO"
      },
      {
        "name": "BluRadio",
        "countrycode": "CO"
      }
    ],
    "links": [
      [
        "Blu Radio · sitio oficial",
        "https://www.bluradio.com/"
      ]
    ]
  },
  {
    "id": "jibara",
    "label": "Música jíbara",
    "description": "Folclor puertorriqueño, cuatro, décimas y aguinaldos",
    "quota": 12,
    "queries": [
      {
        "name": "Puertorriqueña Radio"
      },
      {"name":"Puertoriqueña Radio"},
      {"name":"Cabo Rojo Radio"},
      {"name":"Radio Procer"},
      {"name":"La Onda Jibara"},
      {
        "name": "jibaro"
      },
      {
        "name": "jibara"
      },
      {
        "name": "jíbaro"
      },
      {
        "name": "jíbara"
      },
      {
        "tag": "jibaro"
      },
      {
        "tag": "jibara"
      },
      {
        "tag": "música jíbara"
      },
      {
        "tag": "musica jibara"
      },
      {
        "tag": "puerto rican folk"
      },
      {
        "tag": "aguinaldos"
      }
    ],
    "links": [
      [
        "Jibaro Radio · ficha",
        "https://mytuner-radio.com/radio/jibaro-radio-489829/"
      ],
      [
        "La Onda Jíbara · ficha",
        "https://www.colombia.com/radio/la-onda-jibara-puerto-rico-6527"
      ]
    ]
  },
  {
    "id": "son",
    "label": "Son cubano",
    "description": "Son tradicional, son montuno y música de raíz",
    "quota": 25,
    "queries": [
      {
        "tag": "son cubano"
      },
      {
        "name": "son cubano"
      },
      {
        "tag": "son montuno"
      },
      {
        "tag": "cuban son"
      },
      {
        "tag": "son"
      },
      {
        "tag": "traditional cuban music"
      }
    ],
    "links": [
      [
        "CubanFlow · Son cubano",
        "https://cubanflow.com/son-cubano-radio"
      ]
    ]
  },
  {
    "id": "cubana",
    "label": "Música cubana",
    "description": "Timba, rumba, mambo, bolero y música de Cuba",
    "quota": 45,
    "queries": [
      {
        "tag": "cuban music"
      },
      {
        "tag": "musica cubana"
      },
      {
        "tag": "música cubana"
      },
      {
        "tag": "cuban"
      },
      {
        "tag": "timba"
      },
      {
        "tag": "rumba cubana"
      },
      {
        "tag": "mambo"
      },
      {
        "countrycode": "CU",
        "tag": "music"
      },
      {
        "countrycode": "CU",
        "tag": "musica"
      }
    ],
    "links": [
      [
        "Radio Cadena Habana · ficha",
        "https://www.emisoras.net/es/cuba/cadena-habana"
      ]
    ]
  },
  {
    "id": "salsa",
    "label": "Salsa",
    "description": "Salsa clásica, romántica, dura y caleña",
    "quota": 105,
    "queries": [
      {
        "tag": "salsa"
      },
      {
        "tag": "salsa romantica"
      },
      {
        "tag": "salsa clásica"
      },
      {
        "tag": "salsa dura"
      },
      {
        "tag": "salsa colombiana"
      },
      {
        "tag": "salsa brava"
      }
    ]
  },
  {
    "id": "merengue",
    "label": "Merengue",
    "description": "Merengue clásico, típico, dominicano y urbano",
    "quota": 55,
    "queries": [
      {
        "tag": "merengue"
      },
      {
        "name": "merengue"
      },
      {
        "tag": "merengue tipico"
      },
      {
        "tag": "merengue típico"
      },
      {
        "tag": "merengue dominicano"
      }
    ]
  },
  {
    "id": "italia",
    "label": "Música italiana",
    "description": "Canzone, pop italiano y emisoras musicales de Italia",
    "quota": 65,
    "queries": [
      {
        "tag": "italian music"
      },
      {
        "tag": "musica italiana"
      },
      {
        "tag": "italian pop"
      },
      {
        "tag": "italo disco"
      },
      {
        "countrycode": "IT",
        "tag": "pop"
      },
      {
        "countrycode": "IT",
        "tag": "music"
      }
    ]
  },
  {
    "id": "francia",
    "label": "Música francesa",
    "description": "Chanson, variété y emisoras musicales de Francia",
    "quota": 65,
    "queries": [
      {
        "tag": "french music"
      },
      {
        "tag": "chanson"
      },
      {
        "tag": "chanson française"
      },
      {
        "tag": "french pop"
      },
      {
        "countrycode": "FR",
        "tag": "pop"
      },
      {
        "countrycode": "FR",
        "tag": "music"
      }
    ]
  },
  {
    "id": "japon",
    "label": "Música japonesa",
    "description": "J-pop, J-rock, anime y radios musicales de Japón",
    "quota": 55,
    "queries": [
      {
        "tag": "japanese music"
      },
      {
        "tag": "j-pop"
      },
      {
        "tag": "jpop"
      },
      {
        "tag": "anime"
      },
      {
        "tag": "j-rock"
      },
      {
        "tag": "enka"
      },
      {
        "countrycode": "JP",
        "tag": "music"
      }
    ]
  },
  {
    "id": "alemania",
    "label": "Música alemana",
    "description": "Deutschpop, schlager, volksmusik y radios musicales alemanas",
    "quota": 65,
    "queries": [
      {
        "tag": "german music"
      },
      {
        "tag": "schlager"
      },
      {
        "tag": "deutschpop"
      },
      {
        "tag": "volksmusik"
      },
      {
        "countrycode": "DE",
        "tag": "pop"
      },
      {
        "countrycode": "DE",
        "tag": "musik"
      }
    ]
  },
  {
    "id": "electronica",
    "label": "Electrónica",
    "description": "Techno, house, trance, ambient y EDM",
    "quota": 110,
    "queries": [
      {
        "tag": "electronic"
      },
      {
        "tag": "techno"
      },
      {
        "tag": "house"
      },
      {
        "tag": "trance"
      },
      {
        "tag": "electronica"
      },
      {
        "tag": "ambient"
      }
    ]
  },
  {
    "id": "dance",
    "label": "Dance",
    "description": "Dance, eurodance, club, disco y dance pop",
    "quota": 95,
    "queries": [
      {
        "tag": "dance"
      },
      {
        "tag": "eurodance"
      },
      {
        "tag": "dance pop"
      },
      {
        "tag": "club"
      },
      {
        "tag": "edm"
      },
      {
        "tag": "disco"
      }
    ]
  },
  {
    "id": "tropical",
    "label": "Más ritmos latinos",
    "description": "Bachata, vallenato, cumbia, champeta, boleros y tropical",
    "quota": 85,
    "queries": [
      {
        "tag": "bachata"
      },
      {
        "tag": "vallenato"
      },
      {
        "tag": "cumbia"
      },
      {
        "tag": "champeta"
      },
      {
        "tag": "bolero"
      },
      {
        "tag": "tropical"
      },
      {
        "tag": "latin music"
      }
    ]
  }
];


// Registro editorial de emisoras aportadas por el usuario y fuentes públicas.
const JIBARA_DIRECTORY=[
  {
    "id": "jibaro-radio",
    "name": "Jíbaro Radio",
    "description": "Música típica puertorriqueña",
    "type": "Especializada",
    "city": "Palm Bay, Florida",
    "countrycode": "US",
    "homepage": "https://www.jibaroradio.com/",
    "source": "https://mytuner-radio.com/radio/jibaro-radio-489829/",
    "matches": [
      "jibaro radio"
    ],
    "tags": "música jíbara,folk,puerto rico",
    "sourceLabel": "myTuner"
  },
  {
    "id": "radio-jibara",
    "name": "Radio Jíbara",
    "description": "Trovadores y música jíbara 24 horas",
    "type": "Especializada",
    "city": "Renton, Washington / Puerto Rico",
    "countrycode": "US",
    "homepage": "https://zeno.fm/radio/radio-Jibara/",
    "source": "https://mytuner-radio.com/es/emisora/radio-jibara-509068/",
    "matches": [
      "radio jibara"
    ],
    "tags": "música jíbara,trova,puerto rico"
  },
  {
    "id": "onda-jibara",
    "name": "La Onda Jíbara",
    "description": "Música tradicional de Puerto Rico",
    "type": "Especializada",
    "city": "San Juan",
    "countrycode": "PR",
    "homepage": "https://www.laondatropikalradio.com/",
    "source": "https://radios.im/puerto-rico/la-onda-jibara",
    "stream": "https://panel.laondatropikal.com/listen/la_onda_jibara/radio.mp3",
    "matches": [
      "la onda jibara",
      "onda jibara"
    ],
    "tags": "música jíbara,folclor,puerto rico",
    "extraSources": [
      {
        "label": "Emisoras Puerto Rico",
        "url": "https://www.emisoras-puertorico.com/la-onda-jibara"
      }
    ]
  },
  {
    "id": "puertorriquena-radio",
    "name": "Puertorriqueña Radio",
    "description": "Seis, décimas y aguinaldos",
    "type": "Especializada",
    "city": "Puerto Rico",
    "countrycode": "PR",
    "homepage": "https://puertorriquenaradio.blogspot.com",
    "source": "https://www.emisoras-puertorico.com/puertoriquena-radio",
    "matches": [
      "puertorriquena radio",
      "puertoriquena radio"
    ],
    "tags": "seis,decimas,aguinaldos"
  },
  {
    "id": "cabo-rojo-radio",
    "name": "Cabo Rojo Radio",
    "description": "Programas de música jíbara",
    "type": "Programación relacionada",
    "city": "Cabo Rojo",
    "countrycode": "PR",
    "homepage": "https://caborojoradio.com/",
    "source": "https://live365.com/es/station-index",
    "matches": [
      "cabo rojo radio"
    ],
    "tags": "programación variada,música típica"
  },
  {
    "id": "radio-procer",
    "name": "Radio Prócer",
    "description": "Programación musical y cultural puertorriqueña",
    "type": "Programación relacionada",
    "city": "Barranquitas",
    "countrycode": "PR",
    "homepage": "https://www.radioprocer1380.com/",
    "source": "https://netplayer.net/radio/procer-14887/listen",
    "stream": "https://sp.unoredcdn.net/8050/stream",
    "matches": [
      "radio procer",
      "procer",
      "wola"
    ],
    "tags": "folclor,programación variada"
  }
];
