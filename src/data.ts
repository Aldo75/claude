/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArtPeriod, Opera, Autore, Mostra, Evento, PageData, EventType } from "./types";

export const AUTORI: Autore[] = [
  {
    id: "carlo-antonio-grue",
    nome: "Carlo Antonio Grue",
    periodoAttivita: "1655 - 1723",
    biografia: "Il massimo maestro della maiolica castellana barocca. Ha introdotto la tecnica dell'oro a 'terzo fuoco' e perfezionato la resa chiaroscurale a tonalità calde sfumate di blu, giallo, verde rame e manganese, reinterpretando capolavori incisi della pittura europea."
  },
  {
    id: "francesco-antonio-grue",
    nome: "Francesco Antonio Saverio Grue",
    periodoAttivita: "1686 - 1746",
    biografia: "Figlio di Carlo Antonio Grue, intellettuale e dottore in leggi. Ha saputo fondere l'eccellenza vascolare abruzzese con influenze napoletane, arricchendo i dipinti ceramici con allusioni filosofiche, allegorie morali e splendidi effetti dorati."
  },
  {
    id: "carmine-gentili",
    nome: "Carmine Gentili",
    periodoAttivita: "1678 - 1763",
    biografia: "Allievo fedele di Carlo Antonio Grue. Maestro rinomato per la sua grazia figurativa e la delicatezza pastorale del tocco, particolarmente celebrato per le sue monumentali composizioni istoriate a tema mitologico e biblico."
  },
  {
    id: "gesualdo-fuina",
    nome: "Gesualdo Fuina",
    periodoAttivita: "1755 - 1822",
    biografia: "Interprete magistrale del neoclassicismo. Abbandona i densi schemi pittorici barocchi per abbracciare sfondi bianchi limpidi ornati da ghirlande floreali sospese, volatili d'incredibile eleganza figurativa e ricchi dettagli aurei."
  },
  {
    id: "liborio-grue",
    nome: "Liborio Grue",
    periodoAttivita: "1702 - 1776",
    biografia: "Un altro celebre esponente della dinastia Grue, attivo sia a Castelli che a Teramo. Famoso per i suoi piatti istoriati con delicate vedute di villaggi collinari abruzzesi sfumati in azzurro e manganese."
  }
];

export const OPERE: Opera[] = [
  {
    id: "piatto-ottoni-orfeo",
    titolo: "Piatto Istoriato con 'Orfeo che incanta gli animali'",
    autoreId: "carlo-antonio-grue",
    autoreNome: "Carlo Antonio Grue",
    periodo: ArtPeriod.IstoriatoCastellano,
    tecnica: "Maiolica dipinta in policromia a terzo fuoco con lumeggiature in oro zecchino",
    dimensioni: "Diametro 35.5 cm",
    immagineUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop", // Elegant historical plate style
    dettaglioImmagineUrl: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=1000&auto=format&fit=crop",
    descrizioneNarrativa: "Questo capolavoro assoluto fa parte del celebre 'Servizio Ottoni' commissionato per la nobile famiglia marchigiana. Rappresenta Orfeo che suona la viola circondato da belve ammansite. La densità luminosa dei blu carichi e le lumeggiature dorate cotte al terzo fuoco conferiscono un'aura celestiale.",
    storiaTecnica: "La tecnica prediletta di Carlo Antonio Grue prevede una complessa stesura tonale: le campiture scure formano le ombre, poi trattate con un sapiente tratteggio incrociato. L'applicazione dell'oro colloidale necessitava di un'ulteriore delicatissima cottura a temperature inferiori (circa 600°C).",
    posizioneInVilla: "Sala dei Grue - Primo Piano",
    servizioOttoni: true,
    anno: "Circa 1695"
  },
  {
    id: "idria-gracile-astrea",
    titolo: "Idria monumentale con 'Ritorno di Astrea'",
    autoreId: "francesco-antonio-grue",
    autoreNome: "Francesco Antonio Saverio Grue",
    periodo: ArtPeriod.BaroccoCastelli,
    tecnica: "Maiolica policroma modellata a mano con decoro barocco",
    dimensioni: "Altezza 58 cm, Larghezza 32 cm",
    immagineUrl: "https://images.unsplash.com/photo-1576016770956-debb63d900bb?q=80&w=1000&auto=format&fit=crop", // Classical vase look
    descrizioneNarrativa: "Una maestosa idria biansata raffigurante l'allegoria di Astrea (la Giustizia) che discende tra i pastori della mitica Età dell'Oro. Si distingue per la sinuosità dei manici a forma di serpi intrecciate e per le lumeggiature auree sui panneggi.",
    storiaTecnica: "Evidenzia il tipico stile 'barocco fiorito' castellano. I colori dominanti includono il giallo-antimonio, il verde-rame e l'esclusivo blu-cobalto sfumato, circondato dal tratto nero di manganese che funge da contorno grafico solido.",
    posizioneInVilla: "Salone di Rappresentanza - Primo Piano",
    anno: "1715"
  },
  {
    id: "vassoio-pastorale",
    titolo: "Grande Vassoio con 'Scena di caccia al cinghiale'",
    autoreId: "carmine-gentili",
    autoreNome: "Carmine Gentili",
    periodo: ArtPeriod.BaroccoCastelli,
    tecnica: "Grande vassoio ovale in maiolica policroma",
    dimensioni: "52 x 41 cm",
    immagineUrl: "https://images.unsplash.com/photo-1594122230689-48690024e329?q=80&w=1000&auto=format&fit=crop",
    descrizioneNarrativa: "Una vibrante narrazione plastica catturata su un grande bacino ovale. Gentili evoca l'energia della natura selvaggia abruzzese con cani da muta protesi nello slancio, cacciatori in abiti coevi e fitti querceti sfumati all'orizzonte.",
    storiaTecnica: "La stesura cromatica mostra un superbo uso del tratteggio a pennello sottile nei toni caldi del bistro e del giallo-arancio, alternato a freddi tocchi di turchese minerale che conferiscono profondità atmosferica al fondale collinare.",
    posizioneInVilla: "Sala Gentili - Primo Piano",
    anno: "1730"
  },
  {
    id: "zuccheriera-fuina",
    titolo: "Zuccheriera neoclassica con rose e filigrana d'oro",
    autoreId: "gesualdo-fuina",
    autoreNome: "Gesualdo Fuina",
    periodo: ArtPeriod.RococoeNeoclassico,
    tecnica: "Porcellana di Castelli dipinta a smalti policromi e oro zecchino",
    dimensioni: "Altezza 14 cm",
    immagineUrl: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?q=80&w=1000&auto=format&fit=crop",
    descrizioneNarrativa: "Delicato esempio del gusto tardo Settecentesco ispirato alle manifatture di Capodimonte e della Real Fabbrica di Napoli. Su uno smalto bianco eccezionalmente lucido spiccano ghirlande di roselline selvatiche dal colore fucsia squillante ricamate da fili d'oro zecchino.",
    storiaTecnica: "Un pezzo storico che testimonia il passaggio dal supporto ceramico rustico allo smalto vitreo candido. Fuina ottenne una formula segreta per uno smalto di straordinario spessore alabastrino esente da cavillature naturali.",
    posizioneInVilla: "Galleria Neoclassica - Piano Terra",
    anno: "Circa 1805"
  },
  {
    id: "bovino-compendiario",
    titolo: "Fiasca da pellegrino con 'Stemma nobiliare e paesaggio'",
    autoreId: "carlo-antonio-grue",
    autoreNome: "Anselmo Pompei (Attribuito)",
    periodo: ArtPeriod.StileCompendiario,
    tecnica: "Maiolica a versatore istoriato a smalto bianco denso 'compendiario'",
    dimensioni: "Altezza 31 cm",
    immagineUrl: "https://images.unsplash.com/photo-1581781862590-fde97f1fbc10?q=80&w=1000&auto=format&fit=crop",
    descrizioneNarrativa: "La fiasca riflette lo stile compendiario cinquecentesco della bottega dei Pompei a Castelli. Caratterizzata da una stesura di eccezionale freschezza, con pochi tratti rapidi e sicuri di colore giallo e blu su un fondo di smalto bianco latteo.",
    storiaTecnica: "Lo stile compendiario è focalizzato sulla rapidità esecutiva e sull'essenzialità del disegno. Si predilige il 'bianco di Faenza' o smalto stagno molto denso, su cui il pittore applica svelte lumeggiature azzurre e dorate.",
    posizioneInVilla: "Saletta del Compendiario - Piano Terra",
    anno: "Circa 1620"
  },
  {
    id: "piatto-ottoni-giuseppe",
    titolo: "Piatto Istoriato con 'Giuseppe venduto dai fratelli'",
    autoreId: "carlo-antonio-grue",
    autoreNome: "Carlo Antonio Grue",
    periodo: ArtPeriod.IstoriatoCastellano,
    tecnica: "Maiolica dipinta in policromia con lumeggiature in oro zecchino",
    dimensioni: "Diametro 35 cm",
    immagineUrl: "https://images.unsplash.com/photo-1590483736622-39da8af7ff8f?q=80&w=1000&auto=format&fit=crop",
    descrizioneNarrativa: "Appartenente anch'esso al sontuoso Servizio Ottoni. Ritrae la tragica scena biblica del tradimento di Giuseppe. I fratelli sono rappresentati in splendidi costumi di foggia romana romana, immersi in un bosco reso maestoso da ombre chiarofuse d'oro.",
    storiaTecnica: "Sotto l'egida di Carlo Antonio, la maiolica superò la fisionomia di semplice stoviglia per divenire pittura da camera. I riflessi dorati arricchiscono l'incrocio di luce delle chiome degli alberi.",
    posizioneInVilla: "Sala dei Grue - Primo Piano",
    servizioOttoni: true,
    anno: "1698"
  }
];

export const MOSTRE: Mostra[] = [
  {
    id: "mostra-ottocento",
    titolo: "Le Metamorfosi del Fango: La maiolica contemporanea incontra Castelli",
    dataInizio: "15 Maggio 2026",
    dataFine: "20 Settembre 2026",
    curatore: "Prof.ssa Valeria De Pompeis",
    artisti: [
      "Arnaldo Pomodoro",
      "Goffredo Guerrieri",
      "Ettore Sottsass (opere in ceramica)",
      "Mimmo Paladino"
    ],
    immagineCopertina: "https://images.unsplash.com/photo-1545987796-200677ee1011?q=80&w=1000&auto=format&fit=crop", // abstract art/exhibition light
    descrizione: "Una prestigiosa esposizione temporanea che mette in diretto dialogo i capolavori barocchi del Grue con le avanguardie plastiche del '900 e della scultura ceramica contemporanea in una cornice d'illuminazione immersiva curata dallo Studio Dodero-Forlani.",
    catalogoDisponibile: true,
    prezzoCatalogo: 35
  },
  {
    id: "mostra-futuristi",
    titolo: "Frammenti di Velocità: Balla, Cascella e il Futurismo in Abruzzo",
    dataInizio: "5 Ottobre 2026",
    dataFine: "15 Gennaio 2027",
    curatore: "Dott. Aldo Di Fabrizio",
    artisti: ["Giacomo Balla", "Tommaso Cascella", "Fortunato Depero (Arazzi)", "Basilio Cascella"],
    immagineCopertina: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop",
    descrizione: "Le geometrie frante e taglienti delle avanguardie futuriste reinterpretate attraverso i laboratori ceramici abruzzesi dei primi del Novecento, con bozzetti originali, piastre istoriate d'avanguardia ed arazzi d'epoca.",
    catalogoDisponibile: true,
    prezzoCatalogo: 28
  }
];

export const EVENTI: Evento[] = [
  {
    id: "ev-didattica-argilla",
    titolo: "Masterclass di Decorazione al Terzo Fuoco",
    tipologia: EventType.Didattica,
    dataOra: "Domenica 7 Giugno 2026 - Ore 10:00",
    descrizione: "Laboratorio interattivo guidato da maestri ceramisti della scuola d'arte di Castelli. Sperimenta le tecniche tradizionali di pittura su argilla smaltata con uso di metalli colloidali ed ossidi.",
    prezzo: 20,
    postiDisponibili: 15,
    immagineUrl: "https://images.unsplash.com/photo-1565192647048-f997ded879f0?q=80&w=1000&auto=format&fit=crop" // pottery workshop hands
  },
  {
    id: "ev-concerto-violino",
    titolo: "Risonanze Barocche in Villa Urania",
    tipologia: EventType.Concerto,
    dataOra: "Venerdì 26 Giugno 2026 - Ore 19:30",
    descrizione: "Un suggestivo concerto di musica da camera nel giardino storico della Villa. Esecuzione di partiture barocche per clavicembalo e viola da gamba del periodo del Grue, seguito da visita notturna guidata.",
    prezzo: 12,
    postiDisponibili: 60,
    immagineUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1000&auto=format&fit=crop" // music instrument/garden event
  },
  {
    id: "ev-visita-dodero",
    titolo: "Percorso Notturno: La Luce Dodero-Forlani sulle Maioliche",
    tipologia: EventType.PercorsoTematico,
    dataOra: "Tutti i Sabati di Giugno - Ore 21:00",
    descrizione: "Un percorso immersivo a luci spente dove l'unica illuminazione è data dal celebre impianto Dodero-Forlani progettato per esaltare i pigmenti dorati e blu del Servizio Ottoni. Guidato dal Conservatore capo.",
    prezzo: 8,
    postiDisponibili: 25,
    immagineUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop" // museum night light
  }
];

export const VILLA_ROOMS = [
  {
    name: "Sala dei Grue",
    level: "Primo Piano",
    description: "Il cuore sacro della collezione. Qui giacciono i diciannove piatti del Servizio Ottoni eseguiti da Carlo Antonio Grue, impreziositi da finiture d'oro e chiaroscuri rari.",
    highlights: ["Orfeo che incanta gli animali", "Giuseppe venduto dai fratelli"]
  },
  {
    name: "Sala Gentili",
    level: "Primo Piano",
    description: "Espone le opere di Carmine Gentili e dei suoi eredi. Dominano scene a forte impianto mitologico, caratterizzate da una delicatezza atmosferica sfumata in toni pastello.",
    highlights: ["Scena di caccia al cinghiale", "Adorazione dei Magi in maiolica"]
  },
  {
    name: "Galleria Neoclassica",
    level: "Piano Terra",
    description: "Dedito alla tarda produzione della dinastia dei Cappelletti e dell'eclettica opera decorativa di Gesualdo Fuina, tesa al bianco luccicante ed alle composizioni di squisito stampo floreale.",
    highlights: ["Zuccheriera neoclassica", "Minestraio imperiale con decoro a ghirlanda"]
  },
  {
    name: "Saletta del Compendiario",
    level: "Piano Terra",
    description: "Dedito allo sviluppo cinquecentesco transitorio. Pochi colori emblematici (antimonio, cobalto, rame, manganese) posati rapidamente sul candore vetrificato.",
    highlights: ["Fiasca da pellegrino Pompei", "Piatto araldico del Cardinale de' Medici"]
  }
];

// DYNAMIC CMS PAGE CONTENT (GenericPageV2 Block-based configuration)
export const HOMEPAGE_CMS_DATA: PageData = {
  id: "homepage-v2",
  title: "Benvenuti al Museo Paparella Treccia Devlet",
  slug: "home",
  blocks: [
    {
      id: "hero-section-1",
      type: "Hero",
      title: "Rinascimento & Barocco della Maiolica",
      subtitle: "Nel cuore di Pescara, l'eleganza ottocentesca di Villa Urania ospita 151 capolavori immortali della dinastia Grue e della ceramica d'Abruzzo.",
      backdropImage: "https://images.unsplash.com/photo-1566121318268-24b5ec9984e4?q=80&w=1600&auto=format&fit=crop", // Elegant historic interior/museum atmosphere
      buttonText: "Esplora Collezioni",
      buttonTarget: "#ceramics-collection"
    },
    {
      id: "collection-section-1",
      type: "CollectionGrid",
      title: "Le Opere Maggiori",
      subtitle: "I tesori custoditi al Museo Paparella Treccia Devlet. Filtra le maioliche per stile, dinastia artigiana o sala."
    },
    {
      id: "newsletter-section-1",
      type: "Newsletter",
      title: "Entra nel Circolo di Villa Urania",
      subtitle: "Iscriviti per ricevere in anteprima gli inviti alle inaugurazioni delle mostre temporanee, ai concerti in giardino e alle conferenze di storia artistica.",
      placeholderText: "Inserisci il tuo indirizzo e-mail...",
      buttonText: "Iscriviti Ora"
    }
  ]
};
