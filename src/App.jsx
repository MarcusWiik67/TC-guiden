import React, { useEffect, useMemo, useState } from "react";
import { HashRouter, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles, X, CheckCircle2, ChevronDown, MessageCircle, MonitorPlay, ShieldAlert, Wrench, CalendarDays, LifeBuoy, Compass as CompassIcon, Sprout, ArrowRight, Star, Link2, Users, Handshake, Workflow, Target } from "lucide-react";

const pages = [
  { id: "new", icon: "🌱", title: "Ny som Team Coach", text: "Stöd för din första tid i rollen.", accent: "bg-violet-500" },
  { id: "ceremonies", icon: "📅", title: "Ceremoniguiden", text: "Praktiskt stöd för Scrum-event och refinement.", accent: "bg-teal-500" },
  { id: "problems", icon: "🚑", title: "TC-akuten", text: "Praktiskt stöd när något i teamet, samarbetet eller arbetssättet skaver.", accent: "bg-orange-500" },
  { id: "compass", icon: "🧭", title: "Scrum-kompassen", text: "Förstå Scrum, roller, artefakter, empirism och samband.", accent: "bg-indigo-500" },
];

const roleAreas = [
  {
    title: "Coacha och utveckla",
    summary: "Stärk samarbete, kvalitet, tvärfunktionalitet, självledarskap och ansvarstagande.",
    description: "Hjälp teamet utveckla sin egen förmåga att lösa problem, samarbeta och fatta beslut. Målet är inte att Team Coachen ska bli bättre på att styra teamet, utan att teamet successivt behöver mindre styrning.",
    actions: ["Ställ frågor innan du föreslår lösningar.", "Hjälp teamet tydliggöra mandat och ansvar.", "Synliggör när beslut i onödan går via Team Coachen.", "Uppmuntra kunskapsdelning, pararbete och swarming.", "Ge teamet möjlighet att själva facilitera och fatta beslut."],
    questions: ["Vad tycker ni att vi ska göra?", "Vad kan teamet lösa själva?", "Vad behöver ni från mig?"],
    watchOut: "Att coachning övergår i att du själv löser problemen."
  },
  {
    title: "Optimera flödet",
    summary: "Synliggör hinder och hjälp teamet förbättra arbetsflödet.",
    description: "Hjälp teamet förstå hur arbetet faktiskt rör sig från behov till färdigt värde, och vad som bromsar flödet.",
    actions: ["Synliggör pågående arbete.", "Uppmärksamma blockers.", "Identifiera beroenden och väntetider.", "Hjälp teamet avsluta innan nytt arbete startas.", "Synliggör återkommande oplanerat arbete."],
    questions: ["Vad är närmast klart?", "Vad står still just nu?", "Vad kan vi sluta starta?", "Var väntar arbete längst?"],
    watchOut: "Att optimera för att alla ska vara upptagna istället för att värde faktiskt blir klart."
  },
  {
    title: "Kontinuerlig förbättring",
    summary: "Skapa lärande genom retrospektiv, feedback och reflektion.",
    description: "Hjälp teamet bygga en vana där arbetssättet regelbundet granskas, små förändringar testas och resultaten följs upp.",
    actions: ["Följ upp tidigare retro-actions.", "Hjälp teamet formulera små experiment.", "Efterfråga vad teamet faktiskt lärde sig.", "Använd observationer och data istället för enbart magkänsla.", "Begränsa antalet samtidiga förbättringar.", "Använd flödet: Problem → Hypotes → Experiment → Observation → Lärande → Anpassning."],
    questions: ["Vad är den minsta förändringen vi kan testa nästa Sprint?", "Hur kommer vi märka om experimentet hjälper?"],
    watchOut: "Retrospektiv som producerar nya actions varje gång men aldrig följer upp dem."
  },
  {
    title: "Transparens",
    summary: "Hjälp teamet följa mål och synliggöra framsteg för lärande och beslut.",
    description: "Gör mål, arbete, hinder och framsteg tillräckligt synliga för att teamet ska kunna fatta bra beslut.",
    actions: ["Gör Sprintmålet synligt.", "Knyt arbetet till Produktmålet.", "Synliggör pågående arbete och blockers.", "Visa beroenden och oplanerat arbete.", "Gör förbättringsexperiment och beslut synliga."],
    questions: ["Vad behöver teamet kunna se för att själva fatta det här beslutet?", "Är det här tydligt för alla eller bara för några få?"],
    watchOut: "Att transparens blir rapportering uppåt istället för information som hjälper teamet fatta beslut."
  },
  {
    title: "Stötta och samverka",
    summary: "Arbeta nära Produktägare, andra Team Coaches och relevanta intressenter.",
    description: "Teamets förutsättningar slutar inte vid teamgränsen. Hjälp till att få samarbetet runt teamet att fungera utan att själv bli permanent mellanhand.",
    actions: ["Synliggör beroenden tidigt.", "Hjälp Produktägare och team skapa gemensam förståelse.", "Samverka med andra Team Coaches och RTE när det behövs.", "Lyft systemiska hinder som teamet inte kan lösa självt.", "Skapa direktkontakt mellan team, verksamhetsrepresentanter och intressenter."],
    questions: ["Behöver jag lösa detta åt teamet, eller behöver jag hjälpa rätt personer att prata med varandra?", "Vem behöver egentligen prata direkt med vem?"],
    watchOut: "Att Team Coachen blir permanent mellanhand för all kommunikation och alla beroenden."
  },
  {
    title: "Ceremonier",
    summary: "Etablera nödvändiga möten och facilitera bara i den mån det behövs.",
    description: "Din uppgift är inte att permanent leda alla teamets möten. Hjälp teamet förstå varför eventet finns, skapa ett fungerande upplägg och successivt ta mer ansvar själva.",
    actions: ["Tydliggör varför eventet finns.", "Anpassa faciliteringen efter teamets behov.", "Observera deltagande och interaktion.", "Testa olika faciliteringstekniker.", "Låt teammedlemmar successivt ta över faciliteringen.", "Reflektera efteråt över om mötet gav önskat värde."],
    questions: ["Om jag inte hade varit här, hade teamet kunnat göra detta själva?", "Vad behöver teamet ta över nästa gång?"],
    watchOut: "Att Team Coachen blir permanent mötesledare."
  }
];

const newCoachPhases = [
  { title: "0–30 dagar", icon: "🌱", subtitle: "Förstå och lär känna", groups: [
    { title: "Teamet", items: [{ id: "0-30-team-01-lar-kanna-teammedlemmarna", text: "Lär känna teammedlemmarna" }, { id: "0-30-team-02-prata-om-deras-forvantningar-pa-dig", text: "Prata om deras förväntningar på dig" }, { id: "0-30-team-03-forsta-vad-teamet-tycker-fungerar-br", text: "Förstå vad teamet tycker fungerar bra" }, { id: "0-30-team-04-fanga-utmaningar-teamet-sjalva-ser", text: "Fånga utmaningar teamet själva ser" }, { id: "0-30-team-05-forsta-ansvar-och-kompetens-i-teamet", text: "Förstå ansvar och kompetens i teamet" }, { id: "0-30-team-06-lar-dig-hur-teamet-kommunicerar", text: "Lär dig hur teamet kommunicerar" }] },
    { title: "Uppdraget", items: [{ id: "0-30-mission-01-forsta-teamets-uppdrag-och-mal", text: "Förstå teamets uppdrag och mål" }, { id: "0-30-mission-02-forsta-vilka-anvandare-teamet-skapar", text: "Förstå vilka användare teamet skapar värde för" }, { id: "0-30-mission-03-lar-kanna-produktagaren", text: "Lär känna Produktägaren" }, { id: "0-30-mission-04-identifiera-intressenter", text: "Identifiera intressenter" }, { id: "0-30-mission-05-identifiera-beroenden", text: "Identifiera beroenden" }, { id: "0-30-mission-06-satt-dig-in-i-backlogg-och-prioriter", text: "Sätt dig in i backlogg och prioritering" }] },
    { title: "Arbetssättet", items: [{ id: "0-30-ways-01-observera-daily-scrum", text: "Observera Daily Scrum" }, { id: "0-30-ways-02-delta-i-sprint-planning", text: "Delta i Sprint Planning" }, { id: "0-30-ways-03-se-hur-refinement-fungerar", text: "Se hur Refinement fungerar" }, { id: "0-30-ways-04-observera-sprint-review", text: "Observera Sprint Review" }, { id: "0-30-ways-05-observera-sprint-retrospective", text: "Observera Sprint Retrospective" }, { id: "0-30-ways-06-forsta-hur-arbete-kommer-in-i-teamet", text: "Förstå hur arbete kommer in i teamet" }, { id: "0-30-ways-07-se-hur-hinder-hanteras", text: "Se hur hinder hanteras" }, { id: "0-30-ways-08-undersok-om-retro-actions-foljs-upp", text: "Undersök om retro-actions följs upp" }] },
  ]},
  { title: "30–60 dagar", icon: "🔍", subtitle: "Skapa en nulägesbild", groups: [
    { title: "Reflektera", items: [{ id: "30-60-reflect-01-vad-fungerar-riktigt-bra", text: "Vad fungerar riktigt bra?" }, { id: "30-60-reflect-02-vilka-utmaningar-aterkommer", text: "Vilka utmaningar återkommer?" }, { id: "30-60-reflect-03-hur-sjalvgaende-ar-teamet", text: "Hur självgående är teamet?" }, { id: "30-60-reflect-04-tar-teamet-gemensamt-ansvar", text: "Tar teamet gemensamt ansvar?" }, { id: "30-60-reflect-05-ar-mandat-otydliga", text: "Är mandat otydliga?" }, { id: "30-60-reflect-06-finns-flaskhalsar", text: "Finns flaskhalsar?" }, { id: "30-60-reflect-07-hur-fungerar-samarbetet-med-produkta", text: "Hur fungerar samarbetet med Produktägaren?" }, { id: "30-60-reflect-08-hur-fungerar-kommunikationen", text: "Hur fungerar kommunikationen?" }, { id: "30-60-reflect-09-ger-ceremonierna-ratt-varde", text: "Ger ceremonierna rätt värde?" }] },
    { title: "Stäm av med teamet", items: [{ id: "30-60-align-01-dela-vad-som-fungerar-bra", text: "Dela vad som fungerar bra" }, { id: "30-60-align-02-dela-monster-som-skaver", text: "Dela mönster som skaver" }, { id: "30-60-align-03-fraga-om-teamet-kanner-igen-bilden", text: "Fråga om teamet känner igen bilden" }, { id: "30-60-align-04-be-teamet-komplettera", text: "Be teamet komplettera" }, { id: "30-60-align-05-valj-1-2-utvecklingsomraden", text: "Välj 1–2 utvecklingsområden" }, { id: "30-60-align-06-bestam-hur-ni-foljer-upp", text: "Bestäm hur ni följer upp" }] },
  ]},
  { title: "60–90 dagar", icon: "🧪", subtitle: "Coacha förändring", groups: [
    { title: "Experiment", items: [{ id: "60-90-experiment-01-valj-1-2-forbattringsomraden", text: "Välj 1–2 förbättringsområden" }, { id: "60-90-experiment-02-formulera-ett-experiment", text: "Formulera ett experiment" }, { id: "60-90-experiment-03-bestam-uppfoljning", text: "Bestäm uppföljning" }, { id: "60-90-experiment-04-testa-en-ny-faciliteringsmetod", text: "Testa en ny faciliteringsmetod" }, { id: "60-90-experiment-05-folj-upp-effekten", text: "Följ upp effekten" }, { id: "60-90-experiment-06-justera-det-som-inte-fungerar", text: "Justera det som inte fungerar" }] },
    { title: "Självledarskap", items: [{ id: "60-90-self-01-fraga-efter-teamets-losning-forst", text: "Fråga efter teamets lösning först" }, { id: "60-90-self-02-lat-teamet-facilitera-daily", text: "Låt teamet facilitera Daily" }, { id: "60-90-self-03-lat-teamet-aga-retro-actions", text: "Låt teamet äga retro-actions" }, { id: "60-90-self-04-synliggor-beslut-teamet-kan-fatta", text: "Synliggör beslut teamet kan fatta" }, { id: "60-90-self-05-sluta-gora-en-sak-teamet-kan-ta-over", text: "Sluta göra en sak teamet kan ta över" }, { id: "60-90-self-06-uppmuntra-teamet-att-hantera-hinder", text: "Uppmuntra teamet att hantera hinder" }] },
  ]},
  { title: "90+ dagar", icon: "🚀", subtitle: "Vad kan jag sluta göra?", groups: [
    { title: "Självledarskap", items: [{ id: "90-plus-self-01-kan-teamet-kora-daily-utan-dig", text: "Kan teamet köra Daily utan dig?" }, { id: "90-plus-self-02-driver-teamet-egna-forbattringar", text: "Driver teamet egna förbättringar?" }, { id: "90-plus-self-03-foljer-teamet-upp-retro-actions", text: "Följer teamet upp retro-actions?" }, { id: "90-plus-self-04-tar-teamet-gemensamt-ansvar", text: "Tar teamet gemensamt ansvar?" }, { id: "90-plus-self-05-anpassar-teamet-sitt-arbetssatt", text: "Anpassar teamet sitt arbetssätt?" }, { id: "90-plus-self-06-gar-beslut-via-dig-i-onodan", text: "Går beslut via dig i onödan?" }] },
    { title: "Din utveckling", items: [{ id: "90-plus-development-01-vad-behover-teamet-mest-fran-dig-nu", text: "Vad behöver teamet mest från dig nu?" }, { id: "90-plus-development-02-vad-kan-teamet-gora-sjalva", text: "Vad kan teamet göra själva?" }, { id: "90-plus-development-03-vilka-hinder-behover-lyftas-externt", text: "Vilka hinder behöver lyftas externt?" }, { id: "90-plus-development-04-hur-utvecklar-du-samarbetet-med-prod", text: "Hur utvecklar du samarbetet med Produktägaren?" }, { id: "90-plus-development-05-vilken-coachningsformaga-vill-du-utv", text: "Vilken coachningsförmåga vill du utveckla?" }, { id: "90-plus-development-06-be-teamet-om-feedback-pa-ditt-tc-sto", text: "Be teamet om feedback på ditt TC-stöd" }] },
  ]},
];

const ceremonies = [
  {
    id: "daily", icon: "☀️", title: "Daily Scrum", time: "15 min",
    purpose: "Granska framsteg mot Sprintmålet och anpassa Sprintbackloggen för att skapa en genomförbar plan för nästa arbetsdag.",
    guide: "Scrumguiden beskriver Daily Scrum som ett 15-minuters event för Utvecklarna i Scrumteamet. Syftet är att granska framsteg mot Sprintmålet och vid behov anpassa Sprintbackloggen. Det finns inget obligatoriskt frågeformat: Utvecklarna väljer den struktur och teknik som hjälper dem fokusera på Sprintmålet och skapa en plan för nästa arbetsdag.",
    scrumGuide: ["15 minuter varje arbetsdag under Sprinten", "Utvecklarna deltar och ansvarar för upplägget", "Fokus är framsteg mot Sprintmålet, inte statusrapportering", "Sprintbackloggen anpassas vid behov", "Ingen särskild tre-frågor-rutin krävs"],
    before: ["Ha Sprintmålet synligt", "Öppna Sprintbackloggen eller teamets tavla", "Se till att pågående arbete, blockers och beroenden är synliga", "Förbered inte en statusrunda"],
    steps: ["Börja med Sprintmålet", "Titta på arbetet tillsammans", "Synliggör hinder, beroenden och behov av samarbete", "Anpassa dagens plan och Sprintbackloggen vid behov", "Parkera problemlösning som inte kräver hela teamet"],
    coach: ["Låt teamet prata med varandra, inte rapportera till dig", "Ställ frågor som för samtalet tillbaka till Sprintmålet", "Undvik att fördela uppgifter eller lösa varje blocker själv", "Hjälp teamet hålla 15-minutersramen", "Backa gradvis ur faciliteringen"],
    rescue: "Blir Daily en statusrapport? Sluta gå person för person. Visa Sprintmålet och fråga: Vad behöver vi göra tillsammans idag för att komma närmare målet?",
    runbook: [
      { title: "Sätt fokus på Sprintmålet", do: "Börja med Sprintmålet och gör det synligt för teamet.", say: "Hur ligger vi till mot Sprintmålet just nu?", check: "Teamet pratar om Sprintmålet och arbetet som helhet, inte rapporterar person för person till Team Coachen." },
      { title: "Granska nuläget tillsammans", do: "Titta gemensamt på Sprintbackloggen eller teamets tavla och börja med pågående arbete.", say: "Vad behöver vi få framåt eller avsluta idag för att komma närmare Sprintmålet?", check: "Teamet har en gemensam bild av nuläget och dagens viktigaste fokus." },
      { title: "Synliggör hinder och beroenden", do: "Fånga sådant som blockerar arbetet eller kräver samarbete utan att lösa allt i detalj under Daily.", say: "Finns något som blockerar oss, kräver hjälp eller gör att vi behöver samordna oss idag?", check: "Hinder och beroenden är synliga och rätt personer vet vad som behöver hända efter Daily." },
      { title: "Skapa dagens gemensamma plan", do: "Låt teamet anpassa planen utifrån det ni precis lärt er.", say: "Behöver vi ändra något i dagens plan för att maximera våra chanser att nå Sprintmålet?", check: "Teamet har en genomförbar gemensam plan för nästa arbetsdag." },
      { title: "Avsluta och parkera fördjupningar", do: "Avsluta inom 15 minuter och parkera problemlösning till efter Daily.", say: "Är planen tydlig för idag? Vilka behöver stanna kvar efter Daily?", check: "Daily är avslutad inom tidsboxen och fortsatta diskussioner har rätt deltagare." },
    ],
  },
  {
    id: "planning", icon: "🎯", title: "Sprint Planning", time: "max 8 h för en Sprint på en månad",
    purpose: "Starta Sprinten genom att gemensamt skapa ett Sprintmål, välja relevant arbete och göra en plan för hur arbetet kan genomföras.",
    guide: "Scrumguiden beskriver Sprint Planning som eventet som initierar Sprinten genom att lägga planen för det kommande arbetet. Hela Scrumteamet skapar planen tillsammans. Planeringen behandlar tre områden: varför Sprinten är värdefull, vad som kan bli klart och hur det valda arbetet ska genomföras.",
    scrumGuide: ["Hela Scrumteamet deltar", "Ett Sprintmål formuleras innan Sprint Planning avslutas", "Utvecklarna väljer tillsammans med Produktägaren vad som kan göras", "Utvecklarna bestämmer hur arbetet genomförs", "Sprintmålet, valda poster och planen bildar Sprintbackloggen", "Max 8 timmar för en månads Sprint"],
    before: ["Säkerställ att viktiga Product Backlog-poster är tillräckligt förstådda", "Ha Produktmålet synligt", "Ha en realistisk bild av kapacitet och förutsättningar", "Ta med relevanta lärdomar från tidigare Sprintar", "Bjud vid behov in personer som kan ge råd"],
    steps: ["Varför är Sprinten värdefull? Formulera Sprintmålet", "Vad kan bli klart? Välj arbete som stödjer målet", "Hur ska arbetet genomföras? Skapa en första plan", "Synliggör beroenden, risker och kapacitet", "Kontrollera att teamet tror på helheten"],
    coach: ["Håll samtalet kring varför, vad och hur", "Låt hela Scrumteamet formulera Sprintmålet", "Låt Utvecklarna bedöma vad som är realistiskt", "Undvik att fördela arbete till individer", "Synliggör risker utan att detaljplanera bort all osäkerhet", "Fråga om teamet tror på planen"],
    rescue: "Blir Sprint Planning en dragkamp om hur mycket som ska pressas in? Gå tillbaka till Sprintmålet och fråga vilket arbete teamet realistiskt behöver kunna genomföra för att nå målet.",
    runbook: [
      { title: "Skapa sammanhang och visa Produktmålet", do: "Börja med Produktmålet, de viktigaste prioriteringarna och sådant som påverkar teamets kapacitet.", say: "Vad är viktigast för produkten just nu, och vilka förutsättningar behöver vi ta hänsyn till?", check: "Teamet förstår sammanhanget och de viktigaste förutsättningarna." },
      { title: "Formulera varför Sprinten är värdefull", do: "Låt Scrumteamet formulera ett Sprintmål som ger arbetet riktning.", say: "Vad vill vi ha åstadkommit när Sprinten är slut?", check: "Det finns ett begripligt Sprintmål som beskriver värde eller resultat." },
      { title: "Välj vad som kan bli klart", do: "Utgå från Sprintmålet och låt Utvecklarna tillsammans med Produktägaren välja relevant arbete.", say: "Vilket arbete behöver vi realistiskt kunna färdigställa för att nå Sprintmålet?", check: "Det valda arbetet stödjer Sprintmålet och mängden bedöms som realistisk." },
      { title: "Planera hur arbetet ska genomföras", do: "Låt Utvecklarna diskutera hur arbetet kan utvecklas till ett färdigt Inkrement.", say: "Hur behöver vi angripa arbetet och vilka beroenden behöver vi tänka på?", check: "Teamet har en genomförbar första plan och Utvecklarna äger hur." },
      { title: "Kontrollera Sprintmålet och Sprintbackloggen", do: "Granska målet, arbetet och planen som en helhet.", say: "Tror vi på den här planen?", check: "Sprintmålet är tydligt och Sprintbackloggen hänger ihop." },
    ],
  },
  {
    id: "refinement", icon: "🔍", title: "Backlog Refinement", time: "Löpande under Sprinten",
    purpose: "Gör kommande Product Backlog-poster mindre, tydligare och tillräckligt förstådda för framtida Sprint Planning.",
    guide: "Scrumguiden beskriver Product Backlog refinement som en löpande aktivitet där Product Backlog-poster bryts ner och preciseras. Refinement är alltså inte ett formellt Scrum-event med föreskriven tidsbox eller mötesform. Det kan vara återkommande möten, men också en kontinuerlig process under Sprinten.",
    scrumGuide: ["Refinement är en löpande aktivitet, inte ett formellt event", "Poster bryts ner och preciseras", "Detaljer kan vara beskrivning, ordning och storlek", "Hur mycket refinement som behövs varierar", "Utvecklarna ansvarar för uppskattningen av storlek", "Refinement kan ske i möten eller kontinuerligt"],
    before: ["Välj poster som faktiskt behöver mer förståelse", "Säkerställ att behov och värde kan beskrivas", "Ta med relevanta frågor, beroenden och tekniska osäkerheter", "Fundera på vilka personer som faktiskt behövs", "Vänta inte på nästa möte om en post behöver förtydligas tidigare"],
    steps: ["Skapa sammanhang kring behovet och Produktmålet", "Skapa gemensam förståelse", "Synliggör risker, beroenden och antaganden", "Bryt ner stora poster när det hjälper", "Låt Utvecklarna bedöma storleken när förståelsen räcker", "Bestäm nästa steg"],
    coach: ["Målet är gemensam förståelse, inte perfekta krav", "Skapa utrymme för frågor och utmaning", "Undvik att refinement blir en presentation", "Bryt ner utan att detaljplanera för tidigt", "Anpassa arbetssättet efter behov", "Sluta förfina när förståelsen är tillräcklig"],
    rescue: "Blir refinement ett långt möte där Produktägaren går igenom backloggen rad för rad? Välj bara de poster som faktiskt behöver gemensam förståelse och behandla refinement som en löpande process.",
    runbook: [
      { title: "Välj vad som behöver förfinas", do: "Börja med de poster som faktiskt behöver mer gemensam förståelse.", say: "Vilka poster behöver vi förstå bättre för att kunna fatta bra beslut framåt?", check: "Teamet arbetar med ett begränsat antal relevanta poster." },
      { title: "Beskriv behov och värde", do: "Beskriv problemet, användarbehovet och varför posten är viktig.", say: "Vilket problem försöker vi lösa, för vem och vilket värde hoppas vi skapa?", check: "Teamet förstår behovet bakom posten." },
      { title: "Skapa gemensam förståelse", do: "Bjud in frågor och synliggör antaganden, risker och beroenden.", say: "Vad behöver vi veta för att förstå den här posten bättre?", check: "Viktiga frågor och osäkerheter är synliga." },
      { title: "Bryt ner och uppskatta när det behövs", do: "Bryt ner posten om storleken gör den svår att förstå eller genomföra.", say: "Är posten tillräckligt liten och begriplig?", check: "Posten är tillräckligt tydlig för nästa steg utan onödig detaljplanering." },
      { title: "Bestäm nästa steg", do: "Avsluta med om posten är tillräckligt förstådd eller behöver mer information.", say: "Vad är nästa steg för den här posten?", check: "Öppna frågor har en tydlig väg framåt." },
    ],
  },
  {
    id: "review", icon: "👀", title: "Sprint Review", time: "max 4 h för en Sprint på en månad",
    purpose: "Granska resultatet av Sprinten tillsammans med intressenter och avgör vilka anpassningar som är mest värdefulla framåt.",
    guide: "Scrumguiden beskriver Sprint Review som ett arbetstillfälle där Scrumteamet och relevanta intressenter granskar resultatet och diskuterar framsteg mot Produktmålet. Sprint Review ska vara ett samarbetsmöte, inte en presentation där intressenterna bara tittar på.",
    scrumGuide: ["Resultatet granskas med relevanta intressenter", "Framsteg mot Produktmålet diskuteras", "Förändrade förutsättningar utforskas", "Deltagarna samarbetar kring möjliga nästa steg", "Product Backlog kan anpassas", "Review är ett arbetstillfälle, inte bara en demo", "Max 4 timmar för en månads Sprint"],
    before: ["Bjud in relevanta intressenter", "Ha Sprintmålet och Produktmålet synliga", "Bestäm vilket faktiskt resultat som är mest värdefullt att granska", "Förbered riktade feedbackfrågor", "Synliggör förändrade behov, risker och lärdomar"],
    steps: ["Sätt sammanhanget", "Granska resultatet", "Skapa dialog", "Titta framåt", "Knyt ihop nästa steg"],
    coach: ["Designa Review som dialog, inte demo", "Koppla resultatet till Produktmålet och värdet", "Bjud aktivt in intressenternas perspektiv", "Låt teamet visa och diskutera resultatet", "Ge plats åt nya insikter och förändrade förutsättningar", "Översätt feedback till lärande utan att göra nästa Planning"],
    rescue: "Blir Sprint Review bara en demo där alla säger 'ser bra ut'? Stanna efter varje relevant resultat och fråga: Vad lär vi oss? Vad har förändrats? Påverkar det vad vi borde prioritera framåt?",
    runbook: [
      { title: "Sätt sammanhang med Produktmål och Sprintmål", do: "Påminn om Produktmålet, Sprintmålet och vad teamet försökte åstadkomma.", say: "Vad var Sprintmålet och hur bidrar resultatet till Produktmålet?", check: "Fokus ligger på värde och resultat, inte aktiviteter." },
      { title: "Granska Sprintens resultat", do: "Låt teamet visa det faktiska Inkrementet och relevanta lärdomar.", say: "Vad ser vi när vi jämför resultatet med Sprintmålet?", check: "Det som granskas är verkligt resultat, inte en statusrapport." },
      { title: "Skapa dialog och samla perspektiv", do: "Bjud aktivt in intressenter att reagera, ställa frågor och bidra med kunskap.", say: "Vad fungerar? Vad saknas? Vad har vi lärt oss?", check: "Review har blivit en dialog mellan Scrumteamet och intressenterna." },
      { title: "Utforska vad som har förändrats", do: "Lyft nya behov, risker och möjligheter som uppstått sedan Sprinten startade.", say: "Vad vet vi nu som vi inte visste när Sprinten började?", check: "Nya insikter som kan påverka riktningen är synliga." },
      { title: "Fånga lärande och möjliga nästa steg", do: "Sammanfatta de viktigaste insikterna och möjliga anpassningar.", say: "Vad betyder detta för Product Backlog och våra kommande prioriteringar?", check: "Gruppen delar bilden av lärandet utan att detaljplanera nästa Sprint." },
    ],
  },
  {
    id: "retro", icon: "🔄", title: "Sprint Retrospective", time: "max 3 h för en Sprint på en månad",
    purpose: "Granska hur den senaste Sprinten fungerade och planera konkreta sätt att öka kvalitet och effektivitet.",
    guide: "Scrumguiden beskriver Sprint Retrospective som Scrumteamets tillfälle att planera hur kvalitet och effektivitet kan öka. Teamet granskar hur Sprinten gick vad gäller individer, interaktioner, processer, verktyg och Definition of Done och identifierar de mest hjälpsamma förändringarna.",
    scrumGuide: ["Hela Scrumteamet granskar Sprinten", "Individer, interaktioner, processer, verktyg och Definition of Done kan granskas", "Problem och orsaker utforskas", "Hjälpsamma förändringar prioriteras", "Förbättringar kan läggas till nästa Sprintbacklogg", "Max 3 timmar för en månads Sprint"],
    before: ["Följ upp förra retrons förbättring", "Välj ett format som passar teamets aktuella behov", "Ta med relevanta observationer eller data", "Skapa en miljö där teamet kan prata öppet", "Fundera på hur alla kan komma till tals"],
    steps: ["Skapa trygghet och sätt syftet", "Följ upp förra förbättringen", "Samla perspektiv på Sprinten", "Utforska mönster och orsaker", "Välj det viktigaste området", "Bestäm experiment, ägarskap och uppföljning"],
    coach: ["Skapa psykologisk trygghet", "Börja med uppföljning", "Använd tyst reflektion och strukturerade rundor när det behövs", "Hjälp teamet gå från symptom till orsaker", "Begränsa förbättringsarbetet till en eller ett par förändringar", "Låt teamet äga förändringen"],
    rescue: "Blir retron samma diskussion utan förändring? Börja med förra retrons beslut: Vad testade vi faktiskt och vilken effekt såg vi? Välj sedan ett mindre experiment med tydlig ägare och uppföljning.",
    runbook: [
      { title: "Skapa trygghet och sätt syftet", do: "Inled med varför ni är här och etablera spelregler för ett öppet, respektfullt samtal.", say: "Vi granskar vårt arbetssätt för att lära och förbättra, inte för att hitta syndabockar.", check: "Alla förstår syftet och samtalsklimatet känns tryggt." },
      { title: "Följ upp föregående förbättring", do: "Ta fram förra retrons experiment och utvärdera vad som faktiskt hände.", say: "Vad testade vi? Vad såg vi för effekt?", check: "Teamet har fångat konkret lärande innan nya förbättringsidéer skapas." },
      { title: "Samla perspektiv på Sprinten", do: "Ge först tyst reflektionstid och samla sedan observationer från hela teamet.", say: "Vad hjälpte oss, vad bromsade oss och vad överraskade oss?", check: "Alla har fått möjlighet att bidra." },
      { title: "Utforska mönster och orsaker", do: "Gruppera observationer och välj det viktigaste området att förstå djupare.", say: "Vilket mönster ser vi och vad i vårt arbetssätt kan bidra till det?", check: "Samtalet handlar om arbetssätt och system, inte om att bedöma individer." },
      { title: "Välj förbättring och bestäm uppföljning", do: "Formulera ett litet experiment som teamet realistiskt kan genomföra nästa Sprint.", say: "Vad testar vi nästa Sprint, vem tar första steget och när följer vi upp?", check: "Förbättringen är konkret, synlig och har ett tydligt sätt att följas upp." },
    ],
  },
];

const problems = [
  { id: "direction", category: "Självledarskap", icon: "👥", title: "Teamet väntar på att jag ska styra", causes: ["Teamets mandat är otydligt", "Team Coachen har gradvis blivit beslutsfattare", "Teamet är vant vid att någon annan organiserar arbetet"], questions: ["Vad tycker ni att vi ska göra?", "Vilket beslut kan ni själva fatta här?", "Vad behöver ni från mig för att komma vidare?"], experiment: "Fråga före svar: ställ två öppna frågor innan du själv föreslår en lösning.", watch: "Teammedlemmarna börjar prata mer direkt med varandra och tar fler beslut utan att gå via Team Coachen." },
  { id: "solve", category: "Självledarskap", icon: "👥", title: "Jag löser för mycket åt teamet", causes: ["Det känns snabbare att lösa problemet själv", "Gränsen mellan stöd och ansvar är otydlig", "Teamet har lärt sig att TC tar över"], questions: ["Vem äger egentligen problemet?", "Vad har ni redan testat?", "Vilket första steg kan teamet ta?"], experiment: "Två frågor först: låt teamet beskriva två möjliga vägar innan du ger ett förslag.", watch: "Teamet kommer oftare med egna alternativ och ber om stöd snarare än färdiga svar." },
  { id: "shared", category: "Självledarskap", icon: "👥", title: "Teamet tar inte gemensamt ansvar", causes: ["Arbetet är starkt kopplat till individer", "Sprintmålet används inte som gemensam riktning", "Teamet saknar vana att hjälpa varandra över kompetensgränser"], questions: ["Vad behöver teamet lyckas med tillsammans?", "Var är vi mest sårbara om bara en person kan arbetet?", "Vad kan vi göra gemensamt redan denna Sprint?"], experiment: "Välj en prioriterad backloggpost och planera den gemensamt med pararbete, swarming eller tydliga hjälppunkter.", watch: "Fler erbjuder hjälp och Sprintmålet diskuteras som ett gemensamt ansvar." },
  { id: "quiet", category: "Samarbete", icon: "🤝", title: "Teamet är väldigt tyst", causes: ["Frågorna är för breda eller ställs direkt i helgrupp", "Några behöver mer reflektionstid", "Det kan saknas trygghet att uttrycka avvikande perspektiv"], questions: ["Vad gör det lättare för alla att bidra?", "Vilken del av frågan kan vi först tänka på individuellt?", "Finns perspektiv vi ännu inte har hört?"], experiment: "Tänk, skriv, runda: ge två minuters tyst reflektion och låt sedan alla dela ett perspektiv var.", watch: "Fler röster hörs och teamet bygger vidare på varandras tankar.", research: { summary: "Forskning om psykologisk trygghet pekar på samband med lärande, informationsdelning och möjligheten att uttrycka avvikande perspektiv. Evidensen för exakt vilka enskilda interventioner som bäst skapar psykologisk trygghet är mer begränsad.", practice: "Tyst individuell reflektion och strukturerade rundor kan sänka tröskeln för deltagande, men bör ses som samtalsstöd och inte som en snabb lösning på låg psykologisk trygghet.", sources: [{ label: "Frazier et al. (2017), Psychological Safety: A Meta-Analytic Review and Extension", url: "https://doi.org/10.1111/peps.12183", doi: "10.1111/peps.12183" }] } },
  { id: "dominate", category: "Samarbete", icon: "🤝", title: "Några få personer dominerar", causes: ["Mötesformatet premierar snabba svar", "Roller eller expertstatus påverkar samtalet", "Faciliteringen saknar struktur för jämlikt deltagande"], questions: ["Vilka perspektiv saknas?", "Hur kan vi skapa mer tänketid?", "Vad behöver vi ändra i mötesformatet?"], experiment: "Använd tyst start och strukturerad runda innan fri diskussion.", watch: "Talutrymmet blir jämnare och beslut innehåller fler perspektiv." },
  { id: "individual", category: "Samarbete", icon: "🤝", title: "Vi jobbar mer som individer än som team", causes: ["Backloggposter fördelas tidigt per person", "Kompetensområden har blivit permanenta silos", "Teamet optimerar upptagenhet snarare än avslutat värde"], questions: ["Vilket arbete kräver att vi samarbetar?", "Var kan vi minska personberoendet?", "Vad är viktigare: upptagenhet eller att viktigt arbete blir klart?"], experiment: "Välj en viktig post och arbeta med pararbete, swarming eller gemensam granskning tills den är klar.", watch: "Färre parallella arbeten, mer kunskapsdelning och kortare tid från start till klart." },
  { id: "wip", category: "Flöde", icon: "🌊", title: "Vi startar mycket men avslutar lite", causes: ["Pågående arbete begränsas inte", "Nya uppgifter upplevs som mer akuta", "Teamet optimerar individers beläggning i stället för flöde"], questions: ["Vad är närmast klart?", "Vad kan vi pausa för att avsluta viktigare arbete?", "Hur mycket pågående arbete klarar vi faktiskt?"], experiment: "Sluta börja, börja avsluta: välj det viktigaste pågående arbetet och låt teamet hjälpa till innan något nytt startas.", watch: "Antalet samtidiga arbeten minskar och fler backloggposter når klart under Sprinten.", research: { summary: "Little's Law beskriver sambandet mellan genomsnittligt pågående arbete, genomströmning och genomloppstid i ett stabilt system. För samma genomströmning hänger mer WIP ihop med längre genomsnittlig genomloppstid.", practice: "Mät antal pågående arbeten, genomloppstid och genomströmning före och efter ett mindre WIP-experiment. Kontrollera samtidigt förändringar i efterfrågan och bemanning.", sources: [{ label: "AWS, Deliver Faster by Limiting Work in Progress", url: "https://aws.amazon.com/blogs/enterprise-strategy/deliver-faster-by-limiting-work-in-progress/", doi: "Praktisk branschkälla, inte peer review" }] } },
  { id: "blockers", category: "Flöde", icon: "🌊", title: "Blockers blir liggande", causes: ["Blockers synliggörs men får ingen ägare", "Teamet väntar på externa svar utan aktiv uppföljning", "Eskalering sker för sent"], questions: ["Vem tar nästa steg?", "När följer vi upp?", "Vilken del kan vi påverka själva?"], experiment: "24-timmarsregeln: varje blocker ska inom ett dygn ha en ägare, ett nästa steg och ett uppföljningstillfälle.", watch: "Blockers får snabbare rörelse och färre hinder återkommer flera dagar utan förändring." },
  { id: "unplanned", category: "Flöde", icon: "🌊", title: "Vi får in mycket oplanerat arbete", causes: ["Inflödet saknar tydlig väg och prioritering", "Avbrott hanteras individuellt", "Sprintens kapacitet och servicebehov balanseras inte öppet"], questions: ["Varifrån kommer arbetet?", "Vem kan prioritera det mot Sprintmålet?", "Vilken kapacitet behöver vi realistiskt reservera?"], experiment: "Logga allt oplanerat arbete under en Sprint med källa, omfattning och effekt på Sprintmålet. Granska mönstret i retron.", watch: "Teamet kan skilja verkligt brådskande arbete från vana och Produktägaren får bättre prioriteringsunderlag." },
  { id: "goal", category: "Fokus & mål", icon: "🎯", title: "Sprintmålet styr inte arbetet", causes: ["Sprintmålet är en omskrivning av backlogglistan", "Målet är inte synligt", "Arbete tas in utan tydlig koppling till målet"], questions: ["Vilket värde försöker Sprinten skapa?", "Vilket arbete stödjer inte målet?", "Hur kan vi använda målet i våra dagliga beslut?"], experiment: "Visa Sprintmålet på tavlan och börja varje Daily med frågan: Hur ligger vi till mot målet?", watch: "Teamet använder Sprintmålet för att prioritera, samarbeta och anpassa planen." },
  { id: "missed", category: "Fokus & mål", icon: "🎯", title: "Vi når sällan Sprintmålet", causes: ["Målet är för omfattande eller otydligt", "För mycket oplanerat arbete kommer in", "Teamet startar för mycket eller upptäcker beroenden för sent"], questions: ["Vad brukar hindra målet?", "Vilket mönster ser vi över flera Sprintar?", "Vad behöver vi göra annorlunda redan i Planning eller Daily?"], experiment: "Välj en orsak att mäta nästa Sprint och testa en riktad förändring.", watch: "Teamet ser tidigare när Sprintmålet är hotat och anpassar arbetet innan slutet av Sprinten." },
  { id: "priority", category: "Fokus & mål", icon: "🎯", title: "Allt känns lika viktigt", causes: ["Prioriteringar uttrycks utan tydliga avvägningar", "Flera intressenter driver egna brådskande behov", "Produktmål och Sprintmål används inte som filter"], questions: ["Vad skapar mest värde nu?", "Vad händer om vi inte gör detta i Sprinten?", "Vilket arbete väljer vi aktivt bort?"], experiment: "Tvinga fram en topp tre och gör även en synlig inte-nu-lista.", watch: "Teamet kan förklara ordningen mellan arbeten och avbrott bedöms mot tydliga prioriteringar." },
  { id: "daily-status", category: "Ceremonier", icon: "📅", title: "Daily är en statusrapport", causes: ["Teamet pratar till TC eller Produktägaren", "Mötet går person för person", "Sprintmålet och dagens plan är inte i centrum"], questions: ["Vad behöver vi planera tillsammans idag?", "Hur ligger vi till mot Sprintmålet?", "Vilka behöver samarbeta efter mötet?"], experiment: "Ställ dig åt sidan och låt teamet gå via tavlan från viktigaste pågående arbete till dagens gemensamma plan.", watch: "Teammedlemmarna pratar mer med varandra och Daily leder till anpassningar i planen." },
  { id: "retro-no-change", category: "Ceremonier", icon: "📅", title: "Retron leder inte till förändring", causes: ["Föregående förbättring följs inte upp", "För många eller för vaga åtgärder väljs", "Ingen äger första steget"], questions: ["Vad testade vi senast?", "Vilken effekt såg vi?", "Vilken enda förändring är mest värdefull nu?"], experiment: "Välj ett litet experiment med ägare, synlig uppföljning och ett tydligt tecken på om det hjälpte.", watch: "Förbättringar följs upp i nästa retro och teamet kan beskriva vad de lärde sig.", research: { summary: "Forskning om teamreflexivitet studerar hur team gemensamt granskar mål, strategier och arbetssätt och anpassar dem utifrån lärande. Meta-analyser pekar på positiva samband och effekter på prestationsrelaterade utfall, men resultaten varierar mellan sammanhang och mätmetoder.", practice: "En retro blir mer verksam när teamet följer upp ett tidigare experiment, väljer en begränsad förändring och bestämmer hur effekten ska observeras. Reflektion utan uppföljning räcker inte.", sources: [{ label: "Lines et al. (2021), The effectiveness of team reflexivity interventions", url: "https://doi.org/10.1037/spy0000251", doi: "10.1037/spy0000251" }] } },
  { id: "passive-refinement", category: "Ceremonier", icon: "📅", title: "Refinement är passivt", causes: ["Produktägaren presenterar färdiga lösningar", "Teamet får frågorna för sent", "Mötet försöker behandla för många poster"], questions: ["Vad är oklart?", "Vilken risk eller vilket antagande ser ni?", "Vad behöver vi veta för att kunna arbeta med posten?"], experiment: "Frågor före lösningar: låt alla skriva en fråga, risk eller oklarhet innan diskussionen börjar.", watch: "Fler bidrar och osäkerheter blir synliga tidigare." },
  { id: "review-demo", category: "Ceremonier", icon: "📅", title: "Review blir bara en demo", causes: ["Intressenter bjuds in som publik", "Feedbackfrågorna är för allmänna", "Samtalet kopplas inte till Produktmålet eller förändrade behov"], questions: ["Vad lär vi oss av resultatet?", "Vad har förändrats sedan Sprinten började?", "Vad betyder detta för kommande prioriteringar?"], experiment: "Stanna efter varje relevant resultat och ställ en konkret feedbackfråga till intressenterna.", watch: "Review skapar dialog och leder till nya insikter eller möjliga anpassningar av Product Backlog." },
];

const compassSections = [
  { id: "team", icon: "👥", title: "Scrumteamet", summary: "Produktägare, Scrum Master och Utvecklare med gemensamt ansvar för att skapa värde.", intro: "Scrumteamet är litet, tvärfunktionellt och självledande. Det finns inga underteam eller hierarkier inom Scrumteamet.", blocks: [
    { title: "Produktägaren", items: ["Ansvarar för att maximera produktens värde", "Ansvarar för effektiv hantering av Product Backlog", "Kommunicerar Produktmålet och ordnar backloggposter", "Kan delegera arbete men behåller ansvaret"] },
    { title: "Scrum Master / Team Coach", items: ["Hjälper teamet förstå och använda Scrum", "Coachar mot självledarskap och tvärfunktionalitet", "Hjälper Produktägaren med mål, backlogg och empirisk produktplanering", "Arbetar med organisationen för att undanröja hinder"] },
    { title: "Utvecklarna", items: ["Skapar ett användbart Inkrement varje Sprint", "Skapar och anpassar Sprintbackloggen", "Följer Definition of Done", "Håller varandra ansvariga som professionella"] },
  ], misconception: "Team Coachen är inte teamets arbetsledare och ska inte fördela uppgifter eller fatta teamets beslut." },
  { id: "events", icon: "📅", title: "Eventen", summary: "Sprinten skapar rytm för planering, daglig anpassning, granskning och förbättring.", intro: "Alla Scrums event sker inom Sprinten. Eventen skapar regelbundna tillfällen för transparens, granskning och anpassning.", blocks: [
    { title: "Sprint Planning", items: ["Varför är Sprinten värdefull?", "Vad kan bli klart?", "Hur ska arbetet genomföras?"] },
    { title: "Daily Scrum", items: ["15 minuter varje arbetsdag", "Granska framsteg mot Sprintmålet", "Anpassa planen för nästa arbetsdag"] },
    { title: "Sprint Review", items: ["Granska Sprintens resultat med intressenter", "Diskutera förändrade förutsättningar", "Anpassa Product Backlog vid behov"] },
    { title: "Sprint Retrospective", items: ["Granska arbetssätt och kvalitet", "Välj hjälpsamma förbättringar", "Öka kvalitet och effektivitet"] },
  ], misconception: "Backlog Refinement är en löpande aktivitet, inte ett formellt Scrum-event." },
  { id: "artifacts", icon: "📦", title: "Artefakter & commitments", summary: "Tre artefakter skapar transparens och kopplas till varsitt åtagande.", intro: "Scrums artefakter representerar arbete eller värde. Varje artefakt har ett commitment som stärker fokus och gör framsteg möjliga att granska.", blocks: [
    { title: "📋 Product Backlog → 🎯 Produktmål", items: ["Product Backlog är den framväxande ordnade listan över vad som behövs", "Produktmålet beskriver ett framtida tillstånd som Scrumteamet planerar mot"] },
    { title: "📋 Sprint Backlog → 🎯 Sprintmål", items: ["Sprintbackloggen innehåller Sprintmålet, valda poster och planen", "Sprintmålet ger ett gemensamt syfte men lämnar flexibilitet kring exakt arbete"] },
    { title: "📦 Inkrement → ✅ Definition of Done", items: ["Ett Inkrement är ett konkret steg mot Produktmålet", "Definition of Done beskriver det kvalitetsläge som krävs för att arbete ska räknas som färdigt"] },
  ], misconception: "En backloggpost som inte uppfyller Definition of Done är inte en del av Inkrementet." },
  { id: "empiricism", icon: "🧭", title: "Empirism & värderingar", summary: "Scrum bygger på transparens, granskning och anpassning samt fem värderingar.", intro: "Empirism innebär att kunskap skapas genom erfarenhet och att beslut fattas utifrån det som observeras.", blocks: [
    { title: "Transparens", items: ["Arbete och processer måste vara synliga", "Låg transparens leder till sämre beslut och högre risk"] },
    { title: "Granskning", items: ["Artefakter och framsteg mot mål granskas ofta", "Granskning ska möjliggöra lärande, inte kontroll för kontrollens skull"] },
    { title: "Anpassning", items: ["När resultat eller arbetssätt avviker behöver de justeras", "Anpassning ska ske så snart som möjligt"] },
    { title: "Scrums värderingar", items: ["Engagemang", "Fokus", "Öppenhet", "Respekt", "Mod"] },
  ], misconception: "Scrum är inte en detaljerad metod som berättar exakt hur arbetet ska utföras. Ramverket är avsiktligt ofullständigt." },
];

const myths = [
  { claim: "Daily är ett statusmöte för Scrum Master eller Team Coach", answer: "Falskt. Daily Scrum är Utvecklarnas event för att granska framsteg mot Sprintmålet och anpassa planen." },
  { claim: "Produktägaren bestämmer hur mycket teamet ska ta in", answer: "Falskt. Utvecklarna väljer tillsammans med Produktägaren vad som realistiskt kan bli klart under Sprinten." },
  { claim: "Refinement är ett obligatoriskt Scrum-event", answer: "Falskt. Refinement är en löpande aktivitet som kan organiseras på olika sätt." },
  { claim: "Sprint Review är samma sak som en demo", answer: "Falskt. Review är ett arbetsmöte där Scrumteamet och intressenter granskar resultat och möjliga anpassningar." },
  { claim: "Scrum Master leder och fördelar teamets arbete", answer: "Falskt. Scrumteamet är självledande. Scrum Master hjälper teamet förstå Scrum och förbättra sin effektivitet." },
  { claim: "Teamet kan ändra planen under Sprinten", answer: "Sant. Sprintbackloggen anpassas under Sprinten när teamet lär sig mer, så länge Sprintmålet inte äventyras." },
];

export default function App() {
  return <HashRouter><RoutedApp /></HashRouter>;
}

function RoutedApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const parts = location.pathname.split("/").filter(Boolean);
  const view = ["new", "ceremonies", "problems", "compass"].includes(parts[0]) ? parts[0] : "home";
  const selectedId = parts[1] || null;
  const [favoriteVersion, setFavoriteVersion] = useState(0);
  const favorites = loadFavorites();
  const refreshFavorites = () => setFavoriteVersion((value) => value + 1);
  const page = pages.find((p) => p.id === view);
  const goHome = () => navigate("/");
  const goTo = (nextView) => navigate(nextView === "home" ? "/" : nextView.startsWith("/") ? nextView : "/" + nextView);
  return <div className="min-h-screen bg-slate-50 text-slate-900">
    <Header onHome={goHome} onNavigate={goTo} activeView={view} />
    <main className="mx-auto max-w-6xl px-5 py-9">
      {view !== "home" && (
  <Breadcrumbs
    view={view}
    selectedId={selectedId}
    onNavigate={goTo}
  />
)}
      {view === "home" ? <Home onOpen={goTo} favorites={favorites} /> : <div className="space-y-8">
<Hero title={page.icon + " " + page.title} text={page.text} />
        {view === "new" && <NewCoach />}
        {view === "ceremonies" && <CeremonyGuide selectedId={selectedId} onSelect={(id) => navigate(id ? "/ceremonies/" + id : "/ceremonies")} onFavoritesChange={refreshFavorites} />}
        {view === "problems" && <ProblemContent selectedId={selectedId} onSelect={(id) => navigate(id ? "/problems/" + id : "/problems")} onFavoritesChange={refreshFavorites} />}
        {view === "compass" && <Compass selectedId={selectedId} onSelect={(id) => navigate(id ? "/compass/" + id : "/compass")} onFavoritesChange={refreshFavorites} />}
      </div>}
    </main>
  </div>;
}

function Breadcrumbs({ view, selectedId, onNavigate }) {
  const page = pages.find((item) => item.id === view);

  const collections = {
    ceremonies,
    problems,
    compass: compassSections
  };

  const selected = collections[view]?.find(
    (item) => item.id === selectedId
  );

  if (!page) return null;

  return (
    <nav
      aria-label="Brödsmulenavigation"
      className="mb-7 flex flex-wrap items-center gap-2 text-sm"
    >
      <button
        type="button"
        onClick={() => onNavigate("home")}
        className="text-slate-500 hover:text-indigo-700"
      >
        Start
      </button>

      <span className="text-slate-300">/</span>

      {selected ? (
        <>
          <button
            type="button"
            onClick={() => onNavigate(view)}
            className="text-slate-500 hover:text-indigo-700"
          >
            {page.title}
          </button>

          <span className="text-slate-300">/</span>

          <span
            aria-current="page"
            className="font-medium text-slate-900"
          >
            {selected.title}
          </span>
        </>
      ) : (
        <span
          aria-current="page"
          className="font-medium text-slate-900"
        >
          {page.title}
        </span>
      )}
    </nav>
  );
}
function Header({ onHome, onNavigate, activeView }) {
  const navigation = [
    { id: "home", title: "Start" },
    ...pages
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-8 px-5 py-4">
        <button
          type="button"
          onClick={onHome}
          className="shrink-0 text-lg font-semibold tracking-tight text-slate-900"
        >
          TC-guiden
        </button>

        <nav aria-label="Huvudnavigation" className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={activeView === item.id ? "page" : undefined}
              className={`shrink-0 border-b-2 px-3 py-2 text-sm font-medium transition ${
                activeView === item.id
                  ? "border-indigo-600 text-indigo-700"
                  : "border-transparent text-slate-600 hover:text-indigo-700"
              }`}
            >
              {item.title}
            </button>
          ))}
        </nav>

        <span className="hidden shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-indigo-700 xl:inline">
          MVP 1.0
        </span>
      </div>
    </header>
  );
}

function Home({ onOpen, favorites }) {
  const favoriteItems = favorites.map(resolveFavorite).filter(Boolean);
  const [showAllFavorites, setShowAllFavorites] = useState(false);
  const visibleFavorites = showAllFavorites
    ? favoriteItems
    : favoriteItems.slice(0, 4);
  return <div className="flex flex-col gap-8">
    <section className="rounded-3xl bg-gradient-to-br from-[#EDE9FE] via-[#DBEAFE] to-[#ECFEFF] px-8 py-9 ring-1 ring-indigo-100">
  <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
    Vad behöver du hjälp med idag?
  </h1>
  <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
    Praktiskt stöd för att facilitera, coacha och hjälpa teamet bli mer självledande.
  </p>
</section>
    {favoriteItems.length > 0 && (
      <section className="order-2 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            Mina favoriter
          </h2>

          {favoriteItems.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAllFavorites((value) => !value)}
              aria-expanded={showAllFavorites}
              className="rounded-lg px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              {showAllFavorites
                ? "Visa färre"
                : `Visa fler (${favoriteItems.length - 4})`}
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-x-6 md:grid-cols-2">
          {visibleFavorites.map((item) => (
            <button
              key={item.favoriteId}
              type="button"
              onClick={() => onOpen(item.route)}
              className="flex min-w-0 items-center justify-between gap-3 border-t border-slate-100 py-3 text-left text-sm font-medium text-slate-700 transition hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span className="min-w-0">{item.title}</span>
              <span aria-hidden="true" className="text-slate-400">
                →
              </span>
            </button>
          ))}
        </div>
      </section>
    )}
    <section className="order-1 grid gap-4 md:grid-cols-2">
  {[
    { id: "ceremonies", action: "Förbereda eller hålla ett möte", Icon: CalendarDays, color: "bg-violet-50 text-violet-700" },
    { id: "problems", action: "Hantera en utmaning i teamet", Icon: LifeBuoy, color: "bg-orange-50 text-orange-700" },
    { id: "compass", action: "Förstå något inom Scrum", Icon: CompassIcon, color: "bg-blue-50 text-blue-700" },
    { id: "new", action: "Komma igång som Team Coach", Icon: Sprout, color: "bg-emerald-50 text-emerald-700" }
  ].map(({ id, action, Icon, color }) => {
    const page = pages.find((p) => p.id === id);

    return (
      <button
        key={id}
        type="button"
        onClick={() => onOpen(id)}
        className="group flex min-h-32 items-center gap-5 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${color}`}>
          <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold tracking-tight text-slate-900">
            {action}
          </span>
          <span className="mt-1 block text-sm text-slate-500">
            {page.title}
          </span>
        </span>

        <ArrowRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-indigo-700" aria-hidden="true" />
      </button>
    );
  })}
</section>
  </div>;
}

const USER_STATE_STORAGE_KEY = "tc-guide-user-state-v1";

function loadOnboardingProgress() {
  if (typeof window === "undefined") return {};

  try {
    const saved = window.localStorage.getItem(USER_STATE_STORAGE_KEY);
    if (!saved) return {};

    const parsed = JSON.parse(saved);
    return parsed?.onboardingProgress && typeof parsed.onboardingProgress === "object"
      ? parsed.onboardingProgress
      : {};
  } catch {
    return {};
  }
}

function NewCoach() {
  const [phase, setPhase] = useState(0);
  const [selectedRoleArea, setSelectedRoleArea] = useState(null);
  const [progress, setProgress] = useState(loadOnboardingProgress);
  const selected = newCoachPhases[phase];

  const selectedPhaseItems = selected.groups.flatMap((group) => group.items);
  const selectedCompleted = selectedPhaseItems.filter((item) => progress[item.id]).length;
  const selectedTotal = selectedPhaseItems.length;
  const selectedPercent = selectedTotal === 0 ? 0 : Math.round((selectedCompleted / selectedTotal) * 100);

  const toggleProgress = (itemId) => {
    setProgress((current) => ({
      ...current,
      [itemId]: !current[itemId],
    }));
  };

  const resetProgress = () => {
    const confirmed = window.confirm("Vill du återställa din lokalt sparade progress?");
    if (!confirmed) return;
    setProgress({});
  };

  useEffect(() => {
    if (!selectedRoleArea) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedRoleArea(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedRoleArea]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const saved = window.localStorage.getItem(USER_STATE_STORAGE_KEY);
      let currentState = {};

      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") currentState = parsed;
      }

      const nextState = {
        version: 1,
        favorites: [],
        activeExperiment: null,
        ...currentState,
        onboardingProgress: progress,
      };

      window.localStorage.setItem(USER_STATE_STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Checklistan ska fortsätta fungera även om webbläsaren blockerar lokal lagring.
    }
  }, [progress]);

  return <div className="space-y-8">
    <section className="rounded-3xl bg-violet-50 p-7 ring-1 ring-violet-100">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-700">Kom igång</p>
      <h2 className="mt-2 text-2xl font-black">Välkommen till rollen</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">Som Team Coach hjälper du teamet att lyckas genom facilitering, coachning och kontinuerlig förbättring. Rollen handlar mindre om att ge svar och mer om att skapa förutsättningar för att teamet själva ska hitta lösningar, utvecklas och nå sina mål.</p>
    </section>

    <section>
      <SectionTitle label="Ditt uppdrag" title="Rollen i praktiken" />
      <p className="mt-2 text-sm text-slate-500">Klicka på ett område för en praktisk fördjupning.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {roleAreas.map((area, i) => <button
          type="button"
          key={area.title}
          onClick={() => setSelectedRoleArea({ ...area, index: i })}
          className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-50/40 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          <div className="flex gap-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-100 font-black text-violet-700">{i + 1}</span>
            <div><h3 className="font-black">{area.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{area.summary}</p></div>
          </div>
        </button>)}
      </div>
    </section>

    <section className="rounded-3xl bg-slate-900 p-7 text-white">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-300">Bra gränsdragning</p>
      <h2 className="mt-2 text-2xl font-black">Vad rollen inte är</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-white/10 p-5"><h3 className="font-black">👔 Du är inte teamets chef</h3><p className="mt-2 text-sm leading-6 text-slate-300">Personalärenden, lön och prestation, rehabilitering, formella arbetsmiljöfrågor, allvarliga individkonflikter och beslut om bemanning hör inte hemma hos Team Coachen.</p></div>
        <div className="rounded-2xl bg-white/10 p-5"><h3 className="font-black">📝 Du är inte teamets sekreterare</h3><p className="mt-2 text-sm leading-6 text-slate-300">Du ska inte permanent skriva alla anteckningar, uppdatera tavlan, skapa alla möten eller påminna alla om vad de lovat.</p></div>
      </div>
    </section>

    <section>
      <SectionTitle label="Din utveckling" title="Din första tid i rollen" />
      <p className="mt-2 text-sm text-slate-500">Välj en fas för att se vad som är relevant att fokusera på just då.</p>
      <div className="mt-5 grid grid-cols-4 gap-3">{newCoachPhases.map((item, i) => <button key={item.title} onClick={() => setPhase(i)} className={`rounded-2xl border p-4 text-left transition ${phase === i ? "border-violet-500 bg-violet-600 text-white shadow-md" : "border-slate-200 bg-white hover:border-violet-300"}`}><span className="text-2xl">{item.icon}</span><b className="mt-2 block">{item.title}</b><span className={`text-xs ${phase === i ? "text-white/75" : "text-slate-500"}`}>{item.subtitle}</span></button>)}</div>
      <div className="mt-6 rounded-3xl bg-white p-6 ring-1 ring-slate-200">
        <div className="flex items-center gap-3"><span className="text-3xl">{selected.icon}</span><div><p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">Aktiv fas</p><h3 className="text-xl font-black">{selected.title} · {selected.subtitle}</h3></div></div>
        <div className="mt-5 rounded-2xl bg-violet-50 p-4 ring-1 ring-violet-100">
          <div className="flex items-center justify-between gap-4">
            <span className="font-bold">{selectedCompleted} av {selectedTotal} utforskade</span>
            <span className="text-sm font-black text-violet-700">{selectedPercent} %</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-violet-100">
            <div className="h-full rounded-full bg-violet-600 transition-all duration-300" style={{ width: `${selectedPercent}%` }} />
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">{selected.groups.map((group) => <div key={group.title}><h4 className="font-black">{group.title}</h4><div className="mt-3 space-y-1">{group.items.map((item) => <label key={item.id} className="flex cursor-pointer items-start gap-3 rounded-xl p-2 transition hover:bg-violet-50"><input type="checkbox" checked={Boolean(progress[item.id])} onChange={() => toggleProgress(item.id)} className="mt-1 h-5 w-5 shrink-0 accent-violet-600" /><span className={`text-sm leading-6 ${progress[item.id] ? "text-slate-400" : "text-slate-700"}`}>{item.text}</span></label>)}</div></div>)}</div>
      </div>
      <div className="mt-5 text-right">
        <button
          type="button"
          onClick={resetProgress}
          className="text-sm font-bold text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-red-600"
        >
          Återställ min progress
        </button>
      </div>
    </section>

    {selectedRoleArea ? <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[2px]"
      onMouseDown={() => setSelectedRoleArea(null)}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="role-area-modal-title"
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-violet-100 font-black text-violet-700">{selectedRoleArea.index + 1}</span>
            <div><p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">Rollen i praktiken</p><h2 id="role-area-modal-title" className="mt-1 text-2xl font-black">{selectedRoleArea.title}</h2></div>
          </div>
          <button type="button" onClick={() => setSelectedRoleArea(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900" aria-label="Stäng fördjupning"><X className="h-5 w-5" /></button>
        </div>
        <div className="mt-7 space-y-6">
          <section><h3 className="font-black">Vad innebär det?</h3><p className="mt-2 text-sm leading-7 text-slate-700">{selectedRoleArea.description}</p></section>
          <section className="rounded-2xl bg-violet-50 p-5 ring-1 ring-violet-100"><h3 className="font-black">I praktiken kan du</h3><ul className="mt-3 space-y-2">{selectedRoleArea.actions.map((action) => <li key={action} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="font-black text-violet-600">✓</span>{action}</li>)}</ul></section>
          <section className="rounded-2xl bg-teal-50 p-5 ring-1 ring-teal-100"><h3 className="font-black">💬 Bra frågor att ställa</h3><ul className="mt-3 space-y-2">{selectedRoleArea.questions.map((question) => <li key={question} className="text-sm font-medium leading-6 text-slate-700">“{question}”</li>)}</ul></section>
          <section className="rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200"><h3 className="font-black">⚠️ Se upp för</h3><p className="mt-2 text-sm leading-7 text-slate-700">{selectedRoleArea.watchOut}</p></section>
        </div>
      </section>
    </div> : null}
  </div>;
}

function CeremonyGuide({ selectedId, onSelect, onFavoritesChange }) {
  const selected = ceremonies.find((item) => item.id === selectedId) || null;
  const [tab, setTab] = useState("guide");
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState(false);
  const open = (item) => { onSelect(item.id); setTab("guide"); setStep(0); setChecked(false); };
  if (!selected) return (
    <section>
      <SectionTitle label="Ceremoniguiden" title="Välj ceremoni" />

      <p className="mt-2 text-sm text-slate-500">
        Öppna en ceremoni för Scrumguide, praktiskt upplägg, TC-stöd och körschema.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {ceremonies.map((c) => {
          const icons = {
            daily: CalendarDays,
            planning: CalendarDays,
            refinement: CompassIcon,
            review: MonitorPlay,
            retro: CheckCircle2
          };

          const Icon = icons[c.id] || CalendarDays;

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => open(c)}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
                <Icon
                  className="h-6 w-6"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold tracking-tight text-slate-900">
                  {c.title}
                </span>

                <span className="mt-1 block text-xs font-medium text-slate-500">
                  {c.time}
                </span>

                <span className="mt-3 block text-sm leading-6 text-slate-600">
                  {c.purpose}
                </span>
              </span>

              <ArrowRight
                className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-700"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
  const current = selected.runbook[step];
  return <section className="space-y-6">
    <BackButton onClick={() => onSelect(null)} label="Till Ceremoniguiden" />
    <div className="bg-white px-2 py-6 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-teal-700">{selected.time}</p><h2 className="mt-2 text-3xl font-semibold tracking-tight">{selected.icon} {selected.title}</h2></div><div className="flex flex-wrap gap-2"><CopyPageLink compact /><FavoriteButton compact id={`ceremony:${selected.id}`} onChange={onFavoritesChange} /></div></div><p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">{selected.purpose}</p>
      <div className="mt-7 flex gap-2 border-b border-slate-200"><button onClick={() => setTab("guide")} className={`border-b-2 px-4 py-3 text-sm font-black ${tab === "guide" ? "border-teal-600 text-teal-700" : "border-transparent text-slate-500"}`}>Om ceremonin</button><button onClick={() => setTab("runbook")} className={`border-b-2 px-4 py-3 text-sm font-black ${tab === "runbook" ? "border-teal-600 text-teal-700" : "border-transparent text-slate-500"}`}>Körschema</button></div>
      {tab === "guide" ? <div className="mt-7 space-y-5">
        <section className="rounded-2xl bg-violet-50/60 p-6"><p className="text-xs font-black uppercase tracking-[0.2em] text-violet-700">Scrumguiden</p><h3 className="mt-2 text-xl font-semibold">Vad är {selected.title} till för?</h3><p className="mt-3 text-sm leading-7 text-slate-700">{selected.guide}</p><ul className="mt-5 grid gap-3 md:grid-cols-2">{selected.scrumGuide.map((text) => <li key={text} className="flex gap-3 py-2 text-sm leading-6 text-slate-700"><span className="font-black text-violet-600">✓</span>{text}</li>)}</ul></section>
        <CeremonyList title="Inför mötet" items={selected.before} />
        <CeremonyList title="Enkelt upplägg" items={selected.steps} />
        <CeremonyList title="Din roll som TC" items={selected.coach} />
        {selected.id === "review" && <DemoTips />}
        <section className="rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-200"><h3 className="font-black">🚑 När det kör fast</h3><p className="mt-3 text-sm leading-7 text-slate-700">{selected.rescue}</p></section>
        {selected.id === "retro" && <RetroGenerator />}
      </div> : <div className="mt-7">
        {step >= selected.runbook.length ? <section className="rounded-2xl bg-teal-50 p-6 ring-1 ring-teal-200"><h3 className="text-xl font-black">✅ Körschemat är klart</h3><p className="mt-2 text-sm leading-6 text-slate-600">Sammanfatta beslut, förbättring, ägarskap och uppföljning innan mötet avslutas.</p><button onClick={() => { setStep(0); setChecked(false); }} className="mt-4 rounded-xl bg-teal-700 px-4 py-2 font-bold text-white">Börja om</button></section> : <section className="rounded-2xl bg-teal-50 p-6 ring-1 ring-teal-200"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-black uppercase tracking-[0.2em] text-teal-700">Steg {step + 1} av {selected.runbook.length}</p><span className="rounded-full bg-white px-3 py-1 text-xs font-black text-teal-700 ring-1 ring-teal-200">{selected.title}</span></div><h3 className="mt-3 text-2xl font-black">{current.title}</h3><RunbookBlock label="Gör" text={current.do} tone="teal" /><RunbookBlock label="Säg eller fråga" text={`“${current.say}”`} tone="violet" /><RunbookBlock label="Kontrollera innan du går vidare" text={current.check} tone="amber" /><label className="mt-6 flex cursor-pointer items-center gap-3"><input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="h-5 w-5 accent-teal-700" /><span className="font-bold">Steget är klart</span></label><button disabled={!checked} onClick={() => { setStep(step + 1); setChecked(false); }} className="mt-5 rounded-xl bg-teal-700 px-5 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{step === selected.runbook.length - 1 ? "Avsluta körschemat →" : "Nästa steg →"}</button></section>}
      </div>}
    </div>
  </section>;
}

const demoTipsSections = [
  { icon: MonitorPlay, title: "Innan demon", items: ["Bestäm vad deltagarna ska förstå eller kunna reagera på efter demon.", "Välj hellre 1–3 relevanta saker än att försöka visa allt som gjorts.", "Använd den faktiska produkten så långt det går, inte en presentation av produkten.", "Förbered realistisk testdata och kontrollera miljö, behörigheter och skärmdelning.", "Ha rätt flikar öppna och stäng sådant som kan störa eller visa olämplig information.", "Bestäm vem som visar vad.", "Förbered 1–2 konkreta feedbackfrågor."] },
  { icon: Wrench, title: "Under demon", items: ["Börja med behovet, inte implementationen.", "Sätt sammanhanget kort: Problem → förändring → förväntat värde.", "Visa ett sammanhängande användarflöde i stället för en lista med utvecklade funktioner.", "Undvik att hoppa mellan kod, backlogg och produkt om det inte behövs för dialogen.", "Låt gärna utvecklarna själva visa det de byggt.", "Stanna vid naturliga punkter och bjud in till riktad feedback.", "Om tekniken strular: fortsätt samtalet och felsök efteråt."] },
  { icon: MessageCircle, title: "Från demo till dialog", questions: ["Vad i det här skapar mest värde för användaren?", "Var skulle en användare kunna fastna?", "Löser det här problemet vi försökte lösa?", "Vad skulle hindra er från att använda detta?", "Vad har förändrats sedan vi började arbeta med behovet?", "Påverkar det vi sett vad vi borde prioritera härnäst?"] }
];

const demoTipsCheck = {
  Före: ["Jag vet vad vi vill få feedback på", "Testdata är redo", "Rätt miljö och behörigheter fungerar", "Onödiga flikar och notifikationer är stängda", "Vi vet vem som visar vad"],
  Under: ["Börja med behovet", "Visa användarflödet", "Förklara värdet, inte varje teknisk detalj", "Stanna för riktad feedback"],
  Efter: ["Sammanfatta vad vi lärde oss", "Fånga ny information och ändrade förutsättningar", "Avgör om Product Backlog behöver anpassas"]
};

function DemoTips() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState({});
  const toggle = (item) => setChecked((current) => ({ ...current, [item]: !current[item] }));

  return <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-indigo-200 shadow-sm">
    <button type="button" onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between gap-4 p-6 text-left transition hover:bg-indigo-50/50">
      <div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-100 text-2xl">🎬</span><div><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Praktiskt stöd</p><h3 className="mt-1 text-xl font-black">En bra demo</h3><p className="mt-1 text-sm text-slate-500">Tips före, under och efter demon – plus feedbackfrågor och Demoakuten.</p></div></div>
      <ChevronDown className={"h-5 w-5 shrink-0 text-indigo-700 transition-transform " + (open ? "rotate-180" : "")} />
    </button>
    {open && <div className="space-y-5 border-t border-indigo-100 px-6 pb-6 pt-5">
      <div className="rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200"><div className="flex gap-3"><ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><div><h4 className="font-black">Demo ≠ Sprint Review</h4><p className="mt-2 text-sm leading-6 text-slate-700">En demo kan göra Sprintens resultat konkret och ge deltagarna något att reagera på, men är inte hela Sprint Review. Review handlar också om dialog, lärande, förändrade förutsättningar och vad som är mest värdefullt framåt. Tipsen går även att använda när ni demar utanför Sprint Review.</p></div></div></div>
      <div className="grid gap-4 lg:grid-cols-3">{demoTipsSections.map((section) => { const Icon = section.icon; return <section key={section.title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-indigo-700"><Icon className="h-5 w-5" /></span><h4 className="font-black">{section.title}</h4></div>{section.items && <ul className="mt-4 space-y-3">{section.items.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-500" />{item}</li>)}</ul>}{section.questions && <ul className="mt-4 space-y-3">{section.questions.map((item) => <li key={item} className="rounded-xl bg-sky-50 p-3 text-sm font-medium leading-6 text-slate-700">“{item}”</li>)}</ul>}</section>; })}</div>
      <section className="rounded-2xl bg-indigo-950 p-5 text-white"><p className="text-xs font-black uppercase tracking-[0.2em] text-violet-300">30 sekunder räcker</p><h4 className="mt-2 text-xl font-black">Problem → förändring → förväntat värde</h4><p className="mt-4 rounded-xl bg-white/10 p-4 text-sm leading-7 text-indigo-50">“Tidigare behövde användaren gå via tre olika vyer för att göra X. Under Sprinten har vi samlat det till ett flöde. Vi vill framför allt få er feedback på om det nya flödet känns begripligt.”</p></section>
      <section className="rounded-2xl bg-white p-5 ring-1 ring-slate-200"><div className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-teal-600" /><div><p className="text-xs font-black uppercase tracking-[0.2em] text-teal-700">Fusklapp</p><h4 className="font-black">Demo-check</h4></div></div><p className="mt-2 text-sm text-slate-500">Tillfällig checklista inför demon. Den sparas inte som personlig progress.</p><div className="mt-5 grid gap-5 md:grid-cols-3">{Object.entries(demoTipsCheck).map(([title, items]) => <div key={title}><h5 className="font-black">{title}</h5><div className="mt-2 space-y-1">{items.map((item) => <label key={item} className="flex cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-slate-50"><input type="checkbox" checked={Boolean(checked[item])} onChange={() => toggle(item)} className="mt-1 h-5 w-5 accent-teal-600" /><span className={"text-sm leading-6 " + (checked[item] ? "text-slate-400 line-through" : "text-slate-700")}>{item}</span></label>)}</div></div>)}</div></section>
      <section className="rounded-2xl bg-orange-50 p-5 ring-1 ring-orange-100"><p className="text-xs font-black uppercase tracking-[0.2em] text-orange-700">När det skaver</p><h4 className="mt-2 text-xl font-black">🚑 Demoakuten</h4><div className="mt-4 grid gap-3 md:grid-cols-2">{[["Tekniken fungerar inte", "Beskriv användarflödet och vilket resultat ni ville granska. Fortsätt dialogen och felsök efteråt."], ["Ingen säger något", "Sluta fråga ”någon feedback?”. Ställ en specifik fråga och ge deltagarna kort egen tänketid."], ["Det blir för tekniskt", "Gå tillbaka till: Vilket användarbehov försöker vi lösa och vilket värde förväntar vi oss?"], ["Demon tar över hela Review", "Timeboxa visningen och lämna utrymme för dialog om resultat, förändrade förutsättningar och nästa steg."]].map(([title, text]) => <div key={title} className="rounded-xl bg-white p-4 ring-1 ring-orange-100"><h5 className="font-black">{title}</h5><p className="mt-2 text-sm leading-6 text-slate-700">{text}</p></div>)}</div></section>
    </div>}
  </section>;
}

function RetroGenerator() {
  const formats = [
    { name: "Start / Stop / Continue", time: "30–45 min", fit: "När teamet behöver ett enkelt och handlingsorienterat format.", questions: ["Vad ska vi börja göra?", "Vad ska vi sluta göra?", "Vad fungerar bra och ska fortsätta?", "Vilken förändring testar vi nästa Sprint?"] },
    { name: "4L", time: "45–60 min", fit: "När ni vill fånga både lärande och upplevelser från Sprinten.", questions: ["Loved: Vad uppskattade vi?", "Learned: Vad lärde vi oss?", "Lacked: Vad saknade vi?", "Longed for: Vad önskar vi mer av?", "Vad testar vi nästa Sprint?"] },
    { name: "Segelbåten", time: "45–60 min", fit: "När teamet behöver se drivkrafter, hinder och risker tillsammans.", questions: ["Ön: Vad försöker vi uppnå?", "Vinden: Vad driver oss framåt?", "Ankaren: Vad bromsar oss?", "Klipporna: Vilka risker ser vi?", "Vilket område arbetar vi med nästa Sprint?"] },
    { name: "Snabbpulsen", time: "20–30 min", fit: "När tiden är knapp men ni fortfarande behöver avsluta med en konkret förbättring.", questions: ["Vad fungerade bra?", "Vad skavde?", "Vad är viktigast att förändra?", "Vad testar vi nästa Sprint?"] },
    { name: "Tyst retro", time: "30–45 min", fit: "När få personer brukar dominera samtalet eller teamet behöver mer reflektionstid.", questions: ["Skriv individuellt: Vad fungerade?", "Skriv individuellt: Vad bromsade oss?", "Gruppera observationer", "Rösta på viktigaste området", "Vad testar vi nästa Sprint?"] },
    { name: "Mad / Sad / Glad", time: "30–45 min", fit: "När ni behöver fånga reaktioner på konkreta händelser och sedan gå vidare till förbättring.", questions: ["Mad: Vad frustrerade eller hindrade arbetet?", "Sad: Vad blev inte som vi hoppades?", "Glad: Vad fungerade och gav energi?", "Vilket mönster är viktigast?", "Vad testar vi nästa Sprint?"] },
    { name: "Data först", time: "45–60 min", fit: "När samma problem återkommer och ni vill titta på faktiska mönster.", questions: ["Vilka fakta ser vi från Sprinten?", "Vad sticker ut i blockers, flöde, kvalitet eller oplanerat arbete?", "Vilka möjliga orsaker ser vi?", "Vad vill vi testa?", "Hur ser vi nästa Sprint om experimentet hjälpte?"] },
  ];
  const [format, setFormat] = useState(null);
  const generate = () => setFormat(formats[Math.floor(Math.random() * formats.length)]);
  return <section className="rounded-2xl bg-violet-50 p-6 ring-1 ring-violet-100"><p className="text-xs font-black uppercase tracking-[0.2em] text-violet-700">Variation</p><h3 className="mt-2 text-xl font-black">🎲 Retrogeneratorn</h3><p className="mt-2 text-sm leading-6 text-slate-600">Slumpa fram ett komplett upplägg och anpassa frågorna efter teamets situation.</p><button onClick={generate} className="mt-4 rounded-xl bg-violet-700 px-5 py-3 font-bold text-white">Generera retro</button>{format && <div className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-violet-100"><div className="flex flex-wrap items-start justify-between gap-3"><div><h4 className="text-lg font-black">{format.name}</h4><p className="mt-1 text-sm text-slate-600">{format.fit}</p></div><span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-black text-violet-700">{format.time}</span></div><ol className="mt-5 space-y-3">{format.questions.map((q, i) => <li key={q} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet-100 text-xs font-black text-violet-700">{i + 1}</span>{q}</li>)}</ol><div className="mt-5 rounded-xl bg-teal-50 p-4 text-sm text-slate-700 ring-1 ring-teal-100"><b>Avsluta med:</b> Vad testar vi nästa Sprint, vem tar första steget och när följer vi upp?</div></div>}</section>;
}

function ProblemContent({ selectedId, onSelect, onFavoritesChange }) {
  const selected = problems.find((item) => item.id === selectedId) || null;
  const [filter, setFilter] = useState("Alla");
  const [researchOpen, setResearchOpen] = useState(false);
  const categories = useMemo(() => [...new Set(problems.map((p) => p.category))], []);
  const visible = filter === "Alla" ? problems : problems.filter((p) => p.category === filter);
  if (selected) return <section><BackButton onClick={() => { onSelect(null); setResearchOpen(false); }} label="Till TC-akuten" /><div className="bg-white px-2 py-6 sm:px-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-black text-orange-700">{selected.icon} {selected.category}</span><h2 className="mt-4 text-3xl font-semibold tracking-tight">{selected.title}</h2></div><div className="flex flex-wrap gap-2"><CopyPageLink /><FavoriteButton id={`problem:${selected.id}`} onChange={onFavoritesChange} /></div></div><ProblemList title="🔎 Det här kan ligga bakom" items={selected.causes} /><ProblemList title="💬 Frågor att ställa" items={selected.questions} /><section className="mt-5 rounded-2xl bg-violet-50/70 p-6"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">Experiment</p><h3 className="mt-2 text-xl font-semibold text-slate-900">🧪 Testa detta</h3><p className="mt-3 text-sm leading-7 text-slate-700">{selected.experiment}</p></section><section className="mt-5 border-b border-slate-200 px-2 py-6"><h3 className="font-semibold text-slate-900">👀 Håll utkik efter</h3><p className="mt-3 text-sm leading-7 text-slate-700">{selected.watch}</p></section>{selected.research && <section className="mt-5 overflow-hidden rounded-2xl border border-sky-200 bg-sky-50"><button onClick={() => setResearchOpen((v) => !v)} className="flex w-full items-center justify-between gap-4 p-6 text-left"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-sky-700">Evidens & fördjupning</p><h3 className="mt-2 text-lg font-black">🔬 Forskningsperspektivet</h3></div><span className="rounded-full bg-white px-3 py-1 text-lg font-black text-sky-700 ring-1 ring-sky-200">{researchOpen ? "−" : "+"}</span></button>{researchOpen && <div className="border-t border-sky-200 px-6 pb-6 pt-5"><h4 className="font-black">Vad forskningen pekar på</h4><p className="mt-2 text-sm leading-7 text-slate-700">{selected.research.summary}</p><h4 className="mt-5 font-black">Vad betyder det i praktiken?</h4><p className="mt-2 text-sm leading-7 text-slate-700">{selected.research.practice}</p><div className="mt-5 rounded-xl bg-white p-5 ring-1 ring-sky-100"><h4 className="font-black">Referenser</h4><ul className="mt-3 space-y-3">{selected.research.sources.map((source) => <li key={source.url} className="text-sm leading-6"><a href={source.url} target="_blank" rel="noreferrer" className="font-bold text-sky-700 underline decoration-sky-300 underline-offset-2 hover:text-sky-900">{source.label}</a><p className="mt-1 text-xs text-slate-500">DOI / källa: {source.doi}</p></li>)}</ul></div></div>}</section>}</div></section>;
  return <section className="space-y-8"><div><SectionTitle label="När något skaver" title="Vad behöver du hjälp med?" /><p className="mt-2 text-sm text-slate-500">Välj en situation för möjliga orsaker, coachande frågor och ett konkret experiment.</p><div className="mt-5 flex flex-wrap gap-2">{["Alla", ...categories].map((cat) => <button key={cat} onClick={() => setFilter(cat)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${filter === cat ? "bg-orange-500 text-white shadow-sm" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-orange-300"}`}>{cat}</button>)}</div></div><div className="grid gap-4 md:grid-cols-2">{visible.map((p) => <button key={p.id} onClick={() => { onSelect(p.id); setResearchOpen(false); }} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"><div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-orange-400 to-amber-500" /><div className="flex items-start gap-4 pl-2"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-700">
  {(() => {
    const icons = {
      "Självledarskap": Users,
      "Samarbete": Handshake,
      "Flöde": Workflow,
      "Fokus & mål": Target,
      "Ceremonier": CalendarDays
    };

    const Icon = icons[p.category] || LifeBuoy;

    return <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />;
  })()}
</span><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-3"><h4 className="font-semibold tracking-tight text-slate-900">{p.title}</h4><span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 text-xs font-black text-orange-700">Få stöd →</span></div><p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-400">{p.category}</p></div></div></button>)}</div><section className="rounded-2xl bg-slate-900 p-6 text-white"><h3 className="font-black">🚨 Är detta verkligen en TC-fråga?</h3><p className="mt-3 text-sm leading-7 text-slate-300">Personalärenden, rehabilitering, formella arbetsmiljöfrågor, allvarliga individkonflikter och beslut om bemanning ska inte lösas i TC-akuten. Ta frågan vidare till ansvarig chef.</p></section></section>;
}

function Compass({ selectedId, onSelect, onFavoritesChange }) {
  const selected = compassSections.find((item) => item.id === selectedId) || null;
  const [myth, setMyth] = useState(null);
  if (selected) return <section><BackButton onClick={() => onSelect(null)} label="Till Scrum-kompassen" /><div className="rounded-3xl bg-white p-7 ring-1 ring-slate-200"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-violet-700">Fördjupning</p><h2 className="mt-2 text-3xl font-black">{selected.icon} {selected.title}</h2></div><div className="flex flex-wrap gap-2"><CopyPageLink /><FavoriteButton id={`compass:${selected.id}`} onChange={onFavoritesChange} /></div></div><p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">{selected.intro}</p><div className="mt-7 grid gap-5 md:grid-cols-2">{selected.blocks.map((block) => <section key={block.title} className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200"><h3 className="font-black">{block.title}</h3><ul className="mt-4 space-y-3">{block.items.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="text-violet-500">●</span>{item}</li>)}</ul></section>)}</div><section className="mt-6 rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-200"><h3 className="font-black">💡 Vanlig missuppfattning</h3><p className="mt-2 text-sm leading-7 text-slate-700">{selected.misconception}</p></section></div></section>;
  return <section className="space-y-10"><div><h2 className="text-2xl font-black">Scrum på djupet, utan att drunkna</h2><p className="mt-2 text-sm text-slate-500">Välj ett område för att förstå ansvar, samband och vanliga missuppfattningar.</p><div className="mt-5 grid gap-4 md:grid-cols-2">{compassSections.map((section, i) => <button key={section.id} onClick={() => onSelect(section.id)} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"><div className={`absolute inset-y-0 left-0 w-1.5 ${["bg-indigo-500", "bg-teal-500", "bg-amber-500", "bg-violet-500"][i]}`} /><div className="flex items-start gap-4 pl-2"><span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-50 text-2xl ring-1 ring-violet-100">
  <span className={section.id === "team" ? "transition-opacity duration-200 group-hover:opacity-0" : ""}>
    {section.icon}
  </span>
  {section.id === "team" && (
    <img
      src={`${import.meta.env.BASE_URL}marcus-easter-egg.png`}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100"
    />
  )}
</span><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-3"><h3 className="font-black tracking-tight">{section.title}</h3><span className="shrink-0 rounded-full bg-violet-50 px-3 py-1 text-xs font-black text-violet-700">Fördjupa →</span></div><p className="mt-3 text-sm leading-6 text-slate-600">{section.summary}</p></div></div></button>)}</div></div><section className="rounded-3xl bg-white p-7 ring-1 ring-slate-200"><p className="text-xs font-black uppercase tracking-[0.2em] text-teal-700">Helhetsbilden</p><h2 className="mt-2 text-2xl font-black">Hur hänger allt ihop?</h2><div className="mt-6 flex flex-col items-stretch gap-3">{["🎯 Produktmål", "📋 Product Backlog", "📅 Sprint Planning", "🎯 Sprintmål + Sprint Backlog", "🔨 Daily, utvecklingsarbete & refinement", "📦 Inkrement", "👀 Sprint Review", "🔁 Nya insikter tillbaka till Product Backlog"].map((s, index) => <React.Fragment key={s}><div className="rounded-2xl bg-teal-50 p-4 text-center font-bold ring-1 ring-teal-100">{s}</div>{index < 7 && <div className="text-center font-black text-teal-600">↓</div>}</React.Fragment>)}</div><div className="mt-5 rounded-2xl bg-violet-50 p-5 text-sm leading-7 text-slate-700 ring-1 ring-violet-100"><b>Parallellt:</b> Sprint Retrospective förbättrar hur Scrumteamet samarbetar och arbetar inför nästa Sprint.</div></section><section><p className="text-xs font-black uppercase tracking-[0.2em] text-orange-700">Sant eller falskt?</p><h2 className="mt-2 text-2xl font-black">Vanliga missuppfattningar</h2><div className="mt-5 space-y-3">{myths.map((item, index) => <button key={item.claim} onClick={() => setMyth(myth === index ? null : index)} className="w-full rounded-2xl bg-white p-5 text-left ring-1 ring-slate-200 transition hover:ring-orange-300"><div className="flex items-center justify-between gap-4"><h3 className="font-black">{item.claim}</h3><span className="text-orange-600">{myth === index ? "−" : "+"}</span></div>{myth === index && <p className="mt-4 border-t border-slate-200 pt-4 text-sm leading-7 text-slate-600">{item.answer}</p>}</button>)}</div></section></section>;
}

function getUserState() {
  if (typeof window === "undefined") return { version: 1, onboardingProgress: {}, favorites: [], activeExperiment: null };
  try {
    const raw = window.localStorage.getItem(USER_STATE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return { version: 1, onboardingProgress: {}, favorites: [], activeExperiment: null, ...(parsed && typeof parsed === "object" ? parsed : {}) };
  } catch { return { version: 1, onboardingProgress: {}, favorites: [], activeExperiment: null }; }
}
function loadFavorites() { const state = getUserState(); return Array.isArray(state.favorites) ? state.favorites : []; }
function toggleFavorite(id) {
  const state = getUserState();
  const favorites = Array.isArray(state.favorites) ? state.favorites : [];
  const next = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
  try { window.localStorage.setItem(USER_STATE_STORAGE_KEY, JSON.stringify({ ...state, favorites: next })); } catch {}
  return next;
}
function FavoriteButton({ id, onChange, compact = false }) {
  const [active, setActive] = useState(() => loadFavorites().includes(id));
  const handleClick = () => { const next = toggleFavorite(id); setActive(next.includes(id)); onChange?.(); };
  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={active ? "Ta bort favorit" : "Lägg till favorit"}
        aria-pressed={active}
        title={active ? "Ta bort favorit" : "Lägg till favorit"}
        className="grid h-10 w-10 place-items-center rounded-lg text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <Star
          className={`h-5 w-5 ${active ? "fill-amber-400 text-amber-600" : ""}`}
          aria-hidden="true"
        />
      </button>
    );
  }

  return <button type="button" onClick={handleClick} aria-pressed={active} className={`shrink-0 rounded-full px-4 py-2 text-sm font-black transition ${active ? "bg-amber-400 text-amber-950 shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-700"}`}>{active ? "★ Favorit" : "☆ Favorit"}</button>;
}
function resolveFavorite(id) {
  const [type, itemId] = id.split(":");
  if (type === "ceremony") { const item = ceremonies.find((entry) => entry.id === itemId); return item ? { favoriteId: id, icon: item.icon, title: item.title, area: "Ceremoniguiden", view: "ceremonies", route: "/ceremonies/" + itemId } : null; }
  if (type === "problem") { const item = problems.find((entry) => entry.id === itemId); return item ? { favoriteId: id, icon: item.icon, title: item.title, area: "TC-akuten", view: "problems", route: "/problems/" + itemId } : null; }
  if (type === "compass") { const item = compassSections.find((entry) => entry.id === itemId); return item ? { favoriteId: id, icon: item.icon, title: item.title, area: "Scrum-kompassen", view: "compass", route: "/compass/" + itemId } : null; }
  return null;
}

function CopyPageLink({ compact = false }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { window.prompt("Kopiera länken:", window.location.href); }
  };
  if (compact) {
    return (
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Länken kopierad" : "Kopiera länk"}
        title={copied ? "Länken kopierad" : "Kopiera länk"}
        className="grid h-10 w-10 place-items-center rounded-lg text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <Link2 className="h-5 w-5" aria-hidden="true" />
        {copied && <span className="sr-only" role="status">Länken kopierad</span>}
      </button>
    );
  }

  return <button type="button" onClick={copy} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-indigo-700 hover:bg-indigo-50">{copied ? "✓ Kopierad" : "🔗 Kopiera länk"}</button>;
}

function CeremonyList({ title, items }) { return <section className="w-full border-b border-slate-200 px-2 py-6"><h3 className="font-black">{title}</h3><ol className="mt-4 space-y-3">{items.map((item, i) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="font-black text-violet-500">{i + 1}.</span>{item}</li>)}</ol></section>; }
function RunbookBlock({ label, text, tone }) { const style = tone === "amber" ? "bg-amber-50 ring-amber-200 text-amber-700" : tone === "violet" ? "bg-white ring-violet-100 text-violet-700" : "bg-white ring-teal-100 text-teal-700"; return <section className={`mt-4 rounded-xl p-5 ring-1 ${style}`}><p className="text-xs font-black uppercase tracking-widest">{label}</p><p className="mt-2 text-sm font-medium leading-6 text-slate-700">{text}</p></section>; }
function ProblemList({ title, items }) { return <section className="mt-5 border-b border-slate-200 px-2 py-6"><h3 className="font-black">{title}</h3><ul className="mt-4 space-y-3">{items.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-400" />{item}</li>)}</ul></section>; }
function SectionTitle({ label, title }) { return <div><p className="text-xs font-black uppercase tracking-[0.2em] text-violet-600">{label}</p><h2 className="mt-1 text-2xl font-black">{title}</h2></div>; }
function BackButton({ onClick, label = "Till startsidan" }) { return <button onClick={onClick} className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-700"><ArrowLeft className="h-4 w-4" />{label}</button>; }
function Hero({ title, text }) { return <section className="rounded-[2rem] bg-gradient-to-br from-indigo-950 via-indigo-900 to-teal-700 p-8 text-white shadow-lg"><h1 className="text-4xl font-black">{title}</h1><p className="mt-2 max-w-3xl text-white/75">{text}</p></section>; }
