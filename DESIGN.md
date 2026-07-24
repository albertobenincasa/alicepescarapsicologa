---
name: Studio di Psicologia — Sito Vetrina
description: Landing page calda e rassicurante per uno studio di psicologia privato, pensata per abbassare l'ansia del primo contatto.
colors:
  terracotta: "oklch(0.56 0.13 42)"
  terracotta-tint: "oklch(0.93 0.03 50)"
  verdone: "oklch(0.38 0.09 150)"
  verdone-tint: "oklch(0.91 0.025 145)"
  bordeaux: "oklch(0.32 0.11 15)"
  bordeaux-tint: "oklch(0.91 0.03 20)"
  bg-white: "oklch(1.000 0.000 0)"
  surface-sand: "oklch(0.96 0.015 50)"
  ink: "oklch(0.22 0.015 40)"
  muted: "oklch(0.48 0.02 40)"
  error-ink: "oklch(0.47 0.16 25)"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  sm: "8px"
  md: "16px"
  lg: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "64px"
  xl: "112px"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.bg-white}"
    rounded: "{rounded.pill}"
    padding: "16px 36px"
  button-primary-hover:
    backgroundColor: "oklch(0.5 0.13 42)"
    textColor: "{colors.bg-white}"
    rounded: "{rounded.pill}"
    padding: "16px 36px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "15px 34px"
---

# Design System: Studio di Psicologia

## 1. Overview

**Creative North Star: "La stanza dello studio a fine pomeriggio"**

Il sistema visivo prende il posto immaginario di una stanza di terapia illuminata dalla luce calda del tardo pomeriggio: intonaco chiaro, terracotta cotta dal sole sui vasi, un ramo di ulivo scuro sul davanzale, un tessuto color vino appoggiato su una poltrona. È lo stesso registro di una rivista editoriale calma (pensiamo a Cereal Magazine) più che di un'app di prodotto: pagine ariose, tipografia che respira, il calore affidato a tre colori terrosi — terracotta, verdone, bordeaux — usati ciascuno con un compito preciso, su un fondo bianco puro, non color crema.

Rifiuta esplicitamente l'estetica da studio medico (blu clinico, icone da pronto soccorso, template "healthcare SaaS") e quella da wellness-influencer (pastelli zuccherosi, font script, stock photo di mani che si stringono). Rifiuta anche la grammatica da landing page SaaS: niente eyebrow maiuscolo sopra ogni sezione, niente hero-metric, niente badge di certificazione, niente numerazione 01/02/03 come scaffolding automatico.

Il movimento è "responsive, non coreografato": ogni sezione appare con un leggero fade-up all'ingresso, le interazioni (hover, focus, form) sono curate e morbide, ma non ci sono sequenze scroll-driven elaborate — per un pubblico spesso ansioso, la sorpresa non è un valore.

**Key Characteristics:**
- Fondo bianco puro, non crema — il calore lo portano i tre accenti terrosi, non il background
- Tre accenti con un ruolo ciascuno: terracotta (azione), verdone (decorativo/iconografia), bordeaux (enfasi emotiva)
- Serif calda per i titoli, sans umanistica per il corpo — contrasto editoriale, non istituzionale
- Spaziatura generosa, sezioni che respirano, mai più di un CTA primario per schermata
- Movimento minimo, sempre disattivabile via `prefers-reduced-motion`

## 2. Colors

Palette **full palette a 3 ruoli, con copertura ampia**: dopo una prima versione più restrained, la palette è stata volutamente estesa su richiesta — i tre accenti terrosi (terracotta, verdone, bordeaux) non vivono più solo in dettagli puntuali, ma colorano anche gli sfondi di sezione a rotazione, sempre in tinta piatta e pallida (mai gradienti rumorosi, mai due tinte sature nella stessa sezione). Il bianco puro resta un tono della sequenza, non l'unico sfondo. Ogni colore mantiene comunque il proprio ruolo dedicato: non sono intercambiabili.

### Primary
- **Terracotta** (`oklch(0.56 0.13 42)`): l'unico colore d'azione. CTA primaria ("Prenota un colloquio"), link attivi, focus ring, stato attivo dei controlli di form. Testo sempre bianco sopra questo fondo (il colore è troppo saturo per restare leggibile con ink scuro).
- **Terracotta Tenue** (`oklch(0.93 0.03 50)`): sfondo della card del form contatti; tinta di due dei quattro ambiti in "Ambiti di intervento". (Sezione "Come funziona il percorso" temporaneamente disattivata, vedi nota sotto la Regola della Tinta Piatta.)

### Secondary
- **Verdone** (`oklch(0.38 0.09 150)`): colore decorativo/iconografico. Mai su un CTA: il suo compito è arredare, non chiamare all'azione.
- **Verdone Tenue** (`oklch(0.91 0.025 145)`): sfondo della sezione "Chi sono" e del footer; tinta di uno dei quattro ambiti in "Ambiti di intervento".

### Tertiary
- **Bordeaux** (`oklch(0.32 0.11 15)`): enfasi emotiva — citazioni (blockquote). Testo bianco sopra questo fondo quando usato pieno.
- **Bordeaux Tenue** (`oklch(0.91 0.03 20)`): tinta di uno dei quattro ambiti in "Ambiti di intervento".

### Neutral
- **Bianco Puro** (`oklch(1.000 0.000 0)`): sfondo di Ambiti di intervento e Contatti — resta il tono che fa respirare la sequenza tra una sezione tinta e l'altra. L'Hero non è più bianco: usa la foto di sfondo, vedi sezione Components.
- **Sabbia Calda** (`oklch(0.96 0.015 50)`): tono neutro di riserva nel sistema, non attualmente assegnato a una sezione fissa; disponibile per superfici secondarie future.
- **Ink** (`oklch(0.22 0.015 40)`): testo principale, leggibile su bianco e su tutte le tinte pallide sopra elencate (contrasto verificato, mai testo grigio chiaro).
- **Muted** (`oklch(0.48 0.02 40)`): testo secondario, didascalie, meta-informazioni.
- **Error Ink** (`oklch(0.47 0.16 25)`): messaggi di errore nel form di contatto e stato `aria-invalid`. Volutamente distinto dal bordeaux (più arancio, meno vinaccia) per non essere confuso con l'accento emotivo.

### Named Rules
**La Regola del Bianco Non Crema.** Quando una sezione è neutra, è bianco puro (`oklch(1 0 0)`), mai tinto verso il crema/beige. Le sezioni colorate usano una delle tre tinte pallide della palette, mai una tinta neutra "calda per eleganza" senza nome nel sistema.

**La Regola dei Tre Ruoli.** Ogni accento ha un solo compito e non lo scambia mai con un altro, sia in versione piena che in tinta di sfondo: terracotta agisce, verdone decora, bordeaux emoziona. Se un elemento richiede un'azione dall'utente, è sempre terracotta o neutro — mai verdone o bordeaux.

**La Regola della Tinta Piatta.** Ogni sezione colorata usa una sola tinta pallida come sfondo, a tutta sezione, mai un gradiente o due tinte nella stessa sezione (eccezione dichiarata: l'overlay scuro sull'Hero fotografico, necessario per la leggibilità del testo, non è una tinta di sezione ma un trattamento di contrasto sopra una foto). La ricchezza viene dalla sequenza (Hero foto → Chi sono verdone → Ambiti bianco → Contatti bianco con card terracotta → Footer verdone), non dalla complessità di una singola sezione. Le sezioni "Come funziona il percorso" e il banner fotografico "Il primo passo…" sono temporaneamente disattivate (componenti commentati in `App.tsx`, non eliminati) e non fanno parte della sequenza corrente.

## 3. Typography

**Display Font:** Instrument Serif (con fallback Georgia, serif)
**Body Font:** Work Sans (con fallback system-ui, sans-serif)

**Character:** Instrument Serif porta calore e un tratto quasi calligrafico ai titoli — una serif contemporanea, distintiva, con terminali morbidi, mai istituzionale o da certificato medico (e meno "vista ovunque" delle serif AI-generiche come Fraunces). Disponibile solo in peso 400 (regular/italic): la gerarchia tra titoli si costruisce con dimensione e spaziatura, non con il peso. Work Sans è umanistica e molto leggibile, pensata per corpo di testo lungo letto da persone potenzialmente stressate o distratte: nessuna ambiguità nei caratteri, interlinea generosa.

### Hierarchy
- **Display** (weight 400, `clamp(2.25rem, 5vw, 4rem)`, line-height 1.05, letter-spacing -0.02em): titolo hero, massimo uno per pagina.
- **Headline** (weight 400, `clamp(1.5rem, 2.8vw, 2.25rem)`, line-height 1.15, letter-spacing -0.01em): titoli di sezione ("Chi sono", "Ambiti di intervento", ecc.).
- **Body** (weight 400, 1.0625rem, line-height 1.65): testo corrente. Larghezza massima 65–75ch per riga.
- **Label** (weight 500, 0.875rem, letter-spacing 0.01em): etichette di form, badge, meta-testo. Nessun maiuscolo forzato con tracking largo (evitare l'effetto "eyebrow" da landing page SaaS).
- **Quote** (Instrument Serif *italic*, `clamp(1.25rem, 2vw, 1.625rem)`, line-height 1.4): riservato alle citazioni (es. il pull-quote di "Chi sono").

### Named Rules
**La Regola del Contrasto Editoriale.** Instrument Serif e Work Sans non si alternano mai a caso: la serif è riservata a titoli e citazioni, la sans a tutto il resto (corpo, bottoni, form, nav). Non mischiare famiglie all'interno dello stesso elemento.

## 4. Elevation

Il sistema è **piatto per default**: nessuna ombra decorativa, la separazione tra sezioni è affidata al cambio di colore di sfondo e allo spazio bianco, non a bordi o ombre. Le uniche ombre ammesse sono ambientali e discrete, riservate a elementi che l'utente può toccare/attivare (campo form in focus, elementi in hover, dialog).

### Shadow Vocabulary
- **Ambient rest** (`box-shadow: 0 1px 2px oklch(0.22 0.015 40 / 0.04)`): appena percettibile, su elementi elevati a riposo.
- **Ambient hover** (`box-shadow: 0 8px 24px oklch(0.22 0.015 40 / 0.08)`): sollevamento leggero su hover di card e bottoni secondari.
- **Focus ring** (`box-shadow: 0 0 0 3px oklch(0.56 0.13 42 / 0.35)`): anello di focus in terracotta, visibile per navigazione da tastiera, obbligatorio su ogni elemento interattivo (requisito WCAG 2.1 AA).

### Named Rules
**La Regola della Quiete Piatta.** Nessun elemento è "sollevato" a riposo. L'ombra compare solo come risposta a un'interazione (hover, focus), mai come decorazione statica.

## 5. Components

### Hero
- **Shape:** foto a tutta larghezza/altezza sezione (`object-cover`), overlay sfumato scuro (`gradient-to-t from-ink/85 via-ink/45 to-ink/10`) per garantire contrasto 4.5:1 al testo bianco sopra qualunque punto della foto.
- Testo e CTA allineati in basso a sinistra sopra la parte più scura dell'overlay. Nessuna bolla decorativa: la texture/colore viene dalla foto stessa, non da forme sfocate aggiunte.
- Foto scelta con criterio: paesaggio caldo/dorato (non clinico, non estremo), coerente con la palette terracotta del sito.

### Buttons
- **Shape:** pill (`border-radius: 999px`)
- **Primary:** sfondo Terracotta, testo bianco, padding `16px 36px`, hover verso `oklch(0.5 0.13 42)` con leggero sollevamento (ambient hover). Usato una sola volta per schermata ("Prenota un colloquio").
- **Ghost/Secondary:** bordo 1px Ink a 20% opacità, testo Ink, sfondo trasparente, stesso padding meno 1px per compensare il bordo. Usato per CTA secondarie su fondo chiaro.
- **On Image:** bordo 1px bianco a 70% opacità, testo bianco — per CTA su fondo fotografico (Hero, banner con foto).

### Cards
- **Shape:** angoli morbidi (`border-radius: 28px`)
- Nessun bordo colorato laterale, nessuna ombra a riposo pesante. Separazione affidata al cambio di tinta tra una sezione e la successiva, non a bordi o ombre sulla card stessa.

### Forms (sezione Contatti)
- Campi con `border-radius: 16px`, bordo 1px Ink a 15% opacità, focus ring Terracotta a 3px.
- Placeholder e testo di errore devono rispettare contrasto 4.5:1 (mai grigio chiaro "per eleganza").

### Immagini di servizio (sezione Ambiti di intervento)
- **Shape:** card `flex flex-col`, angoli `28px`, padding `32-40px`, sfondo in una delle tre tinte pallide a rotazione (terracotta/verdone/bordeaux). Immagine grande (`160×160px`) dentro ciascuna card.
- Le 4 immagini attuali (Infanzia, Adolescenza, Giovani adulti, Genitorialità) sono illustrazioni esterne fornite dall'utente (stile flat multicolore), non le SVG a 1-2 colori del sistema — deroga intenzionale alla regola "mai clip-art da stock" perché sono illustrazioni originali scelte a mano, non fotografia stock. Vanno tenute coerenti tra loro come stile.

## 6. Do's and Don'ts

**Fai:**
- Alterna bianco puro e le tre tinte pallide seguendo la sequenza documentata; ogni sezione, una sola tinta piatta.
- Un solo CTA primario (terracotta) per vista.
- Rispetta i tre ruoli: terracotta agisce, verdone decora, bordeaux emoziona.
- Movimento minimo: fade-up leggero all'ingresso di sezione, nessuna coreografia scroll-driven.
- Rispetta sempre `prefers-reduced-motion` con alternativa statica.
- Scrivi micro-copy diretto e umano ("Scrivimi quando ti senti pronto/a", non "Contattaci ora!").

**Non fare:**
- Non usare blu clinico, croci mediche o iconografia da pronto soccorso.
- Non usare pastelli zuccherosi, font script o stock photo da wellness-influencer.
- Non usare eyebrow maiuscolo tracciato sopra ogni sezione, né numerazione 01/02/03 come scaffolding automatico.
- Non introdurre urgenza commerciale (countdown, badge "posti limitati", popup aggressivi).
- Non usare testo grigio chiaro su fondo chiaro "per eleganza": ogni testo deve superare i minimi di contrasto WCAG AA.
