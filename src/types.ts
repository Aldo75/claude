/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ArtPeriod {
  StileCompendiario = "Compendiario (XVI-XVII sec.)",
  IstoriatoCastellano = "Istoriato Castellano (XVII sec.)",
  BaroccoCastelli = "Barocco Castelli (XVIII sec.)",
  RococoeNeoclassico = "Rococò e Neoclassico (XVIII-XIX sec.)",
}

export interface Autore {
  id: string;
  nome: string;
  periodoAttivita: string;
  biografia: string;
}

export interface Opera {
  id: string;
  titolo: string;
  autoreId: string;
  autoreNome: string;
  periodo: ArtPeriod;
  tecnica: string;
  dimensioni: string;
  immagineUrl: string; // Base64 or Unsplash high-durability HD url
  dettaglioImmagineUrl?: string; // zoomed-in macro detail
  descrizioneNarrativa: string;
  storiaTecnica: string; // deep dive
  posizioneInVilla: string; // e.g., "Sala dei Grue - Primo Piano", "Salone di Rappresentanza"
  servizioOttoni?: boolean; // whether it belongs to the famous Ottoni service (19 pieces highlight)
  anno: string;
}

export interface Mostra {
  id: string;
  titolo: string;
  dataInizio: string;
  dataFine: string;
  curatore: string;
  artisti: string[];
  immagineCopertina: string;
  descrizione: string;
  catalogoDisponibile: boolean;
  prezzoCatalogo?: number;
}

export enum EventType {
  Didattica = "Didattica & Laboratori",
  Concerto = "Concerto",
  Conferenza = "Conferenza e Seminario",
  PercorsoTematico = "Percorso Tematico",
}

export interface Evento {
  id: string;
  titolo: string;
  tipologia: EventType;
  dataOra: string;
  descrizione: string;
  prezzo: number; // 0 for free
  postiDisponibili: number;
  immagineUrl: string;
}

// Blocks for GenericPageV2 Block-based Architecture (Headless CMS design pattern)
export type BlockType = 'Hero' | 'CollectionGrid' | 'Newsletter' | 'VillaInfo' | 'ExhibitionFeatured';

export interface BaseBlock {
  id: string;
  type: BlockType;
}

export interface HeroBlock extends BaseBlock {
  type: 'Hero';
  title: string;
  subtitle: string;
  videoUrlPlaceholder?: string;
  backdropImage: string;
  buttonText: string;
  buttonTarget: string;
}

export interface CollectionGridBlock extends BaseBlock {
  type: 'CollectionGrid';
  title: string;
  subtitle: string;
  itemsPerPage?: number;
}

export interface NewsletterBlock extends BaseBlock {
  type: 'Newsletter';
  title: string;
  subtitle: string;
  placeholderText: string;
  buttonText: string;
}

export interface VillaInfoBlock extends BaseBlock {
  type: 'VillaInfo';
  title: string;
  description: string;
  rooms: Array<{
    name: string;
    level: string;
    description: string;
    highlights: string[];
  }>;
}

export interface ExhibitionFeaturedBlock extends BaseBlock {
  type: 'ExhibitionFeatured';
  title: string;
  subtitle: string;
  mostraId: string;
}

export type PageBlock =
  | HeroBlock
  | CollectionGridBlock
  | NewsletterBlock
  | VillaInfoBlock
  | ExhibitionFeaturedBlock;

export interface PageData {
  id: string;
  title: string;
  slug: string;
  blocks: PageBlock[];
}
