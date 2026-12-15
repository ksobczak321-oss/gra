import { advisorSuggestion } from './harborlight-v1-advisor.js?v=frontend-v32-25';
import { createKingdomAdvisor } from './harborlight-v1-advisor-ui.js?v=frontend-v32-25';
import { createAdvisorDevelopmentClient } from './harborlight-v1-advisor-development-client.js?v=frontend-v32-25';
import { createAdvisorGuidance, normalizeAdvisorGuidance } from './harborlight-v1-advisor-guidance.js?v=frontend-v32-25';
import { createAdvisorIntroduction, tourMenuInformation } from './harborlight-v1-advisor-intro.js?v=frontend-v32-25';
import { createMapBuildingLabels } from './harborlight-v1-map-labels.js?v=frontend-v32-25';
import { resourceGraphic } from './harborlight-v1-goods-art.js?v=frontend-v32-25';
import { createResidentDirectory } from './harborlight-v1-resident-labels.js?v=frontend-v32-25';
import { mapRegionFor, mapFootprintFor, buildingArtwork, createAcceptedMapLayer } from './harborlight-v1-map-art.js?v=frontend-v32-25';
import { loadBuildingStages, refreshBuildingStageArtwork, createBuildingStageScene, getBuildingStages, buildingStageLevel } from './harborlight-v1-building-stages.js?v=frontend-v32-25';
import { createRequestedDevPreview, DEV_LEVEL_FIVE_PREVIEW } from './harborlight-v1-dev-preview.js?v=frontend-v32-25';
import { normalizeRuntimeWorld } from './harborlight-v1-runtime-upgrade.js?v=frontend-v32-25';
import * as DevelopmentLogistics from './harborlight-v1-development-logistics.js?v=frontend-v32-25';
import * as Development from './harborlight-v1-development.js?v=frontend-v32-25';
import { createDevelopmentUI, developmentBuildingArt, DEVELOPMENT_BUILDINGS, renderDevelopmentBuildingPanel, renderProductionControls, renderFoodControls, renderTransportControls, renderTheatreControls } from './harborlight-v1-development-ui.js?v=frontend-v32-25';
import { DEVELOPMENT_NAMES, GOODS_NAMES, developmentText, developmentBuildingInformation } from './harborlight-v1-development-copy.js?v=frontend-v32-25';
import { createKingdomPanel } from './harborlight-v1-kingdom-ui.js?v=frontend-v32-25';
import { kingdomServiceAction, giftServiceAction } from './harborlight-v1-kingdom-client.js?v=frontend-v32-25';
import { mountOriginalPuzzle } from './harborlight-v1-original-puzzles-ui.js?v=frontend-v32-25';
import { BUILDINGS as LEGACY_BUILDINGS, RESOURCES as LEGACY_RESOURCES, EXPEDITIONS, TASKS, createState, normalizeState, act as modelAct, tick, buildingCost, canAfford, taskReady, totalWorkers, populationRateForState, housingCapacity, unhousedResidents, buildingLevelLimit, upgradeEligibility, WORKPLACE_IDS as LEGACY_WORKPLACE_IDS, workerLimit, freeWorkers, happinessGroups, workplaceUnlocked, storagePenalty, recordVisit, foodDemandPerHour, hasFoodForResidents, hungerPenaltyPerHour, residentHappiness, residentHappinessRate, productionMultiplier } from './harborlight-v1-state.js?v=frontend-v32-25';
import { MATERIAL_IDS as LEGACY_MATERIAL_IDS, PRODUCTION_RECIPES, warehouseLimits, warehouseUsed, stockRoom, producerCapacity, marketCapacity, marketUsed, nextConstruction, constructionCounts, premiumActive, estimateMaterialsSeconds, plannedLevel } from './harborlight-v1-logistics.js?v=frontend-v32-25';
import * as State from './harborlight-v1-state.js?v=frontend-v32-25';
import * as Logistics from './harborlight-v1-logistics.js?v=frontend-v32-25';
import * as Residents from './harborlight-v1-residents.js?v=frontend-v32-25';
import * as Missions from './harborlight-v1-missions.js?v=frontend-v32-25';
import { createLighthouseMissionsPanel } from './harborlight-v1-missions-ui.js?v=frontend-v32-25';
import * as Activities from './harborlight-v1-activities.js?v=frontend-v32-25';
import * as Leisure from './harborlight-v1-leisure.js?v=frontend-v32-25';
import * as Effects from './harborlight-v1-effects.js?v=frontend-v32-25';
import * as Progression from './harborlight-v1-progression.js?v=frontend-v32-25';
import * as Engagement from './harborlight-v1-engagement.js?v=frontend-v32-25';
import * as Commerce from './harborlight-v1-commerce.js?v=frontend-v32-25';
import * as WorldEvents from './harborlight-v1-events.js?v=frontend-v32-25';
import { shareAchievement } from './harborlight-auth-providers.js?v=frontend-v32-25';
import * as I18n from './harborlight-v1-i18n.js?v=frontend-v32-25';
import { createAmbientScene } from './harborlight-v1-ambient.js?v=frontend-v32-25';
import { profileContext, islandDisplayName, applyIslandNamePreference } from './harborlight-v1-profile.js?v=frontend-v32-25';
import { createDevCloud, createDevTimeController, accountSaveKey } from './harborlight-dev-cloud.js?v=frontend-v32-25';
import { createDevSync } from './harborlight-dev-sync.js?v=frontend-v32-25';
import { buildingPurpose, buildingMenuCopy, gameGoal, residentsPurpose, warehousePurpose, lighthouseLevelName } from './harborlight-v1-copy.js?v=frontend-v32-25';
import { mountMiniGame } from './harborlight-v1-minigame-ui.js?v=frontend-v32-25';
import { PRACTICAL_TUTORIAL_ENABLED, createTutorialPanel, createTutorialGuide, showTutorialAchievement } from './harborlight-v1-tutorial-ui.js?v=frontend-v32-25';
import * as Archipelago from './harborlight-v1-archipelago.js?v=frontend-v32-25';
import { GAME_VERSION } from './harborlight-version.js?v=frontend-v32-25';
import { createCharityPanel, createCharityPreviewAdapter, charityPortIlluminated } from './harborlight-v1-charity.js?v=frontend-v32-25';
import { createCommunityClient, createLocalCommunityClient } from './harborlight-v1-community-client.js?v=frontend-v32-25';
import { createCommunityPanel } from './harborlight-v1-community-ui.js?v=frontend-v32-25';
import { APPROVED_TOUR_IDS, getTourCopy, uiCopy as approvedCopy } from './harborlight-v1-approved-copy.js?v=frontend-v32-25';
import { createLearningFeedback, captureLearningFeedback, showTutorialExitReminder } from './harborlight-v1-learning-feedback.js?v=frontend-v32-25';
import * as Theatre from './harborlight-v1-theatre.js?v=frontend-v32-25';
import * as Adventures from './harborlight-v1-adventures.js?v=frontend-v32-25';
import { createTheatrePanel } from './harborlight-v1-theatre-ui.js?v=frontend-v32-25';
import { renderTheatreMapBuilding } from './harborlight-v1-theatre-art.js?v=frontend-v32-25';
import { createAdventuresPanel, renderAdventureEffects } from './harborlight-v1-adventures-ui.js?v=frontend-v32-25';
import { warsawDayKey } from './harborlight-v1-calendar.js?v=frontend-v32-25';
import { notificationPresentation } from './harborlight-v1-notification-copy.js?v=frontend-v32-25';
import { captureInterruption, applyInterruption } from './harborlight-v1-interruption.js?v=frontend-v32-25';
import { createStartupReplayClient, startupReplayGap, startupReplayIdentityKey, STARTUP_REPLAY_MIN_GAP_MS, STARTUP_REPLAY_RESIDUAL_MS } from './harborlight-v1-startup-replay.js?v=frontend-v32-25';

I18n.registerTranslations(Theatre.THEATRE_TRANSLATIONS || {});
I18n.registerTranslations(Adventures.ADVENTURE_TRANSLATIONS || {});
I18n.registerTranslations({ 'Theatre': 'Teatr', 'Island adventures': 'Przygody na wyspie', 'Back to island': 'Wróć na wyspę', 'Carrier return information acknowledged.': 'Informacja o powrocie tragarzy została zapisana.' });

I18n.registerTranslations({
  "Choose a minigame": "Wybierz minigrę",
  "Play this game": "Zagraj",
  "Next game": "Następna gra",
  "Watch ad": "Obejrzyj reklamę",
  "Rewarded ad": "Reklama z nagrodą",
  "Rewarded ads are coming soon": "Reklamy z nagrodami są w przygotowaniu",
  "Rewarded ads are coming soon.": "Reklamy z nagrodami są w przygotowaniu.",
  "An ad will be able to add time or increase the reward. The rules will be defined later.": "Reklama będzie mogła wydłużyć czas gry lub zwiększyć nagrodę. Szczegółowe zasady ustalimy później.",
  "Return to game": "Wróć do gry",
  "Choose Marble maze or Picture triples.": "Wybierz kulki w labiryncie albo dopasowywanie trójek.",
  "Choose Marble maze or Picture triples. The first round offers up to 50 coins. Cash out or risk the whole unclaimed pot on the next round. Round rewards are 50, 100, 200, 400 coins and so on before time penalties, giving pots of 50, 150, 350, 750. The deadline ends the attempt and clears that pot.": "Wybierz kulki w labiryncie albo dopasowywanie trójek. Pierwsza runda daje do 50 monet. Wypłać pulę albo postaw ją w całości na kolejny etap. Nagrody rund to 50, 100, 200, 400 monet i tak dalej przed potrąceniami za czas, czyli pula 50, 150, 350, 750. Upływ czasu kończy próbę i zeruje niewypłaconą pulę.",
  "Production blockage penalty": "Kara za przestój produkcji",
  "Warehouse workers recalled": "Wycofanie tragarzy z Magazynu",
  "Carriers with a load finish their current delivery, then take two minutes to walk Home. They will not start another trip.": "Tragarze są w trakcie transportu towarów. Muszą zakończyć dostawę, która już jest rozpoczęta. Następnie wrócą do Domu. Czas powrotu do domu to 2 min.",
  "Warehouse crew": "Obsada Magazynu",
  "Finishing deliveries": "Kończą dostawę",
  "Walking Home": "Wracają do Domu",
  "Back at Home": "Już w Domu",
  "Reducing the Warehouse crew recalculates the estimated delivery time for construction.": "Zmniejszenie obsady Magazynu powoduje przeliczenie przewidywanego czasu dostaw do budowy.",
  "Understood": "Rozumiem"
});

I18n.registerTranslations({
  "Time left": "Pozostały czas",
  "Draw a minigame": "Losuj minigrę",
  "Marble maze": "Kulki w labiryncie",
  "Picture triples": "Dopasuj trójki",
  "Expedition minigame": "Minigra ekspedycji",
  "Try another minigame": "Spróbuj kolejnej minigry",
  "Island rules": "Zasady wyspy",
  "Residents and food": "Mieszkańcy i wyżywienie",
  "Production and transport": "Produkcja i transport",
  "Happiness and progress": "Szczęście i rozwój",
  "Continue tutorial": "Wróć do samouczka",
  "Resume tutorial": "Wznów samouczek",
  "Tutorial steps completed": "Ukończone kroki samouczka",
  "Each round randomly chooses a marble maze or picture triples. Win up to 50 coins, cash out, or risk the whole unclaimed pot on the next round. Each round adds 50, 100, 200, 400 coins and so on before time penalties. The deadline ends the attempt and clears that pot.": "Każda runda losuje labirynt z kulkami albo dopasowywanie trójek. Wygraj do 50 monet, wypłać je albo postaw całą niewypłaconą pulę na kolejny etap. Upływ czasu kończy próbę i zeruje tę pulę.",
  "Guide the marbles into their goals with the mouse or by tilting your phone. The first round lasts 3 minutes: 50 coins for the first 2 minutes, then 1 coin less every 15 seconds.": "Wprowadź kulki do otworów myszką albo przechylając telefon. Pierwszy etap trwa 3 minuty: przez pierwsze 2 minuty można wygrać 50 monet, później o 1 monetę mniej co 15 sekund.",
  "Reveal three identical black-and-white pictures to clear them. Boards grow with difficulty; later, hidden pictures move. Time limits grow from 4 to at most 15 minutes.": "Odsłoń trzy identyczne czarno-białe obrazki, aby usunąć je z planszy. Kolejne plansze są większe, a później zakryte obrazki zmieniają miejsca. Limit czasu rośnie od 4 do najwyżej 15 minut.",
  "Time is up. The unclaimed pot was lost.": "Czas minął. Niewypłacona pula przepadła.",
  "Give residents jobs and keep Food in the central Warehouse. Workers need two minutes to reach work; hunger slows production and transport.": "Przydziel mieszkańcom pracę i zapewnij żywność w magazynie centralnym. Do pracy idą dwie minuty, a głód spowalnia produkcję i transport.",
  "Production waits in local storage until carriers deliver it. Upgrades spend central materials, then transport and construction take place in separate phases.": "Gotowe produkty czekają przy budynkach na tragarzy. Rozbudowa wykorzystuje zasoby z magazynu centralnego; najpierw trwa transport, a potem budowa.",
  "Food, work, housing and temporary attractions influence happiness. Develop all buildings, improve paths and complete tasks while keeping residents happy.": "Na szczęście wpływają jedzenie, praca, mieszkanie i czasowe atrakcje. Rozwijaj budynki, ulepszaj ścieżki i wykonuj zadania, dbając o mieszkańców."
});

I18n.registerTranslations({
  'Choose an existing island.': 'Wybierz istniejącą wyspę.',
  'Island selected.': 'Wybrano wyspę.',
  'Your second island has already been founded.': 'Druga wyspa została już założona.',
  'Reach Town Hall level 10 on your first island to found a second island.': 'Aby założyć drugą wyspę, osiągnij poziom Ratusza 10 na pierwszej.',
  'Your second island is ready. Its Town Hall and Warehouse inherited their current levels once.': 'Druga wyspa jest gotowa. Jej Ratusz i Magazyn jednorazowo przejęły bieżące poziomy.',
  'Found your second island before transporting goods between islands.': 'Przed transportem między wyspami załóż drugą wyspę.',
  'Choose two different islands.': 'Wybierz dwie różne wyspy.',
  'Choose positive whole quantities of materials. Coins cannot be transported.': 'Wybierz dodatnie, całkowite ilości materiałów. Monet nie można przewozić.',
  'Both islands need a Harbor.': 'Obie wyspy potrzebują Portu.',
  'The ship is busy. Finish unloading its current cargo first.': 'Statek jest zajęty. Najpierw dokończ rozładunek obecnego ładunku.',
  'This cargo exceeds the ship capacity.': 'Ten ładunek przekracza pojemność statku.',
  'Use available central stock; reserved goods and the protected Food reserve cannot be shipped.': 'Użyj wolnego zapasu centralnego. Nie można wysyłać zarezerwowanych towarów ani chronionej rezerwy żywności.',
  'The voyage history has reached its supported limit.': 'Historia rejsów osiągnęła obsługiwany limit.',
  'The voyage arrival time exceeds the supported clock.': 'Czas przybycia statku przekracza obsługiwany zakres zegara.',
  'Free transport takes 10 real minutes.': 'Bezpłatny transport trwa 10 rzeczywistych minut.',
  'The ship departed. No coins were charged.': 'Statek wypłynął. Nie pobrano monet.',
  'Cargo unloaded.': 'Ładunek rozładowany.',
  'The remaining cargo is waiting visibly on the ship. Free warehouse space, then unload it.': 'Pozostały ładunek czeka na statku. Zwolnij miejsce w Magazynie, a następnie go rozładuj.',
  'Choose an existing voyage.': 'Wybierz istniejący rejs.',
  'The ship has not arrived yet.': 'Statek jeszcze nie dopłynął.',
  'This cargo has already been unloaded.': 'Ten ładunek został już rozładowany.',
  'Found a second island before expanding the transport ship.': 'Przed powiększeniem statku załóż drugą wyspę.',
  'Choose between 1 and 100 capacity increments per purchase.': 'W jednym zakupie wybierz od 1 do 100 rozszerzeń pojemności.',
  'The supported ship-capacity limit has been reached.': 'Osiągnięto obsługiwany limit pojemności statku.',
  'Permanent ship capacity quote.': 'Wycena trwałego zwiększenia pojemności statku.',
  'Real ship-capacity payments are not enabled. No money was charged.': 'Prawdziwe płatności za pojemność statku nie są włączone. Nie pobrano pieniędzy.',
  'A valid simulated payment receipt is required.': 'Wymagane jest prawidłowe potwierdzenie symulowanej płatności.',
  'This payment receipt has already been used for a different purchase.': 'To potwierdzenie płatności wykorzystano już do innego zakupu.',
  'This capacity purchase was already applied.': 'To zwiększenie pojemności zostało już przyznane.',
  'This receipt belongs to a different capacity purchase.': 'To potwierdzenie dotyczy innego zwiększenia pojemności.',
  'DEV payment simulation completed. No real money was charged.': 'Symulacja płatności DEV zakończona. Nie pobrano prawdziwych pieniędzy.',
  'Choose an island name with 2–40 characters, without control characters or angle brackets.': 'Wybierz nazwę wyspy od 2 do 40 znaków, bez znaków sterujących ani nawiasów < >.'
});

function currentPopulationRate(happiness) {return populationRateForState(state,happiness);}

const devCloud = createDevCloud();
let devAccount = null, devSync = null, devSyncStatus = 'loading';
let devCloudUiReady = false, devCloudAlert = null, devSigningOut = false;
let startupReplayClient = null, startupPreparing = true, startupReplayCancelled = false, startupReplayPrepared = false;
function cancelStartupReplay(code='startup-replay-cancelled') {
  startupReplayCancelled = true;
  startupReplayClient?.cancel(code);
}
try { devAccount = await devCloud.restoreSession(); }
catch {
  // A rejected stored identity must not fall back to another island profile.
  location.replace('harborlight-auth.html?mode=login');
  await new Promise(() => {});
}
const currentProfile = devAccount ? { newPlayer: true, slot: '', saveKey: accountSaveKey(devAccount.uid, devCloud.projectId) } : profileContext(location.search);
const NEW_PLAYER_PROFILE = currentProfile.newPlayer;
const NEW_PLAYER_SLOT = currentProfile.slot;
const OFFICIAL_GAME_URL = 'https://harborlight.pl/';
const SAVE_KEY = currentProfile.saveKey;
// These must exist before any long startup await. A result from an old page or
// another account must never be adopted later, even before UI setup finishes.
window.addEventListener('storage',event=>{
  if (!devAccount || event.key!==devCloud.sessionKey) return;
  let nextUid;
  try {nextUid=JSON.parse(event.newValue)?.uid;} catch { /* Removed identity. */ }
  if (nextUid!==devAccount.uid) {
    cancelStartupReplay('startup-identity-changed');devSigningOut=true;devSync?.dispose();
    location.assign('harborlight-auth.html?mode=login');
  }
});
window.addEventListener('pagehide',()=>{
  if (startupPreparing) {cancelStartupReplay();devSync?.dispose();}
});
document.documentElement.dataset.profile = NEW_PLAYER_PROFILE ? 'new-player' : 'preview';
if (NEW_PLAYER_SLOT) document.documentElement.dataset.profileSlot = NEW_PLAYER_SLOT;
const stage = document.getElementById('stage');
const layer = document.getElementById('semanticLayer');
const dialog = document.getElementById('island-dialog');
const toastElement = document.getElementById('island-toast');
const placementBanner = document.getElementById('placement-banner');
const LOCAL_PREVIEW = !devCloud.enabled && Commerce.runtimeCapabilities().environment === 'development';
const LOOPBACK_PREVIEW = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const PAGES_PREVIEW = location.hostname === 'ksobczak321-oss.github.io' && location.pathname.startsWith('/gra/');
const CLOUD_CURRENT_RULES = devCloud.enabled === true && devCloud.local !== true && ['harborlight-dev', 'harborlight-prod'].includes(devCloud.projectId);
const USE_DEVELOPMENT_RULES = CLOUD_CURRENT_RULES || devCloud.local === true || LOCAL_PREVIEW && (LOOPBACK_PREVIEW || PAGES_PREVIEW);
const devTimeController = devAccount?.uid === 'dev-admin3' && (devCloud.local || devCloud.preprod && devCloud.accountApiEnabled && devCloud.projectId === 'harborlight-dev') ? createDevTimeController(devCloud) : null;
let devTimeStatus = null, devTimeOffsetSeconds = 0;
if (devTimeController) {
  for (;;) {
    try {
      devTimeStatus = await devTimeController.status();
      devTimeOffsetSeconds = Number(devTimeStatus.offsetSeconds) || 0;
      break;
    } catch (error) {
      if (devAccount?.uid !== 'dev-admin3') break;
      // An accelerated account must recover its server clock before restoring
      // the world. Falling back to real time would lose its active rate.
      await waitForCloudRetry(error);
    }
  }
}
const simulationNow = () => devTimeStatus ? devTimeController.now() : Date.now();
let devSpeedControls = null, devSpeedBusy = false;
let developmentUI = null, kingdomController = null, originalPuzzleController = null, serverKingdomStatus = null, serverGiftStatus = null, buildingStageScene = null;
let state, archipelago, activeDevPreview = null;
let pendingJourneySuspension = null;
const foregroundInterruptions = new Map();
function captureForegroundInterruption(status) {
  if (!['offline', 'rate-limited'].includes(status) || document.hidden || !document.hasFocus() || !archipelago) return;
  for (const [id, world] of Object.entries(archipelago.worlds)) {
    if (foregroundInterruptions.has(id)) continue;
    const snapshot = captureInterruption(world, simulationNow());
    if (snapshot?.mission || snapshot?.task || snapshot?.expedition || snapshot?.adventure) foregroundInterruptions.set(id, snapshot);
  }
}
let theatreController = null, adventuresController = null;
let theatreMapNode = null, theatreMapSignature = null;
let adventureEffectsNode = null, adventureEffectsSignature = null;
let lastPerformedResult = null;
let charityAdapter = null;
let worldAdoptionEpoch = 0;
function setDevelopmentRuntime(world) {
  if (Development.isDevelopment(world)) {
    Object.defineProperty(world,'runtimeKingdomServer',{configurable:true,writable:true,value:devCloud.local === true});
    Object.defineProperty(world,'runtimeOnline',{configurable:true,writable:true,value:false});
  }
  return world;
}
const worldAdapters = { normalizeState: (raw,now) => setDevelopmentRuntime(normalizeRuntimeWorld(raw,now,{upgradeRules:CLOUD_CURRENT_RULES,normalizeState})), createState: (now,options={}) => {const world=setDevelopmentRuntime(createState(now,{...options,...(USE_DEVELOPMENT_RULES?{ruleset:32}:{})}));if(USE_DEVELOPMENT_RULES)world.settings.language='pl';return world;}, advanceTo: State.advanceTo };
function readWorldPayload(raw) {
  startupReplayClient?.cancel('startup-state-changed');startupReplayPrepared=false;
  charityAdapter = null; worldAdoptionEpoch += 1;
  archipelago = Archipelago.restoreArchipelago(raw, worldAdapters, simulationNow());
  state = Archipelago.activeIsland(archipelago);
  return state;
}
function startupIdentity() {
  const version=devSync?.version;
  return {uid:devAccount?.uid??null,generation:devCloud.accountStatus?.generation??null,
    revision:version?.revision??null,updateTime:version?.updateTime??null,
    adoptionEpoch:worldAdoptionEpoch,activeIslandId:archipelago?.activeIslandId??null,
    clockGeneration:devTimeStatus?.generation??null,clockRevision:devTimeStatus?.clockRevision??null,clockRate:devTimeStatus?.rate??null};
}
function showStartupReplayProgress() {
  const loader=document.getElementById('loading'),message=loader.querySelector('p');
  let english=false;try {english=localStorage.getItem('harborlight-language')==='en';} catch {}
  const copy=(pl,en)=>english?en:pl;
  const previous=message?.textContent;
  if (message) message.textContent=copy('Rozliczamy czas Twojej nieobecności. Możesz poczekać albo wrócić do logowania.','We are catching up your island while you were away. You can wait or return to sign-in.');
  loader.dataset.startupReplay='running';
  const counter=document.createElement('p');counter.dataset.startupReplayElapsed='';counter.setAttribute('aria-live','off');
  const exit=document.createElement('button');exit.type='button';exit.dataset.startupReplayExit='';exit.textContent=copy('Wróć do logowania','Back to sign-in');
  exit.addEventListener('click',()=>{
    cancelStartupReplay('startup-identity-changed');
    if (devAccount) finishDevSignout();else location.assign('harborlight-auth.html?mode=login');
  });
  loader.firstElementChild.append(counter,exit);
  const began=Date.now();
  const update=()=>{
    const seconds=Math.max(0,Math.floor((Date.now()-began)/1000));
    counter.textContent=copy(`Rozliczanie trwa ${seconds} s.`,`Catching up: ${seconds} s.`);
    if (devAccount && devCloud.sessionIdleExpired) {cancelStartupReplay('startup-identity-changed');finishDevSignout();}
  };
  update();const timer=setInterval(update,1000);
  return ()=>{clearInterval(timer);counter.remove();exit.remove();delete loader.dataset.startupReplay;if(message)message.textContent=previous;};
}
async function replayInitialAbsence() {
  if (startupReplayCancelled) throw Object.assign(new Error('Startup cancelled.'),{code:'startup-replay-cancelled'});
  if (State.onboardingStatus(state).pending) return;
  const eligible=world=>!State.onboardingStatus(world).pending;
  let targetNow=Math.floor(simulationNow());
  if (startupReplayGap(archipelago,targetNow,eligible)<STARTUP_REPLAY_MIN_GAP_MS) return;
  const original=archipelago,identity=startupIdentity(),identityKey=startupReplayIdentityKey(identity);
  const isCurrent=()=>!startupReplayCancelled&&!devSigningOut&&archipelago===original&&
    startupReplayIdentityKey(startupIdentity())===identityKey&&(!devAccount||!devCloud.sessionIdleExpired)&&(!devSync||devSync.writable);
  startupReplayClient=createStartupReplayClient({isCurrent});
  const cleanup=showStartupReplayProgress();
  try {
    // Let cancellation observers run without depending on animation frames,
    // which can be suspended in background tabs. Awaiting the worker yields UI.
    await Promise.resolve();
    let packet=Archipelago.captureSimulationBundle(original),recovery=true,nextBundle,serverChecked=false,clockChecked=false;
    for (;;) {
      if (!isCurrent()) throw Object.assign(new Error('The startup state changed.'),{code:'startup-state-changed'});
      const context={accountId:devAccount?.uid||'preview',online:!document.hidden&&document.hasFocus(),
        capabilities:Commerce.runtimeCapabilities(),simulatedActionClock:devTimeStatus?.canSetRate===true};
      const result=await startupReplayClient.run({packet,targetNow,realNow:Date.now(),identity,context,recoverInterruptions:recovery});
      nextBundle=Archipelago.restoreSimulationBundle(result.packet,worldAdapters);
      const nextTarget=Math.floor(simulationNow());
      if (startupReplayGap(nextBundle,nextTarget,eligible)<=STARTUP_REPLAY_RESIDUAL_MS) {
        if (!isCurrent()) throw Object.assign(new Error('The startup state changed.'),{code:'startup-state-changed'});
        if (devAccount && !serverChecked) {
          // Recheck server truth once before adoption. A slow GET can itself
          // add elapsed time; the next loop handles that time on the worker.
          const remote=await devCloud.loadIsland();
          if (!remote || remote.version?.revision!==identity.revision || remote.version?.updateTime!==identity.updateTime ||
              identity.generation!==null && remote.generation!==identity.generation || !isCurrent()) {
            throw Object.assign(new Error('The confirmed cloud state changed.'),{code:'startup-state-changed'});
          }
          serverChecked=true;
        }
        if (devTimeController && !clockChecked) {
          const clock=await devTimeController.status();
          if ((clock.generation??null)!==identity.clockGeneration || (clock.clockRevision??null)!==identity.clockRevision ||
              (clock.rate??null)!==identity.clockRate || !isCurrent()) {
            throw Object.assign(new Error('The confirmed simulation clock changed.'),{code:'startup-state-changed'});
          }
          devTimeStatus=clock;devTimeOffsetSeconds=Number(clock.offsetSeconds)||0;clockChecked=true;
        }
        if (startupReplayGap(nextBundle,Math.floor(simulationNow()),eligible)<=STARTUP_REPLAY_RESIDUAL_MS) break;
      }
      // This is the next ordinary elapsed-time tick, not a subdivision of the
      // initial absence. No partial result has been adopted or queued to save.
      packet=Archipelago.captureSimulationBundle(nextBundle);targetNow=Math.floor(simulationNow());recovery=false;
    }
    if (!isCurrent()) throw Object.assign(new Error('The startup state changed.'),{code:'startup-state-changed'});
    archipelago=nextBundle;state=Archipelago.activeIsland(archipelago);
    charityAdapter=null;worldAdoptionEpoch+=1;startupReplayPrepared=true;
  } finally {cleanup();startupReplayClient.dispose();startupReplayClient=null;}
}
function worldPayload() {
  archipelago.worlds[archipelago.activeIslandId] = state;
  if (archipelago.activeIslandId === 'island-1') archipelago.primary = state;
  else for (const field of Archipelago.SHARED_ACCOUNT_FIELDS) if (state[field] !== undefined) archipelago.primary[field] = state[field];
  return Archipelago.serializeArchipelago(archipelago);
}

async function waitForCloudRetry(error) {
  const expired=error?.code==='island-expired';
  let english=false;
  try { english=localStorage.getItem('harborlight-language')==='en'; } catch {}
  const copy=(pl,en)=>english?en:pl;
  const overlay = document.createElement('section');
  overlay.dataset.cloudStartupBlocked = '';
  overlay.setAttribute('role', 'alert');
  Object.assign(overlay.style, { position:'fixed', inset:'0', zIndex:'999999', display:'grid', placeContent:'center', gap:'16px', padding:'30px', background:'#092b3b', color:'#ffe0a0', textAlign:'center' });
  const title=document.createElement('h1'); title.textContent=expired?copy('Wyspa wygasła po trzech miesiącach bez gry','Your island expired after three months without play'):copy('Nie można wczytać wyspy z chmury','Your island could not be loaded from the cloud');
  const message=document.createElement('p'); message.textContent=expired?copy('Konto i historia pozostają zachowane. Możesz rozpocząć nową wyspę.','Your account and history are preserved. You can start a new island.'):error?.code==='invalid-cloud-data' ? copy('Zapis jest nieprawidłowy. Nie zostanie zastąpiony nową wyspą.','The saved island is invalid. It will not be replaced with a new island.') : copy('Sprawdź połączenie. Gra wymaga dostępu do zapisu w chmurze.','Check your connection. Playing requires access to your cloud save.');
  const retry=document.createElement('button'); retry.textContent=expired?copy('Rozpocznij nową wyspę','Start a new island'):copy('Spróbuj ponownie','Try again'); retry.dataset.cloudStartupRetry='';
  const exit=document.createElement('button'); exit.textContent=copy('Wróć do logowania','Back to login'); exit.onclick=()=>{devCloud.signOut();location.assign('harborlight-auth.html?mode=login')};
  overlay.append(title,message,retry,exit); document.body.append(overlay);
  await new Promise(resolve=>retry.addEventListener('click',async()=>{
    if(!expired){resolve();return;}
    retry.disabled=true;
    try{await devCloud.createIsland();resolve();}catch(error){
      if(error?.code==='legal-required') {location.replace('harborlight-auth.html?mode=login&legal=required');return;}
      message.textContent=copy('Nie udało się utworzyć wyspy. Sprawdź połączenie i spróbuj ponownie.','The new island could not be created. Check your connection and try again.');retry.disabled=false;
    }
  })); overlay.remove();
}
if (devAccount) {
  devSync = createDevSync({ cloud: devCloud, account: devAccount, saveKey: SAVE_KEY,
    beforeRecover: devTimeStatus?.canSetRate ? async () => {
      devTimeStatus = await devTimeController.status();
      devTimeOffsetSeconds = Number(devTimeStatus.offsetSeconds) || 0;
      refreshDevelopmentSpeedControls();
    } : undefined,
    onRestore: (payload, metadata) => restoreSyncedIsland(payload, metadata),
    onStatus: status => { captureForegroundInterruption(status); devSyncStatus = status; if (devCloudUiReady) updateDevCloudStatus(); } });
  for (;;) {
    try {
      const payload=await devSync.open(JSON.stringify(worldAdapters.createState(simulationNow(), { onboarding: true })));
      try { readWorldPayload(JSON.parse(payload)); }
      catch { devSync.pause('invalid-cloud-data'); throw Object.assign(new Error('Invalid cloud save'),{code:'invalid-cloud-data'}); }
      break;
    } catch(error) {
      if(error?.code==='legal-required') {
        location.replace('harborlight-auth.html?mode=login&legal=required');
        await new Promise(()=>{});
      }
      await waitForCloudRetry(error);
    }
  }
  if (!state.islandName && typeof devCloud.getProfile==='function') {
    try { const profile=await devCloud.getProfile(); if(profile?.islandName)state.islandName=profile.islandName; } catch { /* A profile-name lookup never replaces the island. */ }
  }
} else if (LOCAL_PREVIEW) {
  const fixture=LOOPBACK_PREVIEW && globalThis.__HARBORLIGHT_DEV_FIXTURE__;
  activeDevPreview = !fixture && createRequestedDevPreview({
    search: location.search, hostname: location.hostname, pathname: location.pathname,
    authenticated: false, now: simulationNow(), createState: worldAdapters.createState,
    settleDevelopment: Development.settleDevelopment
  });
  readWorldPayload(fixture ? structuredClone(fixture) : activeDevPreview || worldAdapters.createState(simulationNow(), { onboarding: NEW_PLAYER_PROFILE }));
  if(LOOPBACK_PREVIEW) {
    delete globalThis.__HARBORLIGHT_DEV_FIXTURE__;
    Object.defineProperty(window,'__HARBORLIGHT_DEV_STATE__',{configurable:true,get:()=>structuredClone(state)});
    Object.defineProperty(window,'__HARBORLIGHT_DEV_ARCHIPELAGO__',{configurable:true,get:()=>structuredClone(worldPayload())});
  }
} else {
  location.replace('harborlight-auth.html?mode=login');
  await new Promise(()=>{});
}
if(LOOPBACK_PREVIEW&&devCloud.local){Object.defineProperty(window,'__HARBORLIGHT_DEV_STATE__',{configurable:true,get:()=>structuredClone(state)});Object.defineProperty(window,'__HARBORLIGHT_DEV_ARCHIPELAGO__',{configurable:true,get:()=>structuredClone(worldPayload())});}
try { const preferred = localStorage.getItem('harborlight-language'); if (['en','pl'].includes(preferred)) state.settings.language = preferred; } catch {}
try {await replayInitialAbsence();}
catch(error){console.error(error);window.harborlightStartup.fail();await new Promise(()=>{});}
// Restore the actual island first, then decode its visible building variants.
// Menu construction must not briefly request the superseded atlas/PNG artwork.
const buildingStagesReady = Development.isDevelopment(state) ? loadBuildingStages({state}) : Promise.resolve(null);
const startupVisuals = [window.harborlightStartup.sourceReady, createAmbientScene(stage, () => state,{buildingStagesReady}).ready];
if (Development.isDevelopment(state)) {
  startupVisuals.push(buildingStagesReady.then(async manifest => {
    const acceptedMapArt=createAcceptedMapLayer({includeBuildings:!manifest?.enabled});
    stage.append(acceptedMapArt);await acceptedMapArt.ready;
    if(manifest?.enabled)buildingStageScene=createBuildingStageScene({getState:()=>state,manifest,host:stage});
  }));
}
try { await Promise.all(startupVisuals); }
catch(error){console.error(error);window.harborlightStartup.fail();await new Promise(()=>{});}
const BUILDINGS = Development.isDevelopment(state) ? (State.ALL_BUILDINGS || LEGACY_BUILDINGS) : LEGACY_BUILDINGS;
const RESOURCES = Development.isDevelopment(state) ? (State.ALL_RESOURCES || LEGACY_RESOURCES) : LEGACY_RESOURCES;
const MATERIAL_IDS = Development.isDevelopment(state) ? Development.developmentResourceIds.filter(id=>!Development.Provisions.GOODS[id]?.legacy||uiOwnsLegacyGood(id)) : LEGACY_MATERIAL_IDS;
const WORKPLACE_IDS = Development.isDevelopment(state) ? (State.ALL_WORKPLACE_IDS || LEGACY_WORKPLACE_IDS) : LEGACY_WORKPLACE_IDS;
let panel = null;
let placement = null;
let puzzle = null;
let miniController = null;
let miniGameStatus = '';
let miniSavedAt = 0;
let miniLastTiltActive = false;
let tradeMutationBusy = false;
let uncertainTradeRequest = null;
let uncertainShipPurchase = null;
let shipMutationPreparing = false;
let playerTradeCache = null, playerTradeError = '', playerTradeLoading = false;
let islandResetBusy = false;
let shippingPanelSignature = '';
let tutorialCelebration = null;
let pendingStarterConstructionGuide = null;
let learningFeedback = null;
let tutorialReady = false;
let practicalGuidanceRequested = false;
let kingdomAdvisor = null;
let advisorDevelopmentClient = null, advisorGuidance = null;
let onboardingFlow = null;
let worldExperienceReady = false;
let tutorialGuideSignature = '';
let tutorialPanelSignature = '';
const deferredTutorialRewards = new Set();
let toastTimer;
let previousFocus;
let panelNotice = '';
let lastTick = simulationNow();
let activitySignature = "";
let taskAcceptanceDialog = null;
let confirmationDialog = null;
let lastInputAt = -Infinity;
let lastRoadCelebration = 0;
let mobileDockSignature = '';
let estimateFrame = 0;
const estimateCache = new Map();
const productionBuildings = Object.keys(BUILDINGS).filter(id => BUILDINGS[id].resource);
const worldAdditions = el('div', { class: 'world-additions', 'aria-hidden': 'true' });
stage.append(worldAdditions);
let worldSignature = '';

function settleActiveTick() {
  if (startupPreparing || startupReplayCancelled) return;
  if (onboardingFlow?.active && !worldExperienceReady) return;
  if (devSync && !devSync.writable || tradeMutationBusy || shipMutationPreparing || uncertainShipPurchase) return;
  const now = simulationNow();
  for (const world of Object.values(archipelago?.worlds || {})) if (Development.isDevelopment(world)) world.runtimeOnline = world === state && !document.hidden && document.hasFocus();
  if (archipelago) Archipelago.advanceArchipelago(archipelago, now);
  else if (typeof State.advanceTo === 'function') State.advanceTo(state, now);
  else tick(state, Math.max(0, (now - lastTick) / 1000));
  lastTick = now;
}

function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'style') { for (const [property, setting] of Object.entries(value)) property.startsWith('--') ? node.style.setProperty(property, setting) : node.style[property] = setting; }
    else if (key.startsWith('on')) node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (value !== false && value != null) node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children.flat()) if (child != null) node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  return node;
}
function captureLiveDevelopmentActivities() {
  const snapshots=new Map();
  for(const [id,world]of Object.entries(archipelago?.worlds||{})){
    if(!Development.isDevelopment(world))continue;
    const original=Object.values(world.originalPuzzles?.attempts||{}).some(attempt=>attempt.status==='active');
    const classic=Object.values(world.expeditionRuns||{}).some(run=>run.status==='active'||run.status==='decision');
    const adventure=world.adventures?.active&&world.adventures.active.stage!=='complete';
    if(!original&&!classic&&!adventure)continue;
    const fields={expeditionHour:structuredClone(world.expeditionHour)};
    if(original)fields.originalPuzzles=structuredClone(world.originalPuzzles);
    if(classic){fields.expeditionRuns=structuredClone(world.expeditionRuns);fields.activeExpeditionId=world.activeExpeditionId;}
    if(adventure)fields.adventures=structuredClone(world.adventures);
    snapshots.set(id,{fields,classic,notificationIds:new Set((world.notifications||[]).map(n=>String(n.id)))});
  }
  return snapshots;
}
function restoreLiveDevelopmentActivities(snapshots) {
  for(const [id,snapshot]of snapshots){const world=archipelago.worlds[id];if(!world)continue;Object.assign(world,snapshot.fields);if(snapshot.classic)world.notifications=(world.notifications||[]).filter(item=>item.kind!=='expedition-lost'||snapshot.notificationIds.has(String(item.id)));}
}
function civilianRescuePanel() {
  const status=Development.civilianRescueStatus(state,developmentModelContext(state));
  const root=card(el('h3',{},'Uratowani mieszkańcy'),note(developmentText('MSG-RESCUE-OFFER',{liczba:status.reward})),note(developmentText('MSG-RESCUE-WAIT')),button('Rozpocznij ratunek',()=>performDevelopment({type:'civilianRescueStart'}),{disabled:!status.available,'data-v32-rescue-start':''}));
  if(!status.groups.length)root.append(note('Nie ma oczekujących grup.'));
  for(const group of status.groups.filter(g=>g.remaining>0)){
    const destination=el('select',{'aria-label':developmentText('UI-046')},Object.entries(archipelago.worlds).map(([id,world])=>el('option',{value:id},`${islandNameFor(id)} · wolne miejsca: ${Math.max(0,world.buildings.townhall.level*36-world.population)}`)));
    const amount=el('input',{type:'number',min:1,max:group.remaining,step:1,value:Math.min(group.remaining,Math.max(1,state.buildings.townhall.level*36-state.population)),'aria-label':'Liczba przyjmowanych osób'});
    root.append(el('form',{class:'v32-form','data-v32-rescue-group':group.id,onsubmit:event=>{event.preventDefault();void performDevelopment({type:'civilianRescueClaim',groupId:group.id,islandId:destination.value,amount:Number(amount.value)});}},el('p',{},`Oczekuje ${group.remaining} uratowanych osób.`),el('label',{},'Wyspa',destination),el('label',{},'Osoby',amount),el('button',{type:'submit',class:'action'},developmentText('UI-047'))));
  }
  return root;
}
async function refreshGiftsFromServer(action=null) {
  if(!devCloud.local||tradeMutationBusy)return {ok:false,message:'Poczekaj na potwierdzenie poprzedniej operacji.'};
  settleActiveTick();tradeMutationBusy=true;
  try{const response=await giftServiceAction({cloud:devCloud,coordinator:devSync,getPayload:()=>JSON.stringify(worldPayload()),restore:restoreSyncedIsland,action});serverGiftStatus=response.status;if(response.message)toast(response.message);return response;}
  catch(error){toast(error.message||'Nie udało się potwierdzić darowizny.');return {ok:false,message:error.message};}
  finally{tradeMutationBusy=false;renderHUD();if(panel?.kind==='gifts'&&dialog.open)renderPanel();}
}
function giftsPanel() {
  const root=el('div',{'data-v32-gifts':''},note('Raz na 24 godziny możesz wysłać towary sojusznikowi. Darowizna korzysta ze wspólnego statku i jego pojemności. Nadmiar, którego odbiorca nie pomieści, wraca do nadawcy. Rezerwa jedzenia mieszkańców jest chroniona.'));
  if(!devCloud.local){root.append(note('Darowizny między kontami są dostępne po zalogowaniu do środowiska DEV.'));return root;}
  if(state.buildings.townhall.level<6){root.append(note('Darowizny są dostępne od 6. poziomu Ratusza.'));return root;}
  const status=serverGiftStatus;if(!status){root.append(note('Wczytywanie odbiorców i statku…'),button('Odśwież',()=>void refreshGiftsFromServer()));return root;}
  root.append(...[stat('Pojemność statku',count(status.shipCapacity||archipelago.shipCapacity)),status.shipBusy?note('Statek jest zajęty. Poczekaj na zakończenie rejsu.'):null,status.nextSendAt>Date.now()?note(`Kolejna darowizna: ${new Date(status.nextSendAt).toLocaleString('pl-PL')}.`):null].filter(Boolean));
  const recipients=status.recipients||[];
  if(!recipients.length){root.append(note('W sojuszu nie ma obecnie odbiorcy, któremu możesz wysłać darowiznę.'));return root;}
  const recipient=el('select',{'aria-label':'Sojusznik',required:true},el('option',{value:''},'Wybierz sojusznika'),...recipients.map(person=>el('option',{value:person.id||person.uid||person.handle},person.handle||person.name||person.id||person.uid)));
  const destination=el('select',{'aria-label':'Wyspa odbiorcy',required:true});
  const updateDestination=()=>{const person=recipients.find(person=>(person.id||person.uid||person.handle)===recipient.value);destination.replaceChildren(...(person?.islands||[]).filter(island=>island.harbor).map(island=>el('option',{value:island.id},island.name||island.id)));};recipient.addEventListener('change',updateDestination);
  const inputs=new Map(),summary=el('p',{class:'notice','data-v32-gift-total':''}),update=()=>{const total=[...inputs.values()].reduce((sum,input)=>sum+Math.max(0,Number(input.value)||0),0);summary.textContent=`Ładunek: ${count(total)} / ${count(status.shipCapacity||archipelago.shipCapacity)} sztuk.`;};
  const form=el('form',{class:'island-shipping-form',onsubmit:event=>{event.preventDefault();const cargo=Object.fromEntries([...inputs].filter(([,input])=>Number(input.value)>0).map(([id,input])=>[id,Number(input.value)]));void refreshGiftsFromServer({targetId:recipient.value,fromIslandId:archipelago.activeIslandId,toIslandId:destination.value,cargo});}},el('label',{},'Sojusznik',recipient),el('label',{},'Wyspa odbiorcy',destination));
  for(const id of MATERIAL_IDS){const max=Math.floor(Development.Provisions.availableForSpending(state,id,developmentModelContext(state)));const input=el('input',{type:'number',min:0,max,step:1,value:0,'aria-label':`Darowizna: ${nameOf(id)}`,oninput:update});inputs.set(id,input);form.append(el('label',{},`${nameOf(id)} · dostępne ${count(max)}`,input));}
  form.append(summary,el('button',{type:'submit',class:'action',disabled:!status.canSend,'data-v32-send-gift':''},'Wyślij darowiznę'));update();root.append(form);
  for(const outgoing of status.outgoing||[])root.append(card(el('h4',{},`Darowizna ${outgoing.id||''}`),note(outgoing.status||outgoing.stage||'W drodze'),note(costText(outgoing.cargo||{}))));
  return root;
}

function developmentModelContext(world=state,extra={}) {
  const worlds=Object.values(archipelago?.worlds||{active:world});
  return Development.developmentContext(world,{worlds,highestTownhall:Math.max(...worlds.map(w=>w.buildings?.townhall?.level||1)),highestAcademyLevel:Math.max(...worlds.map(w=>w.buildings?.academy?.level||0)),accountId:devAccount?.uid||'preview',serverKingdom:devCloud.local===true,online:!document.hidden&&document.hasFocus(),allowAdSimulation:Commerce.runtimeCapabilities().simulatedAds===true,...extra});
}
function developmentPanelOptions({withoutBuildingControls=false}={}) {
  return {getState:()=>state,language:language(),onAction:performDevelopment,onFeedback:(text,ok)=>{if(text)toast(text);},onRefresh:()=>{renderHUD();if(panel&&dialog.open&&!['original-puzzle','kingdom'].includes(panel.kind))renderPanel();},context:{
    ...developmentModelContext(state),provisions:Development.Provisions,education:Development.Education,military:Development.Military,
    ...(!withoutBuildingControls?{buildingControls:developmentBuildingControls,workerControls:id=>workerStat(id)}:{}),
    requestRewardedAd:action=>{if(!Commerce.runtimeCapabilities().simulatedAds){showAdUnavailable();return;}simulateRewardedAd({title:'Przyspieszenie zajęć — symulacja DEV',onCancel:()=>{},onComplete:()=>performDevelopment(action)});},
    theatreStatus:()=>Theatre.theatreStatus(state,developmentModelContext(state)),theatreShowQuote:(world,action)=>Theatre.theatreShowQuote(world,action,developmentModelContext(world)),theatreScheduleActionType:'theatrePlanShow',
    transportStatus:id=>{const routes=DevelopmentLogistics.directRouteCatalog(state).filter(route=>id==='warehouse'||route.source===id).map(route=>({...route,resource:route.product,destination:route.target}));return routes.length?{direct:true,routes,freeCarriers:Math.max(0,(state.buildings.warehouse?.workers||0)-1)}:null;}
  }};
}
function developmentBuildingControls(id) {
  const value=state.buildings[id],cost=buildingCost(state,id),eligibility=upgradeEligibility(state,id),max=value.level>=BUILDINGS[id].maxLevel;
  return el('section',{class:'v32-section'},
    el('h3',{},value.level?'Rozbudowa':'Budowa'),upgradeCostView(cost),eligibility.ok?null:note(upgradeEligibilityMessage(eligibility)),
    button(value.construction?'Zleć kolejny poziom':value.level?'Rozbuduj':'Wybuduj',()=>openDevelopmentConstruction(id),{class:'action','data-upgrade-building':id,disabled:max||!eligibility.ok||!canAfford(state,cost)}),
    value.construction?note(constructionDescription(id)):null);
}
function openDevelopmentConstruction(id) {
  perform({type:state.buildings[id].level?'upgrade':'build',building:id});
}

async function performDevelopment(action) {
  if(devCloud.local&&action.type?.startsWith('kingdom')) {
    if(tradeMutationBusy)return {ok:false,message:'Poczekaj na potwierdzenie poprzedniej operacji.'};
    settleActiveTick();tradeMutationBusy=true;
    try {const response=await kingdomServiceAction({cloud:devCloud,coordinator:devSync,getPayload:()=>JSON.stringify(worldPayload()),restore:restoreSyncedIsland,action});serverKingdomStatus=response.status;if(response.message)toast(response.message);return response;}
    catch(error){toast(error.message||'Nie udało się potwierdzić operacji Królestwa.');return {ok:false,message:error.message};}
    finally {tradeMutationBusy=false;renderHUD();if(panel?.kind==='kingdom'&&dialog.open)renderPanel();}
  }
  const result=performScene(action,developmentModelContext(state));
  if(result?.ok&&action.type==='civilianRescueStart')openPanel('original-puzzle','signal-line');
  return result;
}
async function refreshKingdomFromServer() {
  if(!devCloud.local||tradeMutationBusy)return;
  settleActiveTick();tradeMutationBusy=true;
  try {const response=await kingdomServiceAction({cloud:devCloud,coordinator:devSync,getPayload:()=>JSON.stringify(worldPayload()),restore:restoreSyncedIsland});serverKingdomStatus=response.status;}
  catch(error){toast(error.message||'Nie udało się odświeżyć Królestwa.');}
  finally {tradeMutationBusy=false;renderHUD();if(panel?.kind==='kingdom'&&dialog.open)renderPanel();}
}
async function advanceDevelopmentTime(seconds) {
  if(!devCloud.local||!devTimeStatus?.canAdvance||tradeMutationBusy)return;
  settleActiveTick();if(!await save(true))return;tradeMutationBusy=true;
  try{const result=await devTimeController.advance(seconds);devTimeStatus=result;devTimeOffsetSeconds=Number(result.offsetSeconds)||0;Archipelago.advanceArchipelago(archipelago,simulationNow());lastTick=simulationNow();toast(`Przesunięto czas o ${durationText(result.advancedSeconds||0)}.`);}
  catch(error){toast(error.message||'Nie udało się przesunąć czasu.');}
  finally{tradeMutationBusy=false;await save(true);renderHUD();if(dialog.open)renderPanel();}
}
function refreshDevelopmentSpeedControls() {
  if (!devSpeedControls) return;
  const rate = devTimeStatus?.rate || 1;
  devSpeedControls.querySelector('[data-v32-speed-rate]').textContent = `×${rate}`;
  devSpeedControls.querySelector('[data-v32-speed-normal]').disabled = devSpeedBusy || rate === 1;
  devSpeedControls.querySelector('[data-v32-speed-fast]').disabled = devSpeedBusy || rate === 6;
  devSpeedControls.setAttribute('aria-busy', String(devSpeedBusy));
}
async function setDevelopmentSpeed(rate) {
  if (!devTimeStatus?.canSetRate || devSpeedBusy || tradeMutationBusy || ![1, 2, 6].includes(rate)) return;
  devSpeedBusy = true; refreshDevelopmentSpeedControls();
  const feedback = devSpeedControls.querySelector('[data-v32-speed-feedback]');
  feedback.textContent = '';
  try {
    settleActiveTick();
    if (!await save(true)) throw new Error(devSyncMessage());
    tradeMutationBusy = true;
    try {
      devTimeStatus = await devTimeController.setRate(rate);
      devTimeOffsetSeconds = Number(devTimeStatus.offsetSeconds) || 0;
    } finally { tradeMutationBusy = false; }
    settleActiveTick();
    if (!await save(true)) throw new Error(devSyncMessage());
  } catch (error) {
    // A response can be lost after the server changes rate. Adopt its current
    // clock before allowing another command; never guess an offset locally.
    try { devTimeStatus = await devTimeController.status(); }
    catch { if (devSync) devSync.pause('offline'); }
    feedback.textContent = error.message || 'Nie udało się potwierdzić tempa gry.';
  } finally {
    devSpeedBusy = false; refreshDevelopmentSpeedControls(); renderHUD();
    if (dialog.open) renderPanel();
  }
}
function mountDevelopmentSpeedControls() {
  if (!devTimeStatus?.canSetRate || devAccount?.uid !== 'dev-admin3') return;
  devSpeedControls = el('aside', { 'data-v32-speed-controls': '', 'data-i18n-ignore': '', 'aria-label': 'Tempo gry — admin3' },
    el('span', {}, 'DEV'),
    button('▶', () => void setDevelopmentSpeed(1), { 'data-v32-speed-normal': '', 'aria-label': 'Normalne tempo gry ×1', title: 'Normalny czas ×1' }),
    button('⏩', () => void setDevelopmentSpeed((devTimeStatus?.rate || 1) === 1 ? 2 : 6), { 'data-v32-speed-fast': '', 'aria-label': 'Przyspiesz grę do ×2, następnie ×6', title: 'Przyspiesz ×2 / ×6' }),
    el('strong', { 'data-v32-speed-rate': '', role: 'status' }),
    el('span', { 'data-v32-speed-feedback': '', role: 'alert' }));
  // Native modal dialogs make the rest of the document inert. Keep this small
  // testing control in the active modal so it also works in building menus.
  const attach = () => {
    const modals = [...document.querySelectorAll('dialog[open]')].filter(node => node.matches(':modal'));
    const parent = modals.at(-1) || document.body;
    if (devSpeedControls.parentNode !== parent) parent.append(devSpeedControls);
  };
  new MutationObserver(attach).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
  attach(); refreshDevelopmentSpeedControls();
}
function exitOriginalPuzzle() {
  if(panel?.kind!=='original-puzzle'||!Development.isDevelopment(state))return;
  const status=Development.OriginalPuzzles.originalPuzzleStatus(state,panel.id),attempt=status.attempt;
  if(attempt?.status==='active'){act(state,{type:'originalPuzzleExit',variant:panel.id,attemptId:attempt.id});void save(true);}
}

const nameOf = id => (Development.isDevelopment(state) && GOODS_NAMES[id]) || RESOURCES[id]?.name || ({ coins: 'Coins', wood: 'Wood', stone: 'Stone', food: 'Food', planks: 'Planks', grain: 'Grain', construction: 'Construction' }[id]) || id;
const language = () => state.settings.language === 'pl' ? 'pl' : 'en';
const count = value => I18n.formatNumber(Math.floor(value || 0), language());
const text = value => I18n.translate(String(value), language());
function localize(root = document.body) { I18n.translateDOM(root, language()); document.documentElement.lang = language(); }
const titleOf = id => (Development.isDevelopment(state) && DEVELOPMENT_NAMES[id]) || BUILDINGS[id]?.name || id;
const costText = cost => Object.entries(cost || {}).map(([id, value]) => `${text(nameOf(id))}: ${count(value)}`).join(' · ');
const button = (label, fn, attributes = {}) => el('button', { type: 'button', class: 'action', onclick: fn, ...attributes }, label);
const note = text => el('p', { class: 'notice' }, omitTaxInformation(text));
const card = (...children) => el('section', { class: 'info-card' }, ...children);

let lastServerActivityAt=-Infinity;
let communityClient = null;
function communityPanel(section = 'ranking') {
  if (!communityClient) {
    if (LOCAL_PREVIEW) communityClient = createLocalCommunityClient({ getRankingPoints: () => state.ranking?.score ?? 0, getPlayerName: () => islandDisplayName(state, language()) });
    else if (devAccount && devCloud.accountApiEnabled) communityClient = createCommunityClient({
      load: () => devCloud.requestGameService('/api/v1/community'),
      send: body => devCloud.requestGameService('/api/v1/community', body) });
  }
  if (!communityClient) return note(uiCopy('Community features require the authenticated server API. This environment has not activated it.', 'Społeczność wymaga uwierzytelnionego API serwera. To środowisko jeszcze go nie aktywowało.'));
  return createCommunityPanel({ client: communityClient, section, language: language(), onError: error => toast(error.message), onChanged: async () => { if (devAccount) await reloadConfirmedIsland(); renderHUD(); } });
}
function charityPanel() {
  if (!charityAdapter) {
    const epoch = worldAdoptionEpoch;
    const assertCurrent = () => { if (epoch !== worldAdoptionEpoch) throw new Error(uiCopy('Reopen the charity panel to use the current cloud state.', 'Otwórz ponownie Pomagam, aby użyć aktualnego stanu z chmury.')); };
    if (LOCAL_PREVIEW || Commerce.runtimeCapabilities().environment === 'preprod') charityAdapter = createCharityPreviewAdapter({ environment: Commerce.runtimeCapabilities().environment, getState: () => { assertCurrent(); return worldPayload(); }, beforeMutation: () => { assertCurrent(); if (!allowIslandMutation()) throw new Error(uiCopy('Cloud confirmation is required before helping.', 'Poczekaj na potwierdzenie chmury przed operacją Pomagam.')); }, onPersistSimulation: metadata => { assertCurrent(); archipelago.primary.charitySimulation = metadata; state.charitySimulation = metadata; },
      getWorld: id => { assertCurrent(); return Archipelago.worldFor(archipelago, id); }, onMutation: async () => { assertCurrent(); renderHUD(); if (!await save(true)) throw new Error(uiCopy('The cloud has not confirmed this operation. Reconnect before continuing.', 'Chmura nie potwierdziła tej operacji. Przywróć połączenie, zanim przejdziesz dalej.')); } });
    else if (devAccount && devCloud.accountApiEnabled) charityAdapter = { mode: devCloud.local ? 'simulation' : 'real',
      status: () => devCloud.requestGameService('/api/v1/charity'),
      donate: body => devCloud.requestGameService('/api/v1/charity', { ...body, command: 'donate' }),
      claimReward: body => devCloud.requestGameService('/api/v1/charity', { ...body, command: 'claim' }) };
  }
  return createCharityPanel({ adapter: charityAdapter, islandId: archipelago.activeIslandId, language: language(),
    onChanged: async () => { if (devAccount && (devCloud.local || charityAdapter?.mode !== 'simulation')) await reloadConfirmedIsland(); renderHUD(); } });
}
const smoothSceneActions = new Set(['theatreMove', 'theatrePlace', 'theatreRemove', 'theatreRestyle', 'theatreSetAtmosphere', 'theatreSaveLayout', 'theatreLoadLayout', 'theatreRestoreLayout', 'theatreDeleteLayout', 'expeditionMiniGameInput', 'expeditionMiniGameReveal', 'originalPuzzleInput']);
function smoothSceneAction(action) {
  return smoothSceneActions.has(action?.type) || typeof action?.type === 'string' && action.type.startsWith('adventure') && action.type !== 'adventureBridgeExtra';
}
function act(...args) {
  if (startupPreparing || startupReplayCancelled) return {ok:false,message:'Poczekaj na zakończenie wczytywania wyspy.'};
  if (tradeMutationBusy || (shipMutationPreparing || uncertainShipPurchase) && !['userActivity', 'heartbeat'].includes(args[1]?.type)) return { ok: false, message: uiCopy('Wait for this operation to be confirmed.', 'Poczekaj na potwierdzenie tej operacji.') };
  if (devSync && (!devSync.writable || devSync.saving && !smoothSceneAction(args[1]))) return {ok:false,message:'Cloud confirmation is required before another action.'};
  if (devTimeStatus?.canSetRate) args[2] = simulationNow();
  if (Development.isDevelopment(args[0])) args[3] = developmentModelContext(args[0], args[3]);
  const result=modelAct(...args);
  if (result.ok && args[1]?.type === 'userActivity' && devAccount && devCloud.recordSessionActivity?.() === false) {
    finishDevSignout(); return { ok: false, message: 'Your session expired. Sign in again.' };
  }
  if(result.ok && args[1]?.type==='userActivity' && devAccount && typeof devCloud.recordActivity==='function' && Date.now()-lastServerActivityAt>=60000){
    lastServerActivityAt=Date.now();
    void devCloud.recordActivity().catch(error=>{if(devSync)devSync.pause(error?.code||'offline');});
  }
  return result;
}
function save(immediate=false, { allowShipPreparation = false } = {}) {
  if (startupPreparing || startupReplayCancelled) return Promise.resolve(false);
  if (tradeMutationBusy || uncertainShipPurchase || shipMutationPreparing && !allowShipPreparation) return Promise.resolve(false);
  if (devSigningOut || !devSync) return Promise.resolve(!devSigningOut);
  if (!devSync.queue(JSON.stringify(worldPayload()))) return Promise.resolve(false);
  return immediate ? devSync.flush() : Promise.resolve(true);
}
function restoreSyncedIsland(payload, metadata = {}) {
  const liveActivities = /^kingdom(?:-|$)/.test(metadata.reason||'') ? captureLiveDevelopmentActivities() : null;
  // A retry adopts either the server-confirmed pending write or a newer remote
  // version. Never replace an unreachable island with a fresh starter.
  miniController?.dispose(); miniController = null;
  readWorldPayload(JSON.parse(payload));
  if(liveActivities)restoreLiveDevelopmentActivities(liveActivities);
  lastTick = simulationNow();
  let protectedInterruption = false;
  if (!document.hidden && document.hasFocus() && metadata.reason === 'recovered') {
    for (const [id, snapshot] of foregroundInterruptions) {
      if (!archipelago.worlds[id]) continue;
      const result = applyInterruption(archipelago.worlds[id], snapshot, lastTick, metadata);
      protectedInterruption = result.ok && result.seconds > 0 && Object.values(result.compensated || {}).some(Boolean) || protectedInterruption;
    }
  }
  foregroundInterruptions.clear();
  if (!devCloudUiReady) return;
  // Recovery is still locked while this callback runs. Resume interface
  // commands only after the coordinator has published its recovered status.
  queueMicrotask(() => {
    if (devSync && !devSync.writable) return;
    const run = state.adventures?.active, pending = pendingJourneySuspension;
    const shouldSuspend = metadata.reason === 'recovered' && pending && pending.islandId === state.islandId && pending.id === run?.id && pending.seed === run.seed;
    pendingJourneySuspension = null;
    if (shouldSuspend) act(state, { type: 'adventureSuspend' });
    if (protectedInterruption || shouldSuspend) void save(true);
    if (State.onboardingStatus(state).pending) {
      const status = State.onboardingStatus(state);
      if (onboardingFlow?.active) void onboardingFlow.update({ ...status, islandName: state.islandName, language: language() });
      else {
        tutorialReady = false; worldExperienceReady = false;
        if (dialog.open) closePanel(true);
        void beginOnboarding();
      }
    } else if (onboardingFlow?.active) {
      onboardingFlow.destroy(); onboardingFlow = null;
      beginWorldExperience();
      // A write can reach the cloud while its acknowledgement is lost. Once
      // recovery confirms that the user paused the introduction, explain how
      // to return just as after an immediately acknowledged X click.
      if (state.learning?.tour?.paused) showTutorialExitReminder({ language: language(), firstIntroduction: true });
    }
    if (replayTour?.active && !state.learning?.tour?.active) {
      replayTour.destroy(); replayTour = null;
      if (state.learning?.tour?.paused) showTutorialExitReminder({ language: language(), firstIntroduction: false });
    } else if (replayTour?.active) {
      void replayTour.update({ stage: 'tour', index: state.learning.tour.index, language: language(), islandName: state.islandName });
    }
    if (panel?.kind === 'puzzle') {
      const run = expeditionSession();
      if (!run || !['active', 'decision'].includes(run.status)) { closePanel(true); puzzle = null; }
    }
    renderHUD();
    if (panel && dialog.open) renderPanel();
  });
}
async function reloadConfirmedIsland() {
  if (!devSync) throw new Error(uiCopy('Cloud sign-in is required.', 'Wymagane jest logowanie do chmury.'));
  const payload = await devSync.reloadCloud();
  restoreSyncedIsland(payload);
  await Promise.resolve();
  return state;
}

function toast(message) {
  toastElement.textContent = text(omitTaxInformation(message) || 'Island updated.');
  toastElement.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastElement.hidden = true; }, 3500);
}
function refreshLearningFeedback() {
  if (!PRACTICAL_TUTORIAL_ENABLED) return;
  if (!learningFeedback) learningFeedback = createLearningFeedback({
    getState: () => state, getLanguage: language,
    isEnabled: () => practicalGuidanceRequested && tutorialReady && !state.tutorial?.autoOpenDisabled && !state.learning?.practical?.reviewActive && !replayTour?.active,
    canShow: () => !State.onboardingStatus(state).pending && !onboardingFlow?.active && !replayTour?.active && !expeditionSession() && !tutorialCelebration && !Progression.tutorialRows(state).some(row => row.canClaim || row.pendingDecision) && !taskCelebration?.open && !taskAcceptanceDialog?.open && !confirmationDialog?.open,
    getTarget: kind => {
      if (kind === 'lighthouse') return document.getElementById('hit-world-lighthouse');
      const id = kind === 'level' ? 'level' : 'happiness';
      return [document.querySelector(`[data-mobile-hud="${id}"]`), document.getElementById(`hit-${id}`)].find(node => node?.getClientRects().length);
    },
    onReveal: async event => {
      if (dialog.open) closePanel(true);
      clearTutorialGuidance(true);
      if (event.kind === 'lighthouse' && !(state.lighthouseRemaining > 0)) {
        window.dispatchEvent(new CustomEvent('island-tour-focus', { detail: { region: buildingRegions.lighthouse } }));
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }
      return true;
    },
    onChange: () => queueMicrotask(() => refreshTutorialExperience())
  });
  learningFeedback.observe(state); void learningFeedback.refresh();
}
function showPendingConstruction(row) {
  const id = row?.route || row?.building;
  if (!BUILDINGS[id]) return;
  const project = state.buildings[id].construction || state.buildings[id].premiumService;
  if (!project) { openPanel('building', id); return; }
  document.getElementById('tutorial-construction-status')?.remove();
  const popup = createFlowDialog('tutorial-construction-status', uiCopy(`Upgrading ${titleOf(id)}`, `Trwa rozbudowa: ${text(titleOf(id))}`), el('p', { 'data-pending-construction-text': '', 'data-i18n-ignore': '' }));
  popup.dataset.pendingConstruction = id;
  const close = () => { popup.close(); popup.remove(); };
  popup.querySelector('.flow-body').append(button('Understood', close));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); });
  refreshPendingConstruction(); localize(popup); popup.showModal();
}
function refreshPendingConstruction() {
  const popup = document.getElementById('tutorial-construction-status'); if (!popup) return;
  const id = popup.dataset.pendingConstruction;
  const project = state.buildings[id]?.construction || state.buildings[id]?.premiumService;
  if (!project) { popup.close(); popup.remove(); return; }
  const estimate = scheduledConstructionEstimate(id, project);
  const remaining = project.stage === 'building' ? project.buildRemaining : estimate?.completionTotal ?? estimate?.total;
  const timing = Number.isFinite(remaining) ? uiCopy(`The upgrade will finish in ${durationText(remaining)}. `, `Rozbudowa zakończy się za ${durationText(remaining)}. `) : uiCopy('The building is waiting for deliveries. ', 'Budynek czeka na dostawy. ');
  const stage = project.stage === 'building' ? uiCopy('All materials are here and building work is in progress. ', 'Materiały są już na miejscu. Trwają prace budowlane. ') : uiCopy('The remaining time includes material deliveries and construction. ', 'Pozostały czas obejmuje dostarczenie materiałów i budowę. ');
  popup.querySelector('[data-pending-construction-text]').textContent = timing + stage + uiCopy('Wait for completion. You can continue looking after the island.', 'Zaczekaj na ukończenie prac. W tym czasie możesz dalej zajmować się wyspą.');
}
function showConstructionReduction(savedSeconds, projectOrder) {
  const seconds = Math.max(0, Math.round(savedSeconds));
  const remaining = state.constructionProjects.find(project => project.order === projectOrder)?.buildRemaining || 0;
  const message = approvedCopy('constructionShortened', language(), { minutes: Math.floor(seconds / 60), seconds: seconds % 60, time: durationText(remaining) });
  const popup = createFlowDialog('construction-reduction', 'Construction shortened', el('p', { 'data-construction-reduction': '', 'data-i18n-ignore': '' }, message));
  const close = () => { popup.close(); popup.remove(); };
  popup.querySelector('.flow-body').append(button('Understood', close, { 'data-close-construction-reduction': '' }));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal();
}
function refreshStarterConstructionGuide() {
  if (!practicalGuidanceRequested || !pendingStarterConstructionGuide || tutorialCelebration || document.querySelector('.island-flow-dialog[open]')) return;
  const project = pendingStarterConstructionGuide; pendingStarterConstructionGuide = null;
  const estimate = scheduledConstructionEstimate('townhall', project);
  const transport = estimate?.transport ?? estimate?.transportRemaining ?? estimate?.delivery ?? estimate?.total;
  const building = estimate?.construction ?? estimate?.building ?? estimate?.buildRemaining;
  const transportText = Number.isFinite(transport) ? durationText(transport) : uiCopy('according to the current delivery estimate', 'według aktualnej estymaty dostaw');
  const buildingText = Number.isFinite(building) ? durationText(building) : uiCopy('according to the actual material delivery time', 'według rzeczywistego czasu dostarczenia materiałów');
  const description = uiCopy(`The Town Hall upgrade needs material deliveries (${transportText}) and building work (${buildingText}). In the next steps you will learn how to speed up both stages with game coins.`, `Rozbudowa Ratusza wymaga transportu materiałów (${transportText}) oraz budowania (${buildingText}). W następnych krokach pokażemy Ci, jak przyspieszyć oba etapy za monety z gry.`);
  const popup = createFlowDialog('starter-construction-guide', uiCopy('How an upgrade works', 'Jak przebiega rozbudowa'), el('p', { 'data-starter-construction-guide': '', 'data-i18n-ignore': '' }, description));
  const close = () => { popup.close(); popup.remove(); refreshTutorialExperience(); };
  popup.querySelector('.flow-body').append(button(uiCopy('Show me how', 'Pokaż mi, jak to zrobić'), close, { 'data-start-acceleration-guide': '' }));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal();
}
function perform(action, context = {}) {
  // Settle elapsed wall-clock time before changing an assignment or spending goods.
  settleActiveTick();
  const focused = dialog.contains(document.activeElement) ? document.activeElement : null;
  const focusPriority = focused?.dataset.priorityResource;
  const focusWarehousePriority = focused?.dataset.warehousePriority;
  const focusPriorityDirection = focused?.dataset.priorityDirection;
  const focusLabel = focused?.textContent;
  const focusWorker = focused?.dataset.workerBuilding;
  const focusWorkerAction = focused?.dataset.workerAction;
  const focusWorkerDelta = focused?.dataset.workerDelta;
  const previousRoad = Leisure.roadSummary?.(state)?.level || 0;
  const previousAchievements = new Set((state.taskAchievements || []).map(item => item.id));
  const warehouseCrewBefore = action.type === 'assign' && action.building === 'warehouse' && action.delta < 0 ? state.residents.filter(person => person.workplace === 'warehouse' && !person.pendingRelease).map(person => person.id) : [];
  if (['expeditionStart', 'expeditionContinue'].includes(action.type)) { miniController?.dispose(); miniController = null; }
  const beforeLearning = PRACTICAL_TUTORIAL_ENABLED ? captureLearningFeedback(state) : null;
  const result = act(state, action, simulationNow(), context);
  lastPerformedResult = result;
  learningFeedback?.recordAction(action, beforeLearning, state, result);
  if (PRACTICAL_TUTORIAL_ENABLED && result.ok && result.project && action.building === 'townhall' && result.project.targetLevel === 2 && state.tutorial?.curriculum >= 6) pendingStarterConstructionGuide = result.project;
  if (result.ok && action.type === 'dismissTutorial' && !Progression.tutorialStatus(state).finished) {
    act(state, { type: 'learningUpdate', patch: { adsNotBeforeActiveSeconds: (state.engagementSchedule?.activeSeconds || 0) + 3600 } });
  }
  panelNotice = omitTaxInformation(result.message);
  if (result.ok) { if (action.type === 'setting' && action.key === 'language') { try { localStorage.setItem('harborlight-language', state.settings.language); } catch {} } void save(!smoothSceneAction(action)); renderHUD(); }
  toast(result.message);
  if (panel && dialog.open && !action.type.startsWith('theatre') && !action.type.startsWith('adventure') && !action.type.startsWith('originalPuzzle')) {
    renderPanel();
    const target = focusWarehousePriority ? dialog.querySelector(`[data-warehouse-priority="${focusWarehousePriority}"]`) : focusPriority ? dialog.querySelector(`[data-priority-resource="${focusPriority}"][data-priority-direction="${focusPriorityDirection}"]`) : focusWorker ? dialog.querySelector(`[data-worker-building="${focusWorker}"][${focusWorkerAction ? `data-worker-action="${focusWorkerAction}"` : `data-worker-delta="${focusWorkerDelta}"`}]`) : [...dialog.querySelectorAll('button,input')].find(node => node.textContent === focusLabel && !node.disabled);
    (target && !target.disabled ? target : dialog.querySelector('.dialog-close'))?.focus({ preventScroll: true });
  }
  if (result.ok) {
    const achievement = (state.taskAchievements || []).find(item => !previousAchievements.has(item.id));
    if (achievement) showTaskCelebration(achievement);
    if (warehouseCrewBefore.length) showWarehouseRecall(warehouseCrewBefore);
    if (action.type === 'premiumAccelerate' && Number.isFinite(result.savedSeconds)) showConstructionReduction(result.savedSeconds, action.project);
    if (action.type === 'upgradeRoad') showRoadSuccess((Leisure.roadSummary?.(state)?.level || 0) > previousRoad);
  }
  return result.ok;
}
document.body.append(button('Island menu', () => openPanel('menu'), { class: 'mobile-island-menu', 'aria-label': 'Open island menu' }), button('Tasks', () => openPanel('tasks'), { class: 'mobile-activities', 'aria-label': 'Open Lighthouse tasks' }));

const originalBuildingRegions = {
  theatre: Development.isDevelopment(state) ? [634, 360, 112, 66] : [1080, 450, 104, 112],
  lighthouse: [1246, 64, 90, 134], house: [486, 195, 105, 95], farm: [137, 304, 260, 116],
  sawmill: [329, 501, 189, 157], quarry: [1041, 282, 186, 188], dock: [234, 625, 482, 119],
  warehouse: [412, 406, 133, 116], lumber: [604, 111, 120, 137], windmill: [224, 206, 105, 117],
  townhall: [714, 126, 161, 155], chapel: [536, 273, 117, 116], market: Development.isDevelopment(state) ? [747, 345, 80, 67] : [634, 331, 138, 98],
};
const buildingRegions = Development.isDevelopment(state)
  ? Object.fromEntries(Object.entries(originalBuildingRegions).map(([id, region]) => [id, mapRegionFor(id, region)]))
  : originalBuildingRegions;
function buildingRegionFor(id) {
  const native = DEVELOPMENT_BUILDINGS[id];
  const fallback = buildingRegions[id] || (native ? [native.x, native.y, native.width, native.height] : [650, 350, 200, 180]);
  return Development.isDevelopment(state) ? mapRegionFor(id, fallback) : fallback;
}
function hotspot(id, label, region, fn, extraClass = '') {
  const [x, y, width, height] = region;
  const node = button('', fn, { id: `hit-${id}`, class: `island-hotspot ${extraClass}`, 'aria-label': label, 'data-label': label,
    style: { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` } });
  layer.append(node);
  return node;
}
hotspot('home', 'HARBORLIGHT — island overview', [12, 8, 327, 72], () => openPanel('home'));
hotspot('settings', 'Settings', [350, 17, 52, 52], () => openPanel('settings'));
for (const [id, label, region] of [
  ['coins', 'Coins — trade', [469, 8, 115, 49]], ['wood', 'Wood — stock', [587, 8, 111, 49]],
  ['stone', 'Stone — stock', [700, 8, 108, 49]], ['food', 'Food — stock', [811, 8, 112, 49]],
]) hotspot(`resource-${id}`, label, region, () => openPanel('resources', id));
hotspot('population', 'Residents and worker assignments', [925, 8, 130, 49], () => openPanel('residents'));
hotspot('clock', 'Island day and time', [1363, 7, 131, 49], () => openPanel('time'));
hotspot('menu', 'Game menu', [1623, 7, 43, 50], () => openPanel('menu'));
hotspot('objective-title', 'Main objective — develop your island', [1405, 76, 260, 65], () => openPanel('objective'));
hotspot('objective-repair', 'Build the lighthouse', [1412, 143, 245, 31], () => openPanel('building', 'lighthouse'));
hotspot('objective-wood', 'Lighthouse wood requirements', [1412, 175, 245, 28], () => openPanel('objective'));
hotspot('objective-stone', 'Lighthouse stone requirements', [1412, 204, 245, 29], () => openPanel('objective'));
hotspot('expedition-preview', 'Misty Isles — expedition details', [1411, 265, 250, 148], () => openPanel('expeditions'));
hotspot('expedition-start', 'Choose an expedition', [1429, 419, 220, 34], () => openPanel('expeditions'));
for (const [id, region] of Object.entries(buildingRegions)) {
  const worldButton = hotspot(`world-${id}`, `${titleOf(id)} — details`, region, () => {
    if (placement) {
      if (placement !== id) { toast(`Select the highlighted location: ${titleOf(placement)}.`); return; }
      const type = state.buildings[id].level ? 'upgrade' : 'build';
      cancelPlacement();
      if (perform({ type, building: id })) openPanel('building', id);
    } else openPanel(id === 'theatre' ? 'theatre' : 'building', id);
  }, 'world-hotspot');
  const footprint = Development.isDevelopment(state) && mapFootprintFor(id);
  if (footprint) {
    worldButton.style.pointerEvents = 'none';
    worldButton.append(el('span', { class: 'map-hitshape', 'aria-hidden': 'true',
      style: { position: 'absolute', inset: '0', display: 'block', pointerEvents: 'auto', clipPath: footprint } }));
  }
}
// The tour points at the upper quay. The real Harbor hit area still includes
// the lower pier; its explanation must not highlight the category navigation.
createMapBuildingLabels();
layer.append(el('span', { id: 'tour-port-region', 'aria-hidden': 'true',
  style: { position: 'absolute', left: '234px', top: '625px', width: Development.isDevelopment(state) ? '298px' : '482px', height: '70px', pointerEvents: 'none' } }));
hotspot('boat', 'Ship — harbor trade', [215, 635, 219, 137], () => openPanel('trade'));
const dockCategories = [['administration', 'Administration'], ['economy', 'Economy'], ['resources', 'Resources'], ['decorations', 'Decorations'], ['paths', 'Paths']];
const dockTabs = el('nav', { class: 'dock-tabs', 'aria-label': 'Island building and resource dock' },
  ...dockCategories.map(([id, label]) => button(label, () => setDockCategory(id), { id: `hit-category-${id}`, class: 'dock-tab', 'data-dock-category': id, 'aria-pressed': false })));
layer.append(dockTabs);
const BUILDING_DOCK_ORDER = ['townhall', 'house', 'farm', 'windmill', 'quarry', 'lumber', 'sawmill', 'warehouse', 'market', 'dock', 'chapel', 'lighthouse', ...(Development.isDevelopment(state) ? Object.keys(DEVELOPMENT_BUILDINGS) : [])];
const BUILDING_DOCK_GROUPS = {
  administration: ['townhall', 'house', 'warehouse', 'market', 'dock', 'chapel', 'lighthouse', ...(Development.isDevelopment(state)?['academy','barracks']:[])],
  economy: ['farm', 'windmill', 'quarry', 'lumber', 'sawmill', ...(Development.isDevelopment(state)?['bakery','dairy','slaughterhouse','fisher','leatherworks']:[])]
};
const buildingDock = el('nav', { class: 'building-dock-cards', 'aria-label': 'Buildings', 'data-building-dock': '' });
for (const id of BUILDING_DOCK_ORDER) {
  if (DEVELOPMENT_BUILDINGS[id]) {
    const control=button('',()=>openPanel('building',id),{id:`hit-dock-${id}`,class:'building-dock-card','data-dock-building':id,'aria-label':titleOf(id),title:buildingMenuCopy(id,language(),state)});
    control.append(el('small',{class:'building-dock-level','data-dock-level':id},`Lv. ${state.buildings[id]?.level||0}`),developmentBuildingArt(id,state.buildings[id]?.level),el('span',{class:'building-dock-name'},titleOf(id)));
    if(WORKPLACE_IDS.includes(id))control.append(el('span',{class:'building-dock-workers','data-dock-workers':id}));
    buildingDock.append(control);continue;
  }
  const [x,y,w,h] = buildingRegions[id];
  const frameWidth = 124, frameHeight = 84;
  const scale = Math.max(frameWidth / w, frameHeight / h);
  const offsetX = x * scale + (w * scale - frameWidth) / 2;
  const offsetY = y * scale + (h * scale - frameHeight) * (id === 'lighthouse' ? .2 : .5);
  const picture = Development.isDevelopment(state) ? buildingArtwork(id,{level:state.buildings[id]?.level}) : el('span', { class: 'building-dock-picture', 'aria-hidden': 'true', style: { backgroundImage: 'url("assets/harborlight-v1-approved.png")', backgroundSize: `${1672 * scale}px ${941 * scale}px`, backgroundPosition: `${-offsetX}px ${-offsetY}px`, width: `${frameWidth}px`, height: `${frameHeight}px` } });
  const control = button('', () => openPanel('building', id), { id: `hit-dock-${id}`, class: 'building-dock-card', 'data-dock-building': id, 'aria-label': `${titleOf(id)} — construction and upgrades`, title:buildingMenuCopy(id,language(),state) });
  control.append(el('small', { class: 'building-dock-level', 'data-dock-level': id }, `Lv. ${state.buildings[id].level}`), picture, el('span', { class: 'building-dock-name' }, titleOf(id)));
  if (WORKPLACE_IDS.includes(id)) control.append(el('span', { class: 'building-dock-workers', 'data-dock-workers': id }));
  buildingDock.append(control);
}
layer.append(buildingDock);
const resourceIllustrations = {
  wood: '<path d="M15 57L58 33L83 46L40 72Z" fill="#76502e"/><path d="M16 50L58 26L83 39L41 64Z" fill="#b48045"/><path d="M17 45L58 21L83 34L42 59Z" fill="#d4a064"/><ellipse cx="31" cy="54" rx="13" ry="9" transform="rotate(29 31 54)" fill="#eed2a0" stroke="#815832" stroke-width="2"/><ellipse cx="31" cy="54" rx="7" ry="4" transform="rotate(29 31 54)" fill="none" stroke="#b38850"/><path d="M43 38L66 24M48 45L74 30M43 52L71 37" stroke="#80562e" stroke-width="2"/>',
  planks: '<path d="M13 56L61 26L86 39L38 70Z" fill="#9a6536"/><path d="M13 48L61 18L86 31L38 62Z" fill="#dfb278" stroke="#83572f" stroke-width="2"/><path d="M13 41L61 11L86 24L38 55Z" fill="#e8c28d" stroke="#976a3a" stroke-width="2"/><path d="M26 40L65 17M37 47L76 23M27 54L58 35M39 61L71 42" stroke="#b98850" stroke-width="2"/>',
  stone: '<path d="M12 56L20 31L42 23L60 36L51 62L28 71Z" fill="#819aaa" stroke="#405e70" stroke-width="2"/><path d="M20 31L42 23L40 47L12 56Z" fill="#c5d3d9"/><path d="M40 47L60 36L51 62L28 71Z" fill="#708a9a"/><path d="M52 52L62 31L78 30L89 49L78 66L59 68Z" fill="#9eb3bd" stroke="#526c7b" stroke-width="2"/><path d="M62 31L78 30L72 46L52 52Z" fill="#d3dce0"/>',
  grain: '<path d="M34 72L43 13M47 74L62 18M39 70L25 22" stroke="#b29245" stroke-width="4" stroke-linecap="round"/><g fill="#efd17b" stroke="#b48635" stroke-width="1.4"><ellipse cx="37" cy="24" rx="5" ry="10" transform="rotate(-27 37 24)"/><ellipse cx="47" cy="33" rx="5" ry="10" transform="rotate(35 47 33)"/><ellipse cx="33" cy="42" rx="5" ry="10" transform="rotate(-32 33 42)"/><ellipse cx="44" cy="51" rx="5" ry="10" transform="rotate(35 44 51)"/><ellipse cx="58" cy="30" rx="5" ry="10" transform="rotate(-20 58 30)"/><ellipse cx="66" cy="43" rx="5" ry="10" transform="rotate(36 66 43)"/><ellipse cx="22" cy="37" rx="5" ry="10" transform="rotate(-38 22 37)"/><ellipse cx="31" cy="52" rx="5" ry="10" transform="rotate(10 31 52)"/></g>',
  food: '<ellipse cx="49" cy="62" rx="36" ry="9" fill="#6a492a"/><path d="M14 54Q15 28 43 26Q72 19 85 46L82 60Q51 77 17 63Z" fill="#bd7839" stroke="#80502a" stroke-width="2"/><path d="M15 51Q24 25 49 25Q73 23 84 46Q53 62 15 51Z" fill="#e5b86d"/><path d="M31 32L36 47M46 28L51 43M62 29L67 41" stroke="#fcdf9c" stroke-width="5" stroke-linecap="round"/>',
  coins: '<g stroke="#986b24" stroke-width="2"><ellipse cx="33" cy="62" rx="20" ry="10" fill="#c18a2d"/><ellipse cx="33" cy="56" rx="20" ry="10" fill="#efd076"/><ellipse cx="64" cy="54" rx="20" ry="10" fill="#bd842b"/><ellipse cx="64" cy="48" rx="20" ry="10" fill="#f4d782"/><ellipse cx="44" cy="44" rx="20" ry="10" fill="#c58f32"/><ellipse cx="44" cy="38" rx="20" ry="10" fill="#f8dd8e"/></g><circle cx="65" cy="27" r="17" fill="#e8bd53" stroke="#987026" stroke-width="2"/><circle cx="65" cy="27" r="12" fill="none" stroke="#fff0aa" stroke-width="2"/><path d="M65 18V36M60 21Q71 18 70 25Q69 29 60 27Q58 34 70 33" fill="none" stroke="#a67420" stroke-width="2"/>'
};
const resourceProductionBuildings = { wood: 'lumber', planks: 'sawmill', stone: 'quarry', grain: 'farm', food: 'windmill', ...(Development.isDevelopment(state)?{vegetables:'farm',livestock:'farm',rawMilk:'farm',sourMilk:'farm',flour:'windmill',bread:'bakery',cake:'bakery',pasteurizedMilk:'dairy',meat:'slaughterhouse',leather:'slaughterhouse',fish:'fisher',smokedFish:'fisher',fishPreserves:'fisher',cheese:'farm',civilianClothes:'leatherworks',militaryClothes:'leatherworks',professorRobes:'leatherworks'}:{}) };
function displayedLocalStock(resource,producer=resourceProductionBuildings[resource]) { return Development.isDevelopment(state) ? Number(Development.Provisions.localStorageStatus(state,producer).stock[resource]||0) : Number(state.buildings[producer]?.ready||0); }
const resourceDock = el('div', { class: 'resource-dock-cards', 'data-resource-dock': '', hidden: true, 'aria-label': 'Resource production buildings' });
function appendResourceDockCard(id) {
  if (resourceDock.querySelector(`[data-dock-resource="${id}"]`)) return null;
  const picture = Development.isDevelopment(state) ? resourceGraphic(id, { label: nameOf(id) }) : svgNode('svg', { viewBox: '0 0 100 82', class: 'resource-dock-illustration', role: 'img', 'aria-label': nameOf(id) });
  if (!Development.isDevelopment(state)) picture.innerHTML = '<ellipse cx="50" cy="71" rx="39" ry="7" fill="#031826" opacity=".35"/>' + (resourceIllustrations[id] || `<path d="M22 29 50 15 78 29V61L50 74 22 61Z" fill="#d9ba75"/><path d="m22 29 28 14 28-14M50 43v31" fill="none" stroke="#8b703b" stroke-width="3"/>`);
  const control = button('', () => openPanel('building', resourceProductionBuildings[id]), { class: 'resource-dock-card', 'data-dock-resource': id, 'aria-label': `${nameOf(id)} — ${titleOf(resourceProductionBuildings[id])}` });
  const producer = resourceProductionBuildings[id];
  control.replaceChildren(
    el('small', { class: 'resource-dock-active', 'data-dock-active': id, title: 'Residents currently producing at this building', 'aria-label': 'Active workers' }, count(workingProducerCount(producer))),
    picture, el('span', { class: 'resource-dock-name' }, nameOf(id)),
    el('span', { class: 'resource-dock-staffing', 'data-dock-staffing': id, 'data-dock-stock': id, 'aria-label': 'Local stock / central warehouse stock (all goods in transit)' }, el('span', { 'data-dock-local': id }, count(displayedLocalStock(id,producer))), ' / ', el('span', { 'data-dock-central': id }, count(state.resources[id])), ' (', el('span', { 'data-dock-transit': id }, '0'), ')'), el('span', { class: 'resource-dock-trend', 'data-resource-trend': id, title: 'Current hourly balance' }, '→ 0 units/h'));
  resourceDock.append(control);
  return control;
}
for (const id of Object.keys(resourceProductionBuildings)) {
  if(Development.isDevelopment(state)&&id==='food'&&!state.resources.food)continue;
  appendResourceDockCard(id);
}
layer.append(resourceDock);
let activeDockCategory = 'administration';
let leisureDockSignature = '';
const leisureDock = el('div', { class: 'resource-dock-cards leisure-dock-cards', 'data-leisure-dock': '', hidden: true, 'aria-label': 'Island attractions and paths' });
layer.append(leisureDock);
function setDockCategory(id, { recordVisit = true } = {}) {
  if (!dockCategories.some(([category]) => category === id)) return;
  activeDockCategory = id;
  if (PRACTICAL_TUTORIAL_ENABLED && practicalGuidanceRequested && tutorialReady && recordVisit) { act(state, { type: 'tutorialVisit', subject: id }); save(); }
  resourceDock.hidden = id !== 'resources';
  leisureDock.hidden = !['decorations', 'paths'].includes(id);
  const group = BUILDING_DOCK_GROUPS[id];
  buildingDock.hidden = !group;
  if (group) {
    buildingDock.dataset.buildingDock = id;
    buildingDock.style.gridTemplateColumns = `repeat(${group.length}, minmax(0, 1fr))`;
    buildingDock.setAttribute('aria-label', dockCategories.find(([category]) => category === id)[1]);
    for (const control of buildingDock.children) control.hidden = !group.includes(control.dataset.dockBuilding);
  }
  for (const [category, label] of dockCategories) {
    const node = document.getElementById(`hit-category-${category}`);
    node.textContent = label;
    node.classList.toggle('is-selected', category === id);
    node.setAttribute('aria-pressed', String(category === id));
  }
  renderLeisureDock(true);
  renderMobileDock(true);
  localize();
  if (tutorialReady) refreshTutorialExperience();
}
function renderLeisureDock(force = false) {
  if (leisureDock.hidden) return;
  const offers = activeDockCategory === 'decorations' ? Leisure.leisureOffers(state) : Leisure.roadSummary(state).levels;
  const signature = JSON.stringify([activeDockCategory, offers.map(offer => ({ ...offer, remaining: undefined, nextReset: undefined })), state.resources.coins, state.resources.stone]);
  if (!force && signature === leisureDockSignature) return;
  leisureDockSignature = signature;
  leisureDock.dataset.leisureDock = activeDockCategory;
  if (activeDockCategory === 'decorations') {
    leisureDock.replaceChildren(...offers.map(offer => {
      const image = attractionIllustration(offer);
      const control = button('', () => perform({ type: 'buyAttraction', id: offer.id }), {
        class: 'resource-dock-card attraction-dock-card', 'data-attraction': offer.id, 'data-buy-attraction': offer.id,
        disabled: !offer.available || state.resources.coins < offer.price,
        'aria-label': `${offer.name}: ${offer.price} coins, +${Math.ceil(offer.amount)} happiness for ${offer.residentCount} ${offer.residentCount === 1 ? 'resident' : 'residents'} for 6 hours`,
        title: offer.activeRemaining > 0 ? `Another attraction is active. Available in ${durationText(offer.activeRemaining)}.` : offer.reason || (offer.multiplier === 0 ? `Full benefit returns in ${durationText(offer.nextReset)}` : `+${Math.ceil(offer.amount)} pp for ${offer.residentCount} ${offer.residentCount === 1 ? 'resident' : 'residents'} · 6 h. Offers refresh in ${durationText(state.leisure.rotationRemaining)}`)
      });
      control.replaceChildren(image, el('span', { class: 'resource-dock-name' }, offer.name),
        el('span', { class: 'attraction-effect', 'data-attraction-effect': offer.id }, `+${Math.ceil(offer.amount)} pp · ${offer.residentCount} ${offer.residentCount === 1 ? 'resident' : 'residents'} · 6 h`),
        el('span', { class: 'attraction-price', 'data-attraction-price': offer.id }, `${count(offer.price)} coins`),
        el('span', { class: 'attraction-status', 'data-attraction-status': offer.id }, offer.activeRemaining > 0 ? `Available in ${durationText(offer.activeRemaining)}` : `${offer.sharePercent}% of population`));
      return control;
    }));
  } else {
    const summary = Leisure.roadSummary(state);
    leisureDock.replaceChildren(...offers.map(tier => {
      const control = button('', () => perform({ type: 'upgradeRoad', level: tier.level }), {
        class: `resource-dock-card path-dock-card${tier.complete ? ' is-complete' : ''}`, 'data-road-level': tier.level, 'data-upgrade-road': tier.level,
        disabled: !tier.unlocked || tier.complete || state.resources.stone < 100,
        'aria-label': `Paths level ${tier.level}: ${tier.count} of 100 sections. Upgrade one section for 100 Stone`,
        title: !tier.unlocked ? `Finish all 100 sections of level ${tier.level - 1} first.` : tier.complete ? 'All 100 sections completed.' : 'Upgrade one section instantly for 100 Stone from central storage.'
      });
      control.replaceChildren(pathIllustration(tier.level), el('span', { class: 'resource-dock-name' }, `Level ${tier.level}`),
        el('span', { class: 'path-progress', 'data-road-progress': tier.level }, `${tier.count} / 100`),
        el('span', { class: 'path-bonus' }, `+${tier.level * 10}% speed${tier.level >= 3 ? ` · +${(tier.level - 2) * 10}% load` : ''}`),
        el('span', { class: 'path-price' }, tier.complete ? 'Complete' : tier.unlocked ? '100 Stone' : 'Locked'));
      return control;
    }));
    leisureDock.setAttribute('aria-label', `Paths: level ${summary.level}, +${summary.speedPercent}% carrier speed, +${summary.capacityPercent}% load`);
  }
}
function attractionIllustration(offer) {
  const picture = svgNode('svg', { viewBox: '0 0 100 70', class: 'leisure-dock-illustration', 'aria-hidden': 'true' });
  const event = offer.kind === 'event';
  const color = ['#dcb66c', '#d79675', '#a6c080', '#80b2bf'][Math.abs([...offer.id].reduce((sum, char) => sum + char.charCodeAt(0), 0)) % 4];
  picture.innerHTML = event ? `<ellipse cx="50" cy="62" rx="35" ry="5" fill="#041d2d" opacity=".5"/><path d="M18 57V35L50 10L82 35V57Z" fill="${color}" stroke="#805a36" stroke-width="2"/><path d="M18 35L50 10L37 35ZM50 10L64 35H82Z" fill="#f3e0ac"/><path d="M39 57V39Q50 30 61 39V57" fill="#123247"/><path d="M50 10V2L68 7L50 9" fill="#e5c87f"/><path d="M14 35H86" stroke="#edd49a" stroke-width="3"/>` : `<ellipse cx="50" cy="62" rx="35" ry="5" fill="#041d2d" opacity=".5"/><path d="M19 52Q50 69 81 52L75 61H25Z" fill="#a77e43"/><path d="M29 55V25M50 57V17M70 54V29" stroke="#719557" stroke-width="4"/><g fill="${color}" stroke="#a67c3a" stroke-width="1.5"><path d="M29 18C13 5 12 28 25 28C9 35 33 46 34 30C49 39 48 16 34 21C44 3 22 5 29 18Z"/><path d="M50 10C34-3 34 20 46 20C31 27 54 38 55 22C71 31 70 8 56 13C65-5 43-3 50 10Z"/><path d="M70 22C55 9 54 32 66 32C51 39 75 50 76 34C91 43 90 20 76 25C85 7 63 9 70 22Z"/></g>`;
  return picture;
}
function pathIllustration(level) {
  const picture = svgNode('svg', { viewBox: '0 0 100 60', class: 'leisure-dock-illustration', 'aria-hidden': 'true' });
  const colors = ['#ae9272', '#b7a48b', '#c8bba1', '#d4c69f', '#e3d2a8'];
  picture.innerHTML = `<path d="M14 55L42 5H69L87 55Z" fill="${colors[level - 1]}" stroke="#8e7857" stroke-width="2"/><path d="M26 35H79M35 19H74M51 5L42 55M66 19L68 55" stroke="#6f6c59" stroke-width="2"/><path d="M12 55L40 5M89 55L71 5" stroke="#81905c" stroke-width="4"/>`;
  return picture;
}

const hud = {};
const topbar = el('nav', { class: 'island-topbar', 'aria-label': 'Island level, happiness and resources' });
layer.append(topbar);
function toolbarButton(id, label, className, ...children) {
  const node = document.getElementById(`hit-${id}`);
  node.classList.add('topbar-button', ...className.split(' ').filter(Boolean));
  node.removeAttribute('style');
  node.setAttribute('aria-label', label);
  node.replaceChildren(...children);
  topbar.append(node);
  return node;
}
function toolbarStat(id, label, icon, className = '') {
  hud[id] = el('strong', { 'data-hud': id }, '—');
  return [el('span', { class: 'topbar-icon', 'aria-hidden': 'true' }, icon), el('span', { class: `topbar-copy ${className}` }, el('small', {}, label), hud[id])];
}
toolbarButton('home', 'HARBORLIGHT — island overview', 'topbar-brand', el('span', { class: 'topbar-emblem', 'aria-hidden': 'true' }, '♜'), el('span', {}, 'HARBORLIGHT', el('small', { 'data-island-name': '', 'data-i18n-ignore': '' }, islandDisplayName(state, language()))));
hotspot('level', 'Island level — Town Hall', [0, 0, 0, 0], () => openPanel('building', 'townhall'));
toolbarButton('level', 'Island level — Town Hall', 'topbar-level', ...toolbarStat('level', 'Level', '♜'));
hotspot('happiness', 'Happiness and population growth', [0, 0, 0, 0], () => openPanel('residents'));
toolbarButton('happiness', 'Happiness and population growth', 'topbar-happiness', ...toolbarStat('happiness', 'Happiness', '☀︎'));
hud.happinessEffect = el('small', { class: 'topbar-happiness-effect', 'data-happiness-force': '', 'data-i18n-ignore': '', hidden: true });
document.querySelector('.topbar-happiness .topbar-copy').append(hud.happinessEffect);
toolbarButton('resource-coins', 'Coins — stock', 'topbar-resource topbar-coins', ...toolbarStat('coins', 'Coins', '◉'));
for (const id of MATERIAL_IDS) document.getElementById(`hit-resource-${id}`)?.remove();
hotspot('working', 'Actual working residents', [0, 0, 0, 0], () => openPanel('workers'));
toolbarButton('working', 'Actual working residents', 'topbar-working', ...toolbarStat('working', 'Working', '⚒'));
hotspot('arrival', 'Next population change', [0, 0, 0, 0], () => openPanel('residents'));
toolbarButton('arrival', 'Next population change at current happiness', 'topbar-arrival', ...toolbarStat('arrival', 'New resident', '♟'));
hotspot('points', 'Player ranking', [0, 0, 0, 0], () => openPanel('ranking'));
toolbarButton('points', 'Player ranking', 'topbar-points', ...toolbarStat('points', 'Ranking', '★'));
hotspot('tutorial', 'Help', [0, 0, 0, 0], () => openPanel('help'));
toolbarButton('population', 'Residents and worker assignments', 'topbar-population', ...toolbarStat('population', 'Residents', '♟︎'));
hud.housing = el('small', { class: 'topbar-housing', 'data-hud': 'housing' }, '—');
document.querySelector('.topbar-population .topbar-copy').append(hud.housing);
hud.clock = el('strong', { 'data-hud': 'clock' }, '—');
document.getElementById('hit-clock')?.remove(); // Clock simulation continues; the header icon was removed.
for (const [id, icon, label] of [['tutorial', '?', 'Help'], ['settings', '⚙︎', 'Settings'], ['menu', '☰', 'Game menu']]) {
  const control = toolbarButton(id, label, 'topbar-control', el('span', { 'aria-hidden': 'true' }, icon));

}
hotspot('chat', 'Chat with other players', [0, 0, 0, 0], () => openPanel('chat'));
const chatControl = toolbarButton('chat', 'Chat with other players', 'topbar-control', el('span', { 'aria-hidden': 'true' }, '💬'));
chatControl.title = uiCopy('Here you can chat online with other players.', 'Tu możesz rozmawiać online z innymi graczami.');
hotspot('notifications', 'Notifications', [0, 0, 0, 0], () => openPanel('notifications'));
hud.notifications = el('span', { 'data-notification-count': '' }, '0');
toolbarButton('notifications', 'Notifications', 'topbar-control notification-button', el('span', { 'aria-hidden': 'true' }, '🔔'), hud.notifications);
const mobileHud = el('nav', { class: 'mobile-island-hud', 'aria-label': 'Island status' });
const mobileHeading = el('div', { class: 'mobile-hud-heading' },
  button('', () => openPanel('home'), { class: 'mobile-hud-brand', 'data-mobile-control': 'home', 'aria-label': 'Island overview' }),
  ...[['tutorial', '?', 'Help'], ['chat', '💬', 'Chat with other players'], ['notifications', '🔔', 'Notifications'], ['settings', '⚙', 'Settings']].map(([id, icon, label]) =>
    button(icon, () => openPanel(id === 'tutorial' ? 'help' : id), { class: 'mobile-hud-tool', 'data-mobile-control': id, 'aria-label': label, ...(id === 'chat' ? { title: uiCopy('Here you can chat online with other players.', 'Tu możesz rozmawiać online z innymi graczami.') } : {}) })));
const mobileSummary = el('div', { class: 'mobile-hud-summary' });
const mobileResources = el('div', { class: 'mobile-hud-resources' });
const mobileHudValues = {};
for (const [id, label, action] of [['level', 'Level', () => openPanel('building', 'townhall')], ['happiness', 'Happiness', () => openPanel('residents')], ['population', 'Residents', () => openPanel('residents')], ['coins', 'Coins', () => openPanel('resources', 'coins')], ['working', 'Working', () => openPanel('workers')], ['arrival', 'New resident', () => openPanel('residents')], ['points', 'Ranking', () => openPanel('ranking')]]) {
  mobileHudValues[id] = el('strong', { 'data-mobile-hud': id }, '—');
  const node = button(label, action, { class: 'mobile-hud-item' });
  node.replaceChildren(el('small', {}, label), mobileHudValues[id]);
  (['level', 'happiness', 'population'].includes(id) ? mobileSummary : mobileResources).append(node);
}
mobileHud.append(mobileHeading, mobileSummary, mobileResources);
document.body.append(mobileHud);
if (activeDevPreview) {
  for (const brand of [document.querySelector('.topbar-brand'), mobileHeading.querySelector('.mobile-hud-brand')]) {
    brand.dataset.devPreview = DEV_LEVEL_FIVE_PREVIEW.id;
    brand.title = `${DEV_LEVEL_FIVE_PREVIEW.label}. ${DEV_LEVEL_FIVE_PREVIEW.notice}`;
  }
}
const roundUpHappiness = value => {
  // Exact hourly totals can land a few floating-point bits above an integer.
  const nearest = Math.round(value);
  return Math.ceil(Math.abs(value - nearest) <= 1e-9 ? nearest : value);
};
const happinessPercent = value => {
  const rounded = roundUpHappiness(Math.max(-100, Math.min(100, value)));
  return I18n.formatHappinessPoints(rounded, language(), { signed: true });
};
const happinessText = () => happinessPercent(state.happiness);
function uiCopy(en, pl) { return language() === 'pl' ? pl : en; }
function dailyBlessing() { return State.dailyBlessingStatus?.(state) || { available: false, remaining: 0 }; }
function productionDescriptionText(id) { if(Development.isDevelopment(state))return 'Wybierz produkt i przydziel pracowników. Receptury oraz lokalne zapasy pokazano poniżej. Składniki i gotowe wyroby współdzielą magazyn przy budynku; tempo zależy od poziomu, wyżywienia, wykształcenia i badań.';return uiCopy(`Base output per fed worker is ${ownProductionRate(id)} ${nameOf(PRODUCTION_RECIPES[id].output)} per hour at level ${state.buildings[id].level}, before temporary multipliers. Finished goods wait here for carriers.`, `Bazowa wydajność najedzonego pracownika na poziomie ${state.buildings[id].level} to ${ownProductionRate(id)} jedn. ${{ wood: 'drewna', stone: 'kamienia', grain: 'zboża', food: 'żywności', planks: 'desek' }[PRODUCTION_RECIPES[id].output]} na godzinę, bez czasowych premii. Gotowe towary czekają tutaj na tragarzy.`); }
const productionSpeed = id => (state.lighthouseRemaining > 0 ? 2 : 1) * productionMultiplier(state) * (Progression.activePlayMultiplier?.(state) || 1) * (WorldEvents.eventProductionMultiplier?.(state, id) || 1);
const activeCrew = id => Residents.activeWorkerCount?.(state, id) ?? state.buildings[id].workers;
function workingProducerCount(id) {
  return state.residents.filter(person => person.workplace === id && Residents.residentIsWorking(state, person)).length;
}
const ownProductionRate = id => Logistics.productionRate?.(state, id) ?? 2 * (state.buildings[id].level === 1 ? 10 : state.buildings[id].level + 10);
const localProductionRate = id => `${Math.round((Logistics.effectiveWorkerCount?.(state, id) ?? activeCrew(id)) * ownProductionRate(id) * productionSpeed(id) * 100) / 100} units/h`;
const spendable = id => id === 'coins' ? state.resources.coins : Logistics.availableGoods?.(state, id) ?? state.resources[id];
const transportRate = id => `${activeCrew(id)} carriers · ${Logistics.haulCapacity?.(state, id) ?? 120} per trip`;
function renderHUD() {
  buildingStageScene?.update();
  refreshBuildingStageArtwork(document,state);
  developmentUI?.update(); if(!dialog.contains(document.activeElement)||!['INPUT','SELECT'].includes(document.activeElement?.tagName))kingdomController?.update(); originalPuzzleController?.update();
  const chatDescription = uiCopy('Here you can chat online with other players.', 'Tu możesz rozmawiać online z innymi graczami.');
  chatControl.title = chatDescription;
  mobileHeading.querySelector('[data-mobile-control="chat"]').title = chatDescription;
  estimateFrame++;
  document.title = `${islandDisplayName(state, language())} — HARBORLIGHT`;
  document.body.dataset.activeIsland = archipelago.activeIslandId;document.body.dataset.ruleset=String(state.ruleset||'legacy');
  renderIslandSelection();
  document.querySelector('title').setAttribute('data-i18n-ignore', '');
  document.querySelectorAll('[data-island-name]').forEach(node => { node.textContent = islandDisplayName(state, language()); node.title = islandDisplayName(state, language()); });
  mobileHeading.querySelector('[data-mobile-control="home"]').textContent = islandDisplayName(state, language());
  if (Development.isDevelopment(state) && state.resources.food > 0) {
    const added = appendResourceDockCard('food');
    if (added) localize(added);
  }
  resourceDock.querySelectorAll('[data-dock-active]').forEach(node => {
    const producer = resourceProductionBuildings[node.dataset.dockActive];
    node.textContent = count(workingProducerCount(producer));
    node.setAttribute('aria-label', `${workingProducerCount(producer)} residents currently producing at ${titleOf(producer)}`);
  });
  resourceDock.querySelectorAll('[data-dock-staffing]').forEach(node => {
    const producer = resourceProductionBuildings[node.dataset.dockStaffing];
    node.querySelector('[data-dock-local]').textContent = count(displayedLocalStock(node.dataset.dockStaffing,producer));
    node.querySelector('[data-dock-central]').textContent = count(state.resources[node.dataset.dockStaffing]);
    node.querySelector('[data-dock-transit]').textContent = count(resourceInTransit(node.dataset.dockStaffing));
  });
  hud.notifications.textContent = visibleNotifications().filter(item => !item.read).length;
  hud.coins.textContent = count(state.resources.coins);
  document.getElementById('hit-resource-coins').setAttribute('aria-label', `Coins: ${count(state.resources.coins)} — stock`);
  hud.working.textContent = count(state.residents.filter(person => Residents.residentIsWorking(state, person)).length);
  hud.arrival.textContent = nextResidentText();
  hud.points.textContent = communityClient?.rankingPosition?.() ? `#${count(communityClient.rankingPosition())}` : '—';
  refreshTheatreMap();
  refreshAdventureEffects();
  theatreController?.update(state);
  adventuresController?.update(state);
  refreshDockBadges();
  refreshResourceTrends();
  hud.population.textContent = `${state.population} / ${state.capacity}`;
  hud.housing.textContent = `Beds: ${housingCapacity(state)}`;
  hud.level.textContent = state.buildings.townhall.level;
  hud.happiness.textContent = happinessText();
  hud.happinessEffect.hidden = !(state.lighthouseRemaining > 0);
  hud.happinessEffect.textContent = uiCopy('Lighthouse: 100 points', 'Latarnia: 100 punktów');
  document.getElementById('hit-level').setAttribute('aria-label', `Level ${state.buildings.townhall.level} — Town Hall; capacity ${state.capacity} residents`);
  document.getElementById('hit-happiness').setAttribute('aria-label', `Happiness: ${happinessText()} — residents and population growth`);
  const displayedHappiness = roundUpHappiness(state.happiness);
  document.getElementById('hit-happiness').dataset.sentiment = displayedHappiness > 0 ? 'positive' : displayedHappiness < 0 ? 'negative' : 'neutral';
  document.getElementById('hit-population').setAttribute('aria-label', `Residents: ${state.population}; Town Hall capacity: ${state.capacity}; housing: ${housingCapacity(state)}; unhoused: ${unhousedResidents(state)}; working: ${totalWorkers(state)}; available: ${freeWorkers(state)} — residents and worker assignments`);
  document.getElementById('hit-population').dataset.overcrowded = String(unhousedResidents(state) > 0);
  for (const id of Object.keys(mobileHudValues)) mobileHudValues[id].textContent = hud[id].textContent;
  mobileHudValues.happiness.dataset.sentiment = document.getElementById('hit-happiness').dataset.sentiment;
  const calendar = State.islandCalendar?.(state);
  hud.clock.textContent = calendar ? `${calendar.date}.${String(calendar.month).padStart(2, '0')}\n${String(calendar.hour).padStart(2, '0')}:${String(calendar.minute).padStart(2, '0')}` : `${uiCopy('Day', 'Dzień')} ${state.day}\n${String(Math.floor(state.minutes / 60)).padStart(2, '0')}:${String(Math.floor(state.minutes % 60)).padStart(2, '0')}`;

  // The world clock remains model-owned; there is no clock control in the HUD.
  const productionPenalties = new Set((Effects.activeEffects?.(state) || []).filter(effect => effect.id.startsWith('production-blockage-')).map(effect => effect.id.slice('production-blockage-'.length)));
  for (const [id, value] of Object.entries(state.buildings)) {
    const node = document.getElementById(`hit-world-${id}`);
    if (!node) continue;
    node.querySelectorAll('.world-level').forEach(badge => badge.remove());
    const mapLabel = `${titleOf(id)} — ${uiCopy('Level', 'Poziom')} ${value.level}`;
    node.dataset.label = mapLabel;
    const worldProject = value.construction || value.premiumService;
    node.classList.toggle('under-construction', !!worldProject);
    let constructionBadge = node.querySelector('.construction-badge');
    if (worldProject) {
      if (!constructionBadge) { constructionBadge = el('span', { class: 'construction-badge' }); node.append(constructionBadge); }
      refreshConstructionBadge(constructionBadge, id, worldProject);
    } else constructionBadge?.remove();
    let sadFace = node.querySelector('[data-production-penalty]');
    const localFull = !!PRODUCTION_RECIPES[id] && producerCapacity(state, id) > 0 && value.ready >= producerCapacity(state, id);
    if (localFull || productionPenalties.has(id) || id === 'farm' && document.body.dataset.tourStorageDemo === 'true') {
      if (!sadFace) { sadFace = el('span', { id: `world-production-penalty-${id}`, class: 'world-production-penalty', 'data-production-penalty': id, role: 'img' }, '☹'); node.append(sadFace); }
      if (productionPenalties.has(id)) sadFace.setAttribute('data-world-penalty', id); else sadFace.removeAttribute('data-world-penalty');
      sadFace.dataset.localStorageFull = String(localFull);
      const explanation = localFull ? uiCopy('Local storage is full. Carriers must collect the goods.', 'Lokalny magazyn jest pełny. Tragarze muszą odebrać towary.') : uiCopy('Production has stopped. Check the building.', 'Produkcja stoi. Sprawdź budynek.');
      sadFace.setAttribute('aria-label', explanation); sadFace.title = explanation;
    } else sadFace?.remove();
    node.setAttribute('aria-label', `${mapLabel}${worldProject ? uiCopy(', upgrade in progress', ', trwa rozbudowa') : value.ready ? uiCopy(', goods awaiting pickup', ', towary czekają na odbiór') : ''}`);
  }
  document.body.classList.toggle('reduce-motion', !state.settings.motion);
  document.body.classList.toggle('motion-override', state.settings.motionOverride === true && state.settings.motion);
  document.body.classList.toggle('world-paused', State.onboardingStatus(state).pending);
  renderLeisureDock();
  renderMobileDock();
  renderActivityStack();
  refreshLivePanel();
  const dispatchSummary = dialog.querySelector('[data-warehouse-dispatch-summary]');
  if (dispatchSummary) dispatchSummary.textContent = warehouseDispatchSummary();
  refreshIslandShipping();
  renderWorldAdditions();
  stage.dispatchEvent(new Event('island-statechange'));
  refreshTaskAcceptance();
  refreshWarehouseRecall();
  refreshExpeditionPresence();
  refreshMiniGame();
  refreshPendingConstruction();
  refreshTutorialExperience();
  refreshStarterConstructionGuide();
  refreshLearningFeedback();
  refreshIdleSession();
  if (advisorDevelopmentClient) void advisorDevelopmentClient.updateContext().catch(() => {});
  kingdomAdvisor?.update();
  advisorGuidance?.update();
  if (!State.onboardingStatus(state).pending && worldExperienceReady && !refreshPlayerOffers()) refreshEngagementExperience();
  localize();
  document.querySelectorAll('[data-dock-building="dock"], [data-mobile-building="dock"]').forEach(node => node.classList.toggle('charity-port-lit', charityPortIlluminated(state)));
}
function refreshConstructionBadge(node, id, project) {
  node.dataset.constructionStage = project.stage;
  if (project.stage === 'building') {
    node.replaceChildren(
      el('span', { 'data-world-transport-eta': id, 'data-i18n-ignore': '' }, uiCopy('Materials delivered.', 'Materiały dostarczone.')),
      el('span', { 'data-world-building-eta': id, 'data-i18n-ignore': '' }, uiCopy(`Construction ends in ${durationText(project.buildRemaining)}.`, `Koniec budowy za ${durationText(project.buildRemaining)}.`)));
    node.title = uiCopy('Construction continues in real time.', 'Budowa trwa w czasie rzeczywistym.');
    return;
  }
  const estimate = scheduledConstructionEstimate(id, project);
  const arriving = state.residents.filter(person => person.workplace === 'warehouse' && !person.pendingRelease && person.arrivalRemaining > 0);
  let waiting = '';
  if (project.stage === 'queued') waiting = uiCopy('Waiting for a construction slot.', 'Oczekiwanie na wolne miejsce w kolejce budowy.');
  else if (project.stage === 'planned') waiting = uiCopy('Waiting for the planned materials.', 'Oczekiwanie na zaplanowane materiały.');
  else if (!activeCrew('warehouse') && arriving.length) {
    const time = durationText(Math.min(...arriving.map(person => person.arrivalRemaining)));
    waiting = uiCopy(`Carriers are walking to the Warehouse. Arrival in ${time}.`, `Tragarze są w drodze do Magazynu. Dotarcie za ${time}.`);
  } else if (!activeCrew('warehouse')) waiting = uiCopy('Materials are waiting for carriers. Assign workers at the Warehouse.', 'Materiały czekają na tragarzy. Przydziel pracowników w Magazynie.');
  const finite = Number.isFinite(estimate?.transport) && Number.isFinite(estimate?.building);
  node.replaceChildren(
    ...(waiting ? [el('span', { 'data-construction-waiting': '', 'data-i18n-ignore': '' }, waiting)] : []),
    el('span', { 'data-world-transport-eta': id, 'data-i18n-ignore': '' }, finite ? uiCopy(`Transport: ${durationText(estimate.transport)}`, `Transport: ${durationText(estimate.transport)}`) : waiting || uiCopy('Delivery estimate needs the current crew and queue.', 'Szacunek dostawy wymaga dostępnej obsady i kolejki.')),
    ...(finite ? [el('span', { 'data-world-building-eta': id, 'data-i18n-ignore': '' }, uiCopy(`Construction after delivery: ${durationText(estimate.building)}`, `Budowa po dostawie: ${durationText(estimate.building)}`)),
      el('span', { 'data-world-completion-eta': id, 'data-i18n-ignore': '' }, uiCopy(`Until complete: ${durationText(estimate.completionTotal ?? estimate.total)}`, `Do ukończenia: ${durationText(estimate.completionTotal ?? estimate.total)}`))] : []));
  node.title = uiCopy('Estimate for the current crew, cargo and queue. Changes to assignments can change it.', 'Szacunek dla obecnej obsady, ładunków i kolejki. Zmiana przydziałów może zmienić ten czas.');
}

let taskCelebration = null;
let celebrationFocus = null;
function showTaskCelebration(achievement) {
  if (!achievement || achievement.shared || achievement.skipped) return;
  const viewed = act(state, { type: 'seeTaskAchievement', id: achievement.id });
  if (viewed.ok) save();
  if (taskCelebration?.open) taskCelebration.close();
  taskCelebration?.remove();
  celebrationFocus = document.activeElement;
  const fireworks = el('div', { class: 'celebration-fireworks', 'aria-hidden': 'true' });
  for (let burst = 0; burst < 5; burst++) {
    const spray = el('span', { class: 'firework-burst', style: { '--burst-x': `${12 + burst * 19}%`, '--burst-y': `${20 + (burst % 3) * 21}%`, '--burst-delay': `${burst * .18}s`, '--burst-color': ['#ffe2a2', '#a9d4ba', '#9ccbe7', '#efb4ad', '#e6ce87'][burst] } });
    for (let ray = 0; ray < 12; ray++) spray.append(el('i', { style: { '--ray': ray } }));
    fireworks.append(spray);
  }
  const popup = el('dialog', { id: 'task-celebration', class: 'task-celebration', 'aria-labelledby': 'task-celebration-title', 'aria-describedby': 'task-celebration-description', 'data-achievement': achievement.id },
    fireworks,
    el('div', { class: 'task-celebration-content' },
      el('span', { class: 'celebration-medallion', 'aria-hidden': 'true' }, '★'),
      el('p', { class: 'celebration-eyebrow' }, 'Lighthouse task complete'),
      el('h2', { id: 'task-celebration-title' }, 'Well done, island keeper!'),
      el('p', { id: 'task-celebration-description' }, achievement.title),
      el('p', { class: 'celebration-earned' }, 'Reward received: ', el('strong', {}, costText(achievement.reward))),
      el('section', { class: 'achievement-share-screen', 'data-share-screen': '' },
        el('h3', {}, 'Share your achievement'),
        el('p', {}, 'Celebrate your progress and collect 500 extra coins.'),
        el('div', { class: 'celebration-actions' },
          button('Share on Facebook · +500 coins', () => { void openPlayerShare(achievement.title); finishTaskCelebration(achievement, 'shareTaskAchievement'); }, { 'data-task-share': achievement.id }),
          button('Skip', () => finishTaskCelebration(achievement, 'skipTaskAchievement'), { class: 'action secondary', 'data-task-skip': achievement.id })),
        el('small', { class: 'achievement-share-note' }, 'You choose and confirm the post yourself. The choice bonus does not verify Facebook publication.'))));
  taskCelebration = popup;
  popup.addEventListener('cancel', event => { event.preventDefault(); finishTaskCelebration(achievement, 'skipTaskAchievement'); });
  popup.addEventListener('click', event => { if (event.target === popup) finishTaskCelebration(achievement, 'skipTaskAchievement'); });
  document.body.append(popup);
  popup.showModal();
  popup.querySelector('[data-task-share]')?.focus();
  if (matchMedia('(pointer: coarse)').matches && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate([80, 60, 120]); } catch { /* Haptics remain optional on unsupported devices. */ }
  }
}
function finishTaskCelebration(achievement, type) {
  const result = act(state, { type, id: achievement.id });
  if (result.ok) { save(); renderHUD(); }
  toast(result.message);
  if (!result.ok) return;
  const popup = taskCelebration;
  popup?.close(); popup?.remove(); taskCelebration = null;
  if (celebrationFocus?.isConnected) celebrationFocus.focus({ preventScroll: true });
  else if (dialog.open) dialog.querySelector('.dialog-close')?.focus({ preventScroll: true });
  else document.querySelector('.mobile-activities')?.focus({ preventScroll: true });
}

function svgNode(name, attributes = {}, ...children) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
function renderWorldAdditions() {
  const signature = JSON.stringify([state.decorations, state.paths, state.objective.repaired]);
  if (signature === worldSignature) return;
  worldSignature = signature;
  worldAdditions.replaceChildren();
  if (state.objective.repaired) worldAdditions.append(el('div', { class: 'lighthouse-beam' }));
  if (state.paths) worldAdditions.append(svgNode('svg', { class: 'road-upgrade', viewBox: '0 0 1672 941', width: '1672', height: '941' },
    svgNode('path', { d: 'M 523 480 Q 594 468 636 450 Q 715 446 775 472 Q 847 489 923 490 Q 1010 490 1093 447', fill: 'none', 'stroke-width': '3', opacity: '.75' })));
  const icons = {
    flowers: '<path d="M12 21V11M12 17L6 14M12 15L18 12" fill="none" stroke="#568144" stroke-width="2"/><path d="M12 4C7-3 3 6 8 9C1 12 8 17 12 12C17 18 23 11 17 8C22 2 14-2 12 4Z" fill="#edba71"/><circle cx="12" cy="8" r="3" fill="#b96547"/>',
    lamp: '<path d="M12 22V7M7 22H17" stroke="#45392a" stroke-width="2.5"/><path d="M7 6H17L15 14H9Z" fill="#ffe4a1" stroke="#846636" stroke-width="1.7"/><path d="M6 6L12 1L18 6Z" fill="#3a5360"/>',
    bench: '<path d="M3 7H21V13H3Z" fill="#cba269" stroke="#684c30"/><path d="M2 15H22M5 15V21M19 15V21" stroke="#745637" stroke-width="3"/>',
  };
  for (const [kind, quantity] of Object.entries(state.decorations || {})) {
    for (let index = 0; index < Math.min(quantity, 12); index++) {
      const x = 548 + (index % 6) * 40 + (kind === 'lamp' ? 214 : kind === 'bench' ? 95 : 0);
      const y = 427 + Math.floor(index / 6) * 29 + (kind === 'bench' ? 48 : 0);
      const decoration = svgNode('svg', { class: 'world-decoration', 'data-kind': kind, viewBox: '0 0 24 24', style: `left:${x}px;top:${y}px` });
      decoration.innerHTML = icons[kind];
      worldAdditions.append(decoration);
    }
  }
}
function refreshLivePanel() {
  dialog.querySelectorAll('[data-lighthouse-missions]').forEach(view => view.refresh?.());
  if (panel?.kind === 'tasks' && dialog.open && dialog.querySelector('[data-task-list]')?.dataset.taskList !== (state.lighthouseTasks || []).map(taskId).join(',')) renderPanel();
  refreshTradeOrders();
  dialog.querySelectorAll('[data-house-pool]').forEach(node => { const pool = state.houseHappinessPool; if (pool) node.textContent = node.dataset.housePool === 'points' ? count(pool.points) : durationText(pool.refreshRemaining); });
  if (dialog.querySelector('[data-house-everyone]')) {
    const status = State.houseHappinessStatus(state), action = dialog.querySelector('[data-house-everyone]');
    action.disabled = !status.canDistribute;
    action.textContent = uiCopy(`Give happiness to residents · up to +${status.perResident} each`, `Przekaż szczęście mieszkańcom · do +${status.perResident} na osobę`);
    const days = dialog.querySelector('[data-house-days]'); if (days) days.textContent = `${status.storedDays} / 7`;
    const preview = dialog.querySelector('[data-house-allocation-preview]'); if (preview) preview.textContent = uiCopy(`${status.eligible} residents can receive up to ${status.perResident} points each.`, `Uprawnionych mieszkańców: ${status.eligible}. Na osobę: ${I18n.formatHappinessPoints(status.perResident, 'pl')}.`);
  }
  const prayerPeople = dialog.querySelector('[data-prayer-active]') ? createResidentDirectory(state,{language:language()}) : null;
  dialog.querySelectorAll('[data-prayer-active]').forEach(node => {
    const person = state.residents.find(person => person.id === Number(node.dataset.prayerActive));
    node.textContent = person?.prayerRemaining > 0 ? uiCopy(`${prayerPeople.label(person.id)}: ${durationText(person.prayerRemaining)} remaining`, `${prayerPeople.label(person.id)}: pozostało ${durationText(person.prayerRemaining)}`) : uiCopy('Prayer completed; the happiness bonus is active.', 'Modlitwa zakończona; premia szczęścia jest aktywna.');
  });
  dialog.querySelectorAll('button').forEach(node => { if (node._quoted) refreshQuoteButton(node); });
  dialog.querySelectorAll('[data-task-reward]').forEach(node => { const task = (state.lighthouseTasks || []).find(t => taskId(t) === node.dataset.taskReward); if (task) node.textContent = `Reward: ${costText(rewardForTask(task))}`; });
  dialog.querySelectorAll('[data-task-accept]').forEach(node => { const task = (state.lighthouseTasks || []).find(t => taskId(t) === node.dataset.taskAccept); if (task) { const status = statusOfTask(task); node.textContent = taskActionLabel(task); node.disabled = status.active || !status.canActivate; } });
  dialog.querySelectorAll('[data-task]').forEach(node => { const task = (state.lighthouseTasks || []).find(t => taskId(t) === node.dataset.task); if (task) { const active = taskIsActive(task); node.dataset.taskActive = String(active); node.classList.toggle('is-active-task', active); } });
  dialog.querySelectorAll('[data-task-countdown]').forEach(node => { const task = (state.lighthouseTasks || []).find(t => taskId(t) === node.dataset.taskCountdown); if (task) node.textContent = durationText(statusOfTask(task).remaining); });
  dialog.querySelectorAll('[data-project-delivery]').forEach(node => { const project = [...state.constructionProjects, ...(state.premiumServices || [])].find(p => p.order === Number(node.dataset.projectDelivery)); if (project) node.textContent = `${count(project.delivered?.[node.dataset.deliveryResource] || 0)} / ${count(project.cost?.[node.dataset.deliveryResource])}`; });
  dialog.querySelectorAll('[data-visit-group]').forEach(node => { const group = (state.lighthouseVisits || []).find(g => String(g.id) === node.dataset.visitGroup); node.textContent = group ? `${group.residentIds.length} visitors return in ${durationText(group.remaining)}. This visit cannot be recalled.` : 'Visitors have returned home. Their rewards are now active.'; });
  dialog.querySelectorAll('[data-expedition-pot]').forEach(node => { const run = expeditionRun(node.dataset.expeditionPot); node.textContent = `${count(Activities.expeditionRoundStatus?.(state, run)?.potentialPot ?? run?.pot)} coins`; });
  dialog.querySelectorAll('[data-expedition-live]').forEach(node => { const run = expeditionRun(node.dataset.expeditionLive); node.textContent = expeditionStatusText(run); if (puzzle && run?.status === 'lost' && !puzzle.complete) { puzzle.complete = true; puzzle.message = run.lossReason === 'presence-timeout' ? 'Presence was not confirmed. The unclaimed pot was lost.' : 'Overtime consumed the potential pot.'; renderPanel(); } });
  const foodStats = foodStatValues();
  dialog.querySelectorAll('[data-food-stat]').forEach(node => { node.textContent = foodStats[node.dataset.foodStat]; if (node.dataset.foodStat === 'status') node.dataset.fed = String(hasFoodForResidents(state)); });
  dialog.querySelectorAll('[data-upgrade-transport]').forEach(node => { node.textContent = upgradeTransportDescription(node.dataset.upgradeTransport); });
  dialog.querySelectorAll('[data-upgrade-requirements]').forEach(node => { node.textContent = upgradeRequirementDescription(node.dataset.upgradeRequirements); });
  if (panel?.kind === 'construction' && dialog.open) {
    const signature = constructionSignature();
    if (dialog.querySelector('[data-construction-signature]')?.dataset.constructionSignature !== signature) renderPanel();
  }
  dialog.querySelectorAll('[data-lighthouse-bonus]').forEach(node => { node.textContent = lighthouseDescription(); });
  dialog.querySelectorAll('[data-daily-blessing-remaining]').forEach(node => { node.textContent = dailyBlessing().remaining; });
  dialog.querySelectorAll('[data-ad-blessing]').forEach(node => { node.disabled = state.blessingRemaining > 0 || state.paidBlessingCooldownRemaining > 0; });
  dialog.querySelectorAll('[data-compact-blessing-cooldown]').forEach(node => { node.textContent = durationText(state.paidBlessingCooldownRemaining || 0); });
  dialog.querySelectorAll('[data-cancel-project]').forEach(node => { const project = state.constructionProjects.find(project => project.order === Number(node.dataset.cancelProject)); node.disabled = !project || !canCancelProject(project); });
  dialog.querySelectorAll('[data-project-status]').forEach(node => { const project = [...state.constructionProjects, ...(state.premiumServices || [])].find(item => item.order === Number(node.dataset.projectStatus)); node.textContent = project ? projectDescription(project) : 'Completed'; });
  dialog.querySelectorAll('[data-construction-summary]').forEach(node => { node.textContent = constructionSummary(); });
  if (['building', 'building-details'].includes(panel?.kind) && dialog.open) {
    const current = state.buildings[panel.id];
    const signature = `${current.level}:${(current.construction || current.premiumService)?.stage || ''}`;
    if (dialog.querySelector('[data-building-signature]')?.dataset.buildingSignature !== signature) renderPanel();
  }
  dialog.querySelectorAll('[data-construction-status]').forEach(node => { node.textContent = constructionDescription(node.dataset.constructionStatus); });
  dialog.querySelectorAll('[data-upgrade-building]').forEach(node => { const id = node.dataset.upgradeBuilding; node.disabled = !upgradeEligibility(state, id).ok || !canAfford(state, buildingCost(state, id)); });
  dialog.querySelectorAll('[data-townhall-population-prerequisite]').forEach(node => { node.textContent = townhallPopulationRequirement().textContent; });
  dialog.querySelectorAll('[data-upgrade-lock]').forEach(node => { const eligibility = upgradeEligibility(state, node.dataset.upgradeLock); node.hidden = eligibility.ok; node.textContent = eligibility.ok ? '' : upgradeEligibilityMessage(eligibility); });
  dialog.querySelectorAll('[data-upgrade-cost]').forEach(node => { const available = spendable(node.dataset.upgradeCost), required = node.dataset.costSource === 'resident' ? State.residentPurchaseQuote?.(state)?.cost?.[node.dataset.upgradeCost] ?? Number(node.dataset.required) : panel?.kind === 'building' ? buildingCost(state, panel.id)?.[node.dataset.upgradeCost] ?? Number(node.dataset.required) : Number(node.dataset.required); node.dataset.required = required; node.textContent = `${count(available)} / ${count(required)}`; node.classList.toggle('is-affordable', available >= required); node.classList.toggle('is-short', available < required); node.setAttribute('aria-label', `${nameOf(node.dataset.upgradeCost)}: in storage ${count(available)}, required ${count(required)}; ${available >= required ? 'enough' : 'short'}`); });
  dialog.querySelectorAll('[data-stock]').forEach(node => { node.textContent = count(state.resources[node.dataset.stock]); });
  const live = { population: `${state.population} / ${state.capacity}`, 'current-population': count(state.population), workers: totalWorkers(state), free: freeWorkers(state), arriving: state.residents.filter(person => person.workplace && person.arrivalRemaining > 0).length, returning: (state.returningWorkers || []).length, 'next-return': returnDescription(), 'worker-limit': '12 × building level', happiness: happinessText(), level: state.buildings.townhall.level, growth: populationDescription(), 'growth-rate': populationGrowthRateText(), capacity: state.capacity, housing: housingCapacity(state), unhoused: unhousedResidents(state), penalty: housingPenaltyText(), 'housing-status': housingDescription() };
  dialog.querySelectorAll('[data-population-stat]').forEach(node => { node.textContent = live[node.dataset.populationStat]; });
  dialog.querySelectorAll('[data-housing-warning]').forEach(node => { node.dataset.overcrowded = String(unhousedResidents(state) > 0); });
  dialog.querySelectorAll('[data-logistics-stat]').forEach(node => { node.textContent = logisticsStatValue(node.dataset.logisticsStat); });
  dialog.querySelectorAll('[data-local-buffer],[data-local-overview]').forEach(node => {
    const id = node.dataset.localBuffer || node.dataset.localOverview, value = state.buildings[id].ready;
    updateLocalStockValues(node, id);
    node.dataset.value = value;
    node.dataset.limit = producerCapacity(state, id);
  });
  dialog.querySelectorAll('[data-local-rate]').forEach(node => { node.textContent = localProductionRate(node.dataset.localRate); });
  dialog.querySelectorAll('[data-work-progress]').forEach(node => { node.textContent = node.classList.contains('producer-next-unit') ? productionTimerText(node.dataset.workProgress) : productionDescription(node.dataset.workProgress); });
  dialog.querySelectorAll('[data-central-resource]').forEach(node => {
    const id = node.dataset.centralResource, limits = warehouseLimits(state);
    node.textContent = centralStockText(id, limits);
    node.dataset.value = state.resources[id]; node.dataset.limit = limits.perResource;
  });
  dialog.querySelectorAll('[data-pending-resource]').forEach(node => { node.textContent = count(state.pendingDeliveries?.[node.dataset.pendingResource] || 0); });
  dialog.querySelectorAll('[data-worker-count]').forEach(node => { node.textContent = workerCountText(node.dataset.workerCount); });
  dialog.querySelectorAll('[data-worker-free]').forEach(node => { node.textContent = freeWorkers(state); });
  dialog.querySelectorAll('[data-building-status]').forEach(node => updateBuildingStatus(node, node.dataset.buildingStatus));
  dialog.querySelectorAll('[data-upgrade-estimate]').forEach(node => refreshUpgradeEstimate(node, node.dataset.upgradeEstimate));
  dialog.querySelectorAll('[data-producer-upgrade-times]').forEach(node => refreshProducerUpgradeTimes(node, node.dataset.producerUpgradeTimes));
  dialog.querySelectorAll('[data-carrier-jobs]').forEach(node => refreshCarrierJobs(node));
  dialog.querySelectorAll('[data-priority-progress]').forEach(node => { node.textContent = priorityProgressText(); });
  dialog.querySelectorAll('[data-worker-limit]').forEach(node => { node.textContent = workerLimit(state, node.dataset.workerLimit); });
  dialog.querySelectorAll('[data-full-penalty]').forEach(node => { node.textContent = fullPenaltyDescription(node.dataset.fullPenalty); });
  dialog.querySelectorAll('[data-chapel-time]').forEach(node => { node.textContent = blessingDescription(); });
  dialog.querySelectorAll('[data-paid-blessing]').forEach(node => { node.disabled = state.blessingRemaining > 0 || state.resources.coins < 100 * state.buildings.chapel.level || (state.paidBlessingCooldownRemaining || 0) > 0; });
  dialog.querySelectorAll('[data-blessing]').forEach(node => { node.disabled = state.blessingRemaining > 0 || !dailyBlessing().available; });
  dialog.querySelectorAll('[data-market-used]').forEach(node => { node.textContent = `${count(marketUsed(state))} / ${count(marketCapacity(state))}`; });
  dialog.querySelectorAll('[data-market-stock]').forEach(node => { node.textContent = count(state.market.stock[node.dataset.marketStock]); });
  dialog.querySelectorAll('[data-market-locked]').forEach(node => { node.textContent = count(state.market.locked.filter(lot => lot.resource === node.dataset.marketLocked).reduce((sum, lot) => sum + lot.amount, 0)); });
  dialog.querySelectorAll('[data-market-timer]').forEach(node => { node.textContent = state.market.locked.length ? durationText(Math.min(...state.market.locked.map(lot => lot.remaining))) : 'No locked goods'; });
  dialog.querySelectorAll('[data-happiness-breakdown]').forEach(node => { node.replaceChildren(...happinessBreakdown()); });
  dialog.querySelectorAll('[data-buy-resident]').forEach(node => { const quote = State.residentPurchaseQuote?.(state); node.disabled = !quote?.ok; node.title = quote?.message || ''; });
  refreshActiveEffects();
  refreshResidentRosters();
  dialog.querySelectorAll('[data-worker-building]').forEach(node => {
    const id = node.dataset.workerBuilding, building = state.buildings[id];
    node.disabled = node.dataset.workerAction === 'clear' || Number(node.dataset.workerDelta) < 0 ? releasableWorkers(id) === 0 : freeWorkers(state) <= 0 || building.workers >= workerLimit(state, id);
  });
}

const panelHistory = [];
let restoringPanel = false;
function suspendJourneyOnLeave() {
  const run = state.adventures?.active;
  if (panel?.kind !== 'adventures' || !run || run.stage === 'complete' || !['islandPuzzle', 'escapeStory'].includes(run.kind)) return;
  pendingJourneySuspension = { islandId: state.islandId, id: run.id, seed: run.seed };
  if (act(state, { type: 'adventureSuspend' }).ok) { pendingJourneySuspension = null; void save(true); }
}
function buildingUnlockLevel(id) {
  return Development.Provisions.NEW_BUILDINGS[id]?.unlockLevel ?? (id === 'market' ? 2 : id === 'dock' ? 4 : 1);
}
function buildingLocked(id) {
  return Development.isDevelopment(state) && Number(state.buildings.townhall.level) < buildingUnlockLevel(id);
}
function lockedBuildingPanel(id) {
  const required = buildingUnlockLevel(id);
  return el('section', { class: 'info-card building-locked-message', 'data-building-locked': id, 'data-i18n-ignore': '' },
    el('h3', {}, uiCopy('Building locked', 'Budynek zablokowany')),
    el('p', {}, uiCopy(`${titleOf(id)} unlocks when your Town Hall reaches level ${required}.`, developmentText('MSG-LOCKED-NO-RESEARCH',{poziom:required}))),
    el('p', { class: 'notice' }, uiCopy(`Current Town Hall level: ${state.buildings.townhall.level}.`, `Obecny poziom Ratusza: ${state.buildings.townhall.level}.`)));
}
function openPanel(kind, id) {
  if (kind === 'tutorial' && !PRACTICAL_TUTORIAL_ENABLED) kind = 'help';
  if (kind === 'tutorial') practicalGuidanceRequested = true;
  if (['building', 'building-details'].includes(kind) && buildingLocked(id)) kind = 'building-locked';
  if (panel?.kind==='original-puzzle' && (kind!=='original-puzzle'||id!==panel.id)) exitOriginalPuzzle();
  if (expeditionSession() && !['puzzle', 'expeditions'].includes(kind) && dialog.open) { requestExpeditionExit(() => openPanel(kind, id)); return; }
  if (placement) cancelPlacement();
  if (kind !== 'adventures') suspendJourneyOnLeave();
  if (!dialog.open) { previousFocus = document.activeElement; panelHistory.length = 0; }
  else if (!restoringPanel && panel?.kind === 'puzzle') {
    const previous = panelHistory.at(-1);
    if (previous?.kind === kind && previous.id === id) panelHistory.pop();
  }
  else if (!restoringPanel && panel && panel.kind !== 'puzzle' && (panel.kind !== kind || panel.id !== id)) panelHistory.push({ ...panel, scroll: dialog.scrollTop || 0, bodyScroll: dialog.querySelector('.dialog-body')?.scrollTop || 0 });
  panel = { kind, id };
  if (PRACTICAL_TUTORIAL_ENABLED && practicalGuidanceRequested && !['tutorial', 'puzzle', 'expeditions', 'building-locked'].includes(kind)) {
    act(state, { type: 'tutorialVisit', subject: ['building', 'building-details'].includes(kind) ? id : kind === 'menu' ? 'home' : kind });
    save();
  }
  panelNotice = '';
  renderPanel();
  if (!dialog.open) dialog.showModal();
  if (!restoringPanel) { dialog.scrollTop = 0; dialog.querySelector('.dialog-body')?.scrollTo(0, 0); }
  dialog.querySelector('.dialog-close')?.focus();
  if (tutorialReady) refreshTutorialExperience();
  if(kind==='kingdom'&&devCloud.local)void refreshKingdomFromServer();
  if(kind==='gifts'&&devCloud.local)void refreshGiftsFromServer();
}
function backPanel() {
  const previous = panelHistory.at(-1);
  if (!previous) return;
  if (expeditionSession() && !['puzzle', 'expeditions'].includes(previous.kind)) { requestExpeditionExit(backPanel); return; }
  panelHistory.pop();
  restoringPanel = true;
  openPanel(previous.kind, previous.id);
  restoringPanel = false;
  dialog.scrollTop = previous.scroll || 0;
  dialog.querySelector('.dialog-body')?.scrollTo(0, previous.bodyScroll || 0);
  (dialog.querySelector('[data-panel-back]') || dialog.querySelector('.dialog-close'))?.focus({ preventScroll: true });
}
function closePanel(force = false) {
  if(panel?.kind==='original-puzzle')exitOriginalPuzzle();
  originalPuzzleController?.dispose(); originalPuzzleController=null; kingdomController?.destroy(); kingdomController=null;
  suspendJourneyOnLeave();
  theatreController?.destroy(); theatreController = null;
  adventuresController?.destroy(); adventuresController = null;
  if (force !== true && expeditionSession()) { requestExpeditionExit(() => closePanel(true)); return; }
  if (PRACTICAL_TUTORIAL_ENABLED && force !== true && panel?.kind === 'tutorial') {
    const unfinished = state.learning?.practical?.reviewActive ? state.learning.practical.reviewIndex < 24 : !Progression.tutorialStatus(state).finished;
    act(state, { type: 'dismissTutorial' });
    act(state, { type: 'learningUpdate', patch: { practical: { reviewActive: false, reviewPaused: (state.learning?.practical?.reviewActive === true || state.learning?.practical?.reviewPaused === true) && state.learning.practical.reviewIndex < 24 },
      ...(unfinished ? { adsNotBeforeActiveSeconds: (state.engagementSchedule?.activeSeconds || 0) + 3600 } : {}) } });
    void save(true);
  }
  closeInfoPopup(false);
  dialog.querySelector('[data-community-panel]')?.dispose?.();
  theatreController?.destroy(); theatreController = null;
  adventuresController?.destroy(); adventuresController = null;
  dialog.close();
  miniController?.dispose(); miniController = null;
  panel = null;
  panelHistory.length = 0;
  previousFocus?.focus();
  refreshTutorialExperience();
}
dialog.addEventListener('cancel', event => {
  if (closeInfoPopup(true)) { event.preventDefault(); return; }
  event.preventDefault(); closePanel();
});
dialog.addEventListener('click', event => { if (event.target === dialog) closePanel(); });
function returnToIsland() { if (dialog.open) closePanel(); cancelPlacement(); toast('Your island. Select a building, residents or a menu item.'); }
function cancelPlacement() {
  placement = null;
  placementBanner.hidden = true;
  document.querySelectorAll('.world-pulse').forEach(node => node.classList.remove('world-pulse'));
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') cancelPlacement();
  const direction = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key];
  if (direction && !taskAcceptanceDialog?.open && !confirmationDialog?.open && dialog.open && panel?.kind === 'puzzle' && puzzle && !puzzle.complete) {
    event.preventDefault();
    move(puzzle.row + direction[0], puzzle.col + direction[1]);
  }
});

function resourceList(resources = state.resources) {
  return el('div', { class: 'resource-list' }, Object.entries(resources).map(([id, value]) => el('div', { class: 'row' }, el('span', {}, nameOf(id)), el('strong', { 'data-stock': id }, count(value)))));
}
function constructionSummary() {
  const counts = constructionCounts(state);
  return `Construction: ${counts.active} / ${counts.limit} · Queue: ${counts.queued} / ${counts.premium ? 'unlimited' : counts.queueLimit}${counts.premium ? ' · Package active' : ''}`;
}
function constructionSignature() { return JSON.stringify([premiumActive(state), state.buildings.townhall.level, state.constructionProjects.map(p => [p.order, p.stage])]); }
function projectDescription(project) {
  if (project.stage === 'planned') {
    const estimate = estimateMaterialsSeconds(state, project.cost);
    return Number.isFinite(estimate) ? `Plan waiting for materials · estimated deliveries ${durationText(estimate)}.` : 'Plan waiting for production and transport.';
  }
  if (project.stage === 'queued') return 'Materials reserved, including the 10% queue surcharge. Waiting for a construction slot.';
  const estimate = scheduledConstructionEstimate(project.building, project);
  if (project.stage === 'building') return `Building level ${project.targetLevel}: ${durationText(project.buildRemaining)} remaining.`;
  return `Transport for level ${project.targetLevel}: ${count(project.goodsTotal - project.goodsRemaining)} / ${count(project.goodsTotal)} delivered. ${estimate ? `Transport ${durationText(estimate.transport)} · construction ${durationText(estimate.building)}.` : 'Assign warehouse carriers to calculate the remaining delivery time.'}`;
}

function scheduledConstructionEstimate(id, projectOrCost) {
  const key = JSON.stringify([id, projectOrCost.order || 0, projectOrCost.order?projectOrCost.stage||'':'preview', projectOrCost.targetLevel || plannedLevel(state,id)+1, projectOrCost.cost || projectOrCost]);
  const cached = estimateCache.get(key);
  if (cached?.frame === estimateFrame) return cached.value;
  const value = (Logistics.constructionScheduleEstimate || Logistics.constructionEstimate)?.(state, projectOrCost, id);
  if (estimateCache.size > 30) estimateCache.clear();
  estimateCache.set(key, { frame: estimateFrame, value });
  return value;
}
function constructionDescription(id) {
  const project = state.buildings[id].construction || state.buildings[id].premiumService;
  return project ? projectDescription(project) : upgradeTransportDescription(id);
}
function upgradeTransportDescription(id) {
  const cost = buildingCost(state, id);
  const temporary = { building: id, targetLevel: plannedLevel(state, id) + 1, cost, remainingMaterials: Object.fromEntries(MATERIAL_IDS.map(resource => [resource, cost[resource] || 0])), delivered: {}, stage: 'transport', goodsRemaining: MATERIAL_IDS.reduce((sum, resource) => sum + (cost[resource] || 0), 0) };
  const estimate = scheduledConstructionEstimate(id, temporary);
  return estimate ? `Estimated transport: ${durationText(estimate.transport)}. Building phase: ${durationText(estimate.building)}. Total: ${durationText(estimate.total)}. Changes to staffing or delivery priorities recalculate this estimate.` : 'Assign warehouse carriers to estimate transport and construction time. The base carrier round trip takes 5 minutes with one material. Completed path levels increase transport speed.';
}

function constructionPanel() {
  const projects = state.constructionProjects;
  return el('div', { 'data-construction-signature': constructionSignature() },
    el('p', { class: 'notice', 'data-construction-summary': '' }, constructionSummary()),
    note('Your Town Hall level sets both the active construction limit and the regular queue limit. Paid queue entries already have reserved materials. Warehouse workers normally replenish central storage before supplying construction; you can change priorities.'),
    premiumActive(state) ? note(`The package adds 4 construction slots, an unlimited queue and plans based on future deliveries. Expires ${I18n.formatDateTime(state.premium.expiresAt, language())}.`) : button('View construction package', () => openPanel('premium'), { class: 'action secondary' }),
    ...projects.map(project => card(el('h3', {}, `${titleOf(project.building)} → level ${project.targetLevel}`),
      el('p', { 'data-project-status': project.order }, projectDescription(project)),
      el('p', { class: 'cost' }, costText(project.cost)), projectDeliveryView(project),
      button('Building', () => openPanel('building', project.building), { class: 'action secondary' }),
      button('Cancel construction', () => perform({ type: 'cancelConstruction', order: project.order }), { class: 'action secondary', disabled: !canCancelProject(project), 'data-cancel-project': project.order, title: 'Available only before the first pickup or building phase; cancel later upgrades first.' }))),
    !projects.length ? note('No upgrades planned. Select a building on the island.') : null);
}
function upgradeCostView(cost, source = 'building') {
  return el('div', { class: 'upgrade-costs', 'aria-label': 'Available resources compared with upgrade costs' }, Object.entries(cost).map(([id, required]) => {
    const available = spendable(id);
    return el('div', { class: 'upgrade-cost-row' }, el('span', {}, nameOf(id)), el('strong', { class: available >= required ? 'is-affordable' : 'is-short', 'data-upgrade-cost': id, 'data-cost-source': source, 'data-required': required, 'aria-label': `${nameOf(id)}: in storage ${count(available)}, required ${count(required)}; ${available >= required ? 'enough' : 'short'}` }, `${count(available)} / ${count(required)}`));
  }));
}
let activeInfoPopup = null;
function closeInfoPopup(restoreFocus = false) {
  if (!activeInfoPopup) return false;
  const { trigger, popup } = activeInfoPopup;
  popup.hidden = true;
  trigger.setAttribute('aria-expanded', 'false');
  activeInfoPopup = null;
  if (restoreFocus && trigger.isConnected) {
    trigger._restoringInfoFocus = true;
    trigger.focus({ preventScroll: true });
    trigger._restoringInfoFocus = false;
  }
  return true;
}
function positionInfoPopup() {
  if (!activeInfoPopup) return;
  const { trigger, popup } = activeInfoPopup;
  const anchor = trigger.getBoundingClientRect();
  const width = Math.min(360, innerWidth - 32);
  popup.style.width = `${width}px`;
  const safeTop = Math.max(16, (dialog.querySelector('.dialog-header')?.getBoundingClientRect().bottom || 0) + 8);
  const below = anchor.bottom + 8;
  const belowSpace = Math.max(0, innerHeight - 16 - below);
  const aboveSpace = Math.max(0, anchor.top - safeTop - 8);
  const placeBelow = belowSpace >= aboveSpace;
  // A long explanation scrolls beside its trigger rather than covering the i,
  // so the same button stays reachable for a second tap to close it.
  popup.style.maxHeight = `${Math.max(40, placeBelow ? belowSpace : aboveSpace)}px`;
  const height = popup.getBoundingClientRect().height;
  const left = Math.max(16, Math.min(anchor.right - width, innerWidth - width - 16));
  const top = placeBelow ? below : Math.max(safeTop, anchor.top - height - 8);
  popup.style.left = `${left}px`;
  popup.style.top = `${top}px`;
}
function toggleInfoPopup(trigger, popup) {
  if (activeInfoPopup?.trigger === trigger) { closeInfoPopup(false); return; }
  closeInfoPopup(false);
  activeInfoPopup = { trigger, popup };
  trigger.setAttribute('aria-expanded', 'true');
  popup.hidden = false;
  positionInfoPopup();
}
function activateInfoPopup(trigger, popup) {
  // Hover/focus previews the help; the first tap pins it, the next closes it.
  if (activeInfoPopup?.trigger === trigger && activeInfoPopup.pinned) { closeInfoPopup(false); return; }
  if (activeInfoPopup?.trigger !== trigger) toggleInfoPopup(trigger, popup);
  if (activeInfoPopup?.trigger === trigger) activeInfoPopup.pinned = true;
}
function bindInfoTrigger(trigger, popup) {
  const open = () => {
    if (activeInfoPopup?.trigger === trigger) return;
    closeInfoPopup(false);
    activeInfoPopup = { trigger, popup };
    trigger.setAttribute('aria-expanded', 'true');
    popup.hidden = false;
    positionInfoPopup();
  };
  let dismiss;
  const scheduleClose = () => { clearTimeout(dismiss); dismiss = setTimeout(() => { if (activeInfoPopup?.trigger === trigger && !activeInfoPopup.pinned && !trigger.matches(':hover') && !popup.matches(':hover') && document.activeElement !== trigger && !popup.contains(document.activeElement)) closeInfoPopup(false); }, 140); };
  trigger.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch' && matchMedia('(hover: hover) and (pointer: fine)').matches) { clearTimeout(dismiss); open(); } });
  trigger.addEventListener('pointerleave', scheduleClose);
  trigger.addEventListener('focus', () => { if (!trigger._restoringInfoFocus) open(); });
  trigger.addEventListener('blur', scheduleClose);
  popup.addEventListener('pointerenter', () => clearTimeout(dismiss));
  popup.addEventListener('pointerleave', scheduleClose);
  return trigger;
}
function informationHeading(key, title, ...paragraphs) {
  const popup = el('div', { id: `section-info-${key}`, class: 'upgrade-info-popover', hidden: true, role: 'region', 'aria-label': `${title} information`, 'data-section-help': key },
    el('h4', {}, title), ...paragraphs.map(value => value instanceof Node ? value : el('p', {}, value)));
  const trigger = button('i', () => activateInfoPopup(trigger, popup), { class: 'upgrade-info-toggle section-info-toggle', 'aria-label': `${title} information`, 'aria-expanded': 'false', 'aria-controls': popup.id, 'data-section-info': key });
  bindInfoTrigger(trigger, popup);
  return el('div', { class: 'upgrade-heading' }, el('h3', {}, title), trigger, popup);
}
function menuTourInformation(kind) {
  const topics = tourMenuInformation(kind, language(), {
    cloudAccount: !!devAccount, state,
    simulatedCharity: LOCAL_PREVIEW || Commerce.runtimeCapabilities().environment === 'preprod' || devCloud.local === true
  });
  if (!topics.length) return null;
  const title = uiCopy('About this menu', 'Informacje o tym menu');
  const heading = informationHeading(`menu-${kind}`, title, ...topics.flatMap(topic => [
    el('h4', { 'data-menu-tour-topic': topic.id, 'data-i18n-ignore': '' }, topic.title),
    el('p', { 'data-menu-tour-description': topic.id, 'data-i18n-ignore': '' }, topic.text)
  ]));
  heading.dataset.menuTourInformation = kind;
  heading.querySelector('button').setAttribute('aria-label', title);
  heading.querySelector('[role="region"]').setAttribute('aria-label', title);
  return heading;
}
document.addEventListener('pointerdown', event => {
  if (activeInfoPopup && !activeInfoPopup.trigger.contains(event.target) && !activeInfoPopup.popup.contains(event.target)) closeInfoPopup(false);
}, true);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && activeInfoPopup) {
    event.preventDefault();
    event.stopPropagation();
    closeInfoPopup(true);
  }
}, true);
window.addEventListener('resize', positionInfoPopup, { passive: true });
dialog.addEventListener('scroll', positionInfoPopup, { capture: true, passive: true });
function upgradeRequirementDescription(id) {
  if (canAfford(state, buildingCost(state, id))) return 'All required resources are available.';
  return premiumActive(state) ? 'Use Schedule expected deliveries for materials not yet in storage. Its separate fee is 25% of the missing goods’ base Harbor purchase value; queued costs already include their 10% surcharge.' : 'Collect the full cost in the central warehouse to start this upgrade.';
}
function upgradeHeading(id, title) {
  const popup = el('div', { id: `upgrade-info-${id}`, class: 'upgrade-info-popover', hidden: true, role: 'region', 'aria-label': 'Upgrade information', 'data-upgrade-help': id, 'data-upgrade-popover': id },
    el('h4', {}, 'Upgrade information'),
    el('p', {}, 'Upgrade materials come from the central warehouse and coins from the treasury. Queued orders add 10% to the full cost; the displayed resource totals already include this whenever the order must queue.'),
    el('p', { 'data-upgrade-transport': id }, upgradeTransportDescription(id)),
    el('p', { 'data-upgrade-requirements': id }, upgradeRequirementDescription(id)),
    el('p', {}, 'The current level remains active until the upgrade is complete. Production, transport and timers continue while you are away.'));
  if (PRODUCTION_RECIPES[id]) popup.append(el('h4', {}, 'Premium'), ...premiumInformationParagraphs().map(text => el('p', {}, text)));
  const trigger = button('i', () => activateInfoPopup(trigger, popup), { class: 'upgrade-info-toggle', 'aria-label': 'Upgrade information', 'aria-expanded': 'false', 'aria-controls': popup.id, 'data-upgrade-info': id });
  bindInfoTrigger(trigger, popup);
  return el('div', { class: 'upgrade-heading' }, el('h3', {}, title), trigger, popup);
}
function localStorageText(id) {
  const building = state.buildings[id];
  return `${count(building.ready)} / ${count(producerCapacity(state, id))} / ${count(producerCapacity(state, id, building.level + 1))}`;
}
function nextProductionDelivery(id) {
  const indices = Logistics.activeWorkerIndices?.(state, id) || Array.from({ length: activeCrew(id) }, (_, index) => index);
  const cycle = 3600 / Math.max(1, ownProductionRate(id));
  const people = state.residents.filter(person => person.workplace === id);
  const times = indices.map(index => Math.max(0, cycle - (state.buildings[id].workProgress?.[index] || 0)) / (productionSpeed(id) * (Residents.residentHasHousing(state, people[index]) ? 1 : .5)));
  const seconds = Math.min(...times);
  const units = times.filter(value => Math.abs(value - seconds) < 1e-6).length;
  const recipe = PRODUCTION_RECIPES[id], inputLimit = recipe.input ? Math.floor(Logistics.centralAvailable(state, recipe.input) / recipe.amount) : Infinity;
  return { seconds, units: Math.min(units, inputLimit, Math.max(0, producerCapacity(state, id) - state.buildings[id].ready)), resource: recipe.output };
}
function productionTimerText(id) {
  const building = state.buildings[id], recipe = PRODUCTION_RECIPES[id];
  if (!building.workers) return 'Waiting for workers';
  if (!activeCrew(id)) { const arrivals = state.residents.filter(person => person.workplace === id && person.arrivalRemaining > 0); return arrivals.length ? `Workers arrive in ${durationText(Math.min(...arrivals.map(person => person.arrivalRemaining)))}` : 'Waiting for workers'; }
  if (building.ready >= producerCapacity(state, id)) return 'Storage full';
  if (recipe.input && Logistics.centralAvailable(state, recipe.input) < recipe.amount) return `Waiting for ${nameOf(recipe.input)}`;
  const next = nextProductionDelivery(id);
  return `${count(next.units)} ${nameOf(next.resource)} to local storage in ${durationText(next.seconds)}`;
}
function buildingStatus(id) {
  const building = state.buildings[id], recipe = PRODUCTION_RECIPES[id];
  if (!building.level) return { kind: 'waiting', label: 'Not built', detail: 'Build this site to begin.' };
  if(Development.isDevelopment(state)&&Development.Provisions.availableRecipes(state,id).length){const assignments=Development.Provisions.productionAssignments(state,id).filter(row=>row.workers>0);if(!building.workers||!activeCrew(id))return {kind:'waiting',label:'Oczekiwanie na pracowników',detail:'Przydziel mieszkańców i poczekaj, aż dotrą do budynku.'};const blocked=assignments.length&&assignments.every(row=>DevelopmentLogistics.developmentProductionBlocked(state,id,row.recipeId));return {kind:blocked?'blocked':'working',label:blocked?'Produkcja wstrzymana':'Produkcja',detail:blocked?'Sprawdź składniki w magazynie lokalnym oraz miejsce na gotowe towary.':assignments.map(row=>`${row.workers} os.: ${Object.keys(row.outputs).map(nameOf).join(', ')}`).join(' · ')};}
  if (recipe) {
    if (building.ready >= producerCapacity(state, id)) return { kind: 'blocked', label: 'Storage full', detail: 'Waiting for carriers to collect local goods.' };
    if (!building.workers || !activeCrew(id)) return { kind: 'waiting', label: 'Waiting for workers', detail: building.workers ? productionTimerText(id) : 'Assign a free resident from Home to start production.' };
    if (recipe.input && Logistics.centralAvailable(state, recipe.input) < recipe.amount) return { kind: 'waiting', label: 'Waiting for resources', detail: `${recipe.amount} ${nameOf(recipe.input)} needed from central storage per unit.` };
    return { kind: 'working', label: 'Producing', detail: productionTimerText(id) };
  }
  if (WORKPLACE_IDS.includes(id)) {
    if (!workplaceUnlocked(state, id)) return { kind: 'waiting', label: 'Locked', detail: `Available at Town Hall level ${id === 'market' ? 2 : 4}.` };
    if (!building.workers || !activeCrew(id)) {
      const arrivals = state.residents.filter(person => person.workplace === id && person.arrivalRemaining > 0);
      return { kind: 'waiting', label: 'Waiting for workers', detail: arrivals.length ? `Arriving in ${durationText(Math.min(...arrivals.map(person => person.arrivalRemaining)))}` : 'Assign free residents from Home.' };
    }
    const trips = state.haulTrips?.[id] || [];
    if (trips.length) return { kind: 'working', label: 'Delivering', detail: `${trips.length} ${trips.length === 1 ? 'delivery' : 'deliveries'} in progress · next completes in ${durationText(Math.min(...trips.map(trip => trip.remaining)) / (Logistics.transportEfficiency?.(state) || productionMultiplier(state)))}` };
    if (id === 'warehouse' && warehouseUsed(state) >= warehouseLimits(state).total) return { kind: 'blocked', label: 'Storage full', detail: 'Carriers are waiting for space or a delivery order.' };
    return { kind: 'waiting', label: 'Waiting for goods', detail: `${activeCrew(id)} carriers ready for their next delivery.` };
  }
  if (id === 'house') return { kind: unhousedResidents(state) ? 'blocked' : 'ready', label: unhousedResidents(state) ? 'Overcrowded' : 'Housing available', detail: `${count(state.population)} residents · ${count(housingCapacity(state))} beds` };
  if (id === 'chapel') return { kind: state.blessingRemaining > 0 || state.chapelRemaining > 0 ? 'working' : 'ready', label: state.blessingRemaining > 0 ? 'Blessing active' : state.chapelRemaining > 0 ? 'Upgrade bonus active' : 'Ready for a blessing', detail: blessingDescription() };
  if (id === 'lighthouse') { const visitors = (state.lighthouseVisits || []).reduce((sum, group) => sum + group.residentIds.length, 0); return { kind: visitors ? 'working' : 'ready', label: visitors ? 'Welcoming visitors' : 'Ready for visitors', detail: `${count(visitors)} residents visiting${state.lighthouseRemaining > 0 ? ' · Upgrade bonus active' : ''}` }; }
  return { kind: 'ready', label: 'Managing the island', detail: `Level ${state.buildings.townhall.level} · ${count(state.population)} residents` };
}
function updateBuildingStatus(node, id) {
  const status = buildingStatus(id);
  node.dataset.status = status.kind;
  node.querySelector('[data-status-label]').textContent = status.label;
  node.querySelector('[data-status-detail]').textContent = status.detail;
}
function buildingStatusBanner(id) {
  const node = el('div', { class: 'building-status-banner', role: 'status', 'data-building-status': id }, el('strong', { 'data-status-label': '' }), el('small', { 'data-status-detail': '' }));
  updateBuildingStatus(node, id);
  return node;
}
function releasableWorkers(id) { return state.residents.filter(person => person.workplace === id && !person.pendingRelease).length; }
function workerCountText(id) {
  const pending = state.residents.filter(person => person.workplace === id && person.pendingRelease).length;
  return `${count(state.buildings[id].workers)}${pending ? ` (−${count(pending)})` : ''}`;
}
function workerStat(id, readonly = false) {
  const building = state.buildings[id];
  return el('div', { class: 'stat producer-workers' }, el('small', {}, 'Workers'),
    el('div', { class: 'producer-workers-row' },
      el('div', { class: 'labelled-values worker-values', 'aria-label': Development.isDevelopment(state)?uiCopy('Assigned workers / available residents / building worker limit','Przydzieleni pracownicy / dostępni mieszkańcy / limit pracowników budynku'):'Assigned workers / free residents at Home / building worker limit' },
        labelledValue(workerCountText(id), 'Assigned', { 'data-worker-count': id }),
        labelledValue(freeWorkers(state), Development.isDevelopment(state)?uiCopy('Available','Dostępni'):'Free at home', { 'data-worker-free': id }),
        labelledValue(workerLimit(state, id), 'Max workers', { 'data-worker-limit': id })),
      readonly ? null : el('div', { class: 'producer-worker-controls' },
        button('−', () => perform({ type: 'assign', building: id, delta: -1 }), { class: 'producer-worker-button', disabled: releasableWorkers(id) === 0, 'data-worker-building': id, 'data-worker-delta': -1, 'aria-label': `Release worker: ${titleOf(id)}` }),
        button('+', () => perform({ type: 'assign', building: id, delta: 1 }), { class: 'producer-worker-button', disabled: freeWorkers(state) <= 0 || building.workers >= workerLimit(state, id), 'data-worker-building': id, 'data-worker-delta': 1, 'aria-label': `Assign worker: ${titleOf(id)}` }))));
}
function labelledValue(value, label, attrs = {}) {
  return el('span', { class: 'labelled-value' }, el('strong', attrs, typeof value === 'string' ? value : count(value)), el('small', {}, label));
}
function localStockValues(id) {
  const building = state.buildings[id];
  return el('div', { class: 'labelled-values storage-values', 'data-local-buffer': id, 'data-value': building.ready, 'data-limit': producerCapacity(state, id), 'aria-label': 'In stock / current capacity / capacity after the next upgrade' },
    labelledValue(building.ready, 'In stock', { 'data-local-current': id }),
    labelledValue(producerCapacity(state, id), 'Current cap.', { 'data-local-capacity': id }),
    labelledValue(producerCapacity(state, id, building.level + 1), 'Next level cap.', { 'data-local-next': id }));
}
function updateLocalStockValues(node, id) {
  const current = node.querySelector('[data-local-current]');
  if (!current) { node.textContent = localStorageText(id); return; }
  current.textContent = count(state.buildings[id].ready);
  node.querySelector('[data-local-capacity]').textContent = count(producerCapacity(state, id));
  node.querySelector('[data-local-next]').textContent = count(producerCapacity(state, id, state.buildings[id].level + 1));
}

function productionInfo(id) {
  const recipe = PRODUCTION_RECIPES[id];
  const popup = el('div', { id: `production-info-${id}`, class: 'upgrade-info-popover production-info-popover', hidden: true, role: 'region', 'aria-label': 'Production information', 'data-production-help': id, 'data-production-popover': id },
    el('h4', {}, 'Production information'),
    el('p', { 'data-i18n-ignore': '' }, productionDescriptionText(id)),
    el('p', {}, `Product: ${nameOf(recipe.output)}. Potential output: `, el('strong', { 'data-local-rate': id }, localProductionRate(id))),
    recipe.input ? el('p', {}, `Each ${nameOf(recipe.output).toLocaleLowerCase('en-US')} requires ${recipe.amount} ${nameOf(recipe.input).toLocaleLowerCase('en-US')} from the central warehouse (2:1).`) : null,
    el('p', {}, uiCopy('Real play doubles production, taxes and carrying speed for five minutes after input. Then the multiplier is ×1, and only time after 48 hours without play uses ×0.5. Hunger halves output immediately. The Lighthouse doubles material production independently; Farm fertilizer adds its own temporary bonus. The potential output above includes the current multipliers.', 'Rzeczywiste działanie podwaja produkcję, podatki i szybkość przewozu na pięć minut. Potem mnożnik wynosi ×1, a dopiero czas po 48 godzinach bez gry jest liczony z ×0,5. Głód od razu zmniejsza wydajność o połowę. Latarnia niezależnie podwaja produkcję materiałów, a nawóz Farmy daje osobną czasową premię. Powyższa wydajność potencjalna uwzględnia aktualne mnożniki.')),
    el('p', {}, uiCopy('Local storage holds 200 items per building level. Values show stock / current capacity / next-level capacity. Carriers carry one material type per trip, up to their load limit. The base round trip takes five minutes; paths improve speed and, from level 3, load. Workplace levels also improve load; the Warehouse contribution stops growing at level 24.', 'Magazyn lokalny mieści 200 sztuk na poziom budynku. Wartości pokazują zapas / obecną pojemność / pojemność kolejnego poziomu. Tragarz przewozi jeden rodzaj materiału na kurs, do swojej ładowności. Podstawowy kurs w obie strony trwa pięć minut; ścieżki zwiększają szybkość, a od poziomu 3 także ładowność. Poziomy miejsca pracy również zwiększają ładowność; wpływ poziomu Magazynu przestaje rosnąć na poziomie 24.')),
    el('p', { 'data-full-penalty': id }, fullPenaltyDescription(id)),
    el('p', {}, 'A production blockage gives its assigned workers −10 happiness, then another −10 every 24 hours, down to −50 from this penalty. Releasing a worker resets their blockage timer while they return home.'),
    el('p', {}, 'Releasing a worker discards their unfinished unit. They take 2 minutes to return home and cannot work or be reassigned during that journey.'));
  const trigger = button('i', () => activateInfoPopup(trigger, popup), { class: 'upgrade-info-toggle production-info-toggle', 'aria-label': 'Production information', 'aria-expanded': 'false', 'aria-controls': popup.id, 'data-production-info': id });
  bindInfoTrigger(trigger, popup);
  return [trigger, popup];
}
function producerSummary(id) {
  const building = state.buildings[id];
  const [info, popup] = productionInfo(id);
  const level = stat('Level', building.level);
  level.classList.add('producer-level');
  return el('div', { class: 'stat-grid producer-summary', 'data-production-summary': id },
    level,
    el('div', { class: 'stat producer-storage' },
      el('div', { class: 'producer-storage-heading' }, el('small', {}, 'Storage'), info),
      localStockValues(id),
      el('small', { class: 'producer-next-unit', 'data-work-progress': id }, productionTimerText(id)), popup),
    workerStat(id));
}

function buildingPanel(id) {
  if (Development.isDevelopment(state) && DEVELOPMENT_BUILDINGS[id]) {
    const content = renderDevelopmentBuildingPanel(id, developmentPanelOptions());
    const current = state.buildings[id];
    content.dataset.buildingSignature = `${current.level}:${(current.construction || current.premiumService)?.stage || ''}`;
    return content;
  }
  if (id === 'theatre') return theatrePanel();
  const data = BUILDINGS[id];
  const value = state.buildings[id];
  const isProducer = productionBuildings.includes(id);
  const content = el('div', { class: 'building-panel', 'data-building-panel': id, 'data-building-signature': `${value.level}:${(value.construction || value.premiumService)?.stage || ''}` },
    el('p', { class: 'building-purpose', 'data-building-purpose': id }, buildingPurpose(id,language(),state)));
  const main = el('section', { class: 'building-main', 'aria-label': 'Building details' });
  const upgrades = el('section', { class: 'building-upgrade-column', 'aria-label': 'Construction and Premium' });
  if (!['townhall', 'house'].includes(id) && !(id === 'lighthouse' && !value.level)) main.append(buildingStatusBanner(id));
  if (isProducer) main.append(Development.isDevelopment(state)?el('div',{class:'stat-grid'},stat('Level',value.level),workerStat(id)):producerSummary(id));
  else if (['townhall', 'house'].includes(id)) main.append(compactSettlementSummary(id));
  else main.append(el('div', { class: 'stat-grid building-basic-summary' },
    stat('Level', value.level || 'Ruins'),
    id === 'lighthouse' && value.level ? stat('Stage', lighthouseLevelName(value.level)) : null));
  if (WORKPLACE_IDS.includes(id) && !isProducer) main.append(workerStat(id));
  if (id === 'townhall') {
    const effects = activeEffectsPanel();
    effects.classList.add('building-effects-preview');
    main.append(effects, el('div', { class: 'building-quick-actions' },
      button('All bonuses and penalties', () => openPanel('effects'), { class: 'action secondary' }),
      button('Construction and queue', () => openPanel('construction'), { class: 'action secondary', 'data-construction-entry': '' }),
      button(uiCopy('Your islands', 'Twoje wyspy'), () => openPanel('archipelago'), { class: 'action secondary', 'data-archipelago-entry': '' })));
  }
  if (id === 'lighthouse') main.append(button(uiCopy('Current missions', 'Aktualne Misje'), () => openPanel('tasks'), { class: 'action secondary', 'data-lighthouse-missions-entry': '' }));
  if (id === 'warehouse') {
    const limits = warehouseLimits(state);
    main.append(el('div', { class: 'stat-grid building-warehouse-summary' }, stat('Storage used', el('span', {}, el('span', { 'data-logistics-stat': 'used' }, count(warehouseUsed(state))), ' / ', el('span', { 'data-logistics-stat': 'total' }, count(limits.total)))), stat('Capacity per resource', el('span', { 'data-logistics-stat': 'per-resource' }, count(limits.perResource))), stat('Transport capacity', el('span', { 'data-logistics-stat': 'carrier-rate' }, transportRate('warehouse')))));
  }
  if (id === 'house') main.append(houseAssignmentPanel(), houseHappinessPanel());
  let chapelCare = null;
  if (id === 'chapel') {
    const blessings = compactBlessingPanel();
    chapelCare = blessings.querySelector('[data-chapel-grace-wrath]');
    chapelCare?.remove();
    if (chapelCare) chapelCare.classList.add('info-card');
    main.append(blessings);
  }
  if (id === 'lighthouse') main.append(el('p', { class: 'notice', 'data-lighthouse-bonus': '' }, lighthouseDescription()), button('Lighthouse visits', () => openPanel('building-details', id), { class: 'action secondary', disabled: !value.level }));
  if(id==='dock'&&Development.isDevelopment(state))main.append(button('Darowizna sojusznikowi',()=>openPanel('gifts'),{class:'action secondary','data-v32-gifts-open':''}));
  if (id === 'dock') main.append(button('Open Harbor orders', () => openPanel('trade'), { class: 'action secondary' }), button(uiCopy('I help — charity port', 'Pomagam — port dobroczynności'), () => openPanel('charity'), { class: 'action secondary', 'data-open-charity': '' }));
  if (id === 'market') main.append(button('Open Market exchange', () => openPanel('market'), { class: 'action secondary', 'data-market-entry': '', disabled: !workplaceUnlocked(state, id) }));
  const cost = buildingCost(state, id);
  const maxLevel = value.level >= data.maxLevel;
  const eligibility = upgradeEligibility(state, id);
  const townhallLocked = !maxLevel && !eligibility.ok;
  if (value.construction || value.premiumService) {
    main.append(el('p', { class: 'notice compact-project-status construction-status', 'data-construction-status': id }, constructionDescription(id)));
  }
  const upgradeButton = button(maxLevel ? 'Maximum level' : value.level ? 'Upgrade' : 'Build', () => Development.isDevelopment(state)?openDevelopmentConstruction(id):perform({ type: value.level ? 'upgrade' : 'build', building: id }), { disabled: maxLevel || townhallLocked || !canAfford(state, cost), 'data-upgrade-building': id });
  const upgradeSection = card(upgradeHeading(id, maxLevel ? 'Fully upgraded' : value.construction ? `Next level: ${plannedLevel(state, id) + 1}` : value.level ? 'Building upgrade' : 'Construction'),
    maxLevel ? null : upgradeCostView(cost),
    townhallLocked ? el('p', { class: 'notice building-lock', 'data-upgrade-lock': id, 'data-i18n-ignore': '' }, upgradeEligibilityMessage(eligibility)) : null,
    el('div', { class: 'ordinary-upgrade-action' }, upgradeButton, producerUpgradeTimes(id)),
    townhallLocked && id !== 'townhall' ? button('Upgrade Town Hall', () => openPanel('building', 'townhall'), { class: 'action secondary' }) : null,
    id === 'townhall' && plannedLevel(state, id) >= 3 ? townhallPopulationRequirement() : null);
  upgradeSection.dataset.buildingUpgrade = id;
  upgrades.append(upgradeSection);
  const premiumSection = compactBuildingPremium(id);
  if (Development.isDevelopment(state) && isProducer) main.append(premiumSection);
  else upgrades.append(premiumSection);
  if (id === 'house') upgrades.append(prayerPanel());
  if (chapelCare) upgrades.append(chapelCare);
  const project = value.construction || value.premiumService;
  if (project?.stage === 'building' && !project.premiumService) upgrades.append(el('div', { class: 'compact-project-actions' }, (Activities.quoteAccelerationOptions?.(state, project.order) || []).map(({ percent }) => quotedButton(percent === 100 ? 'Finish construction now' : `Shorten building time by ${percent}%`, () => Activities.quoteAcceleration?.(state, project.order, percent), { type: 'premiumAccelerate', project: project.order, percent }, { class: 'action secondary', 'data-premium-percent': percent }))));
  else if (project?.stage === 'transport') upgrades.append(premiumTransportButton({ route: 'construction', project: project.order }));
  if (premiumActive(state) && !canAfford(state, cost)) upgrades.append(quotedButton('Schedule expected deliveries', () => Activities.quoteForecastPlan?.(state, id, { buildingCost }), { type: 'forecastPlan', building: id }, { class: 'action secondary', 'data-premium-forecast': id }));
  if (Development.isDevelopment(state)) {
    const options = developmentPanelOptions({withoutBuildingControls:true});
    options.context.compactProductionHelp = true;
    const production = renderProductionControls(id,options);
    if (production) {
      upgrades.append(production);
      main.append(card(el('h3', {}, uiCopy('Production rules', 'Zasady produkcji')),
        note('Każdą osobę przydziel do jednego produktu.'),
        note('Przed zmianą produktu zmniejsz dotychczasowy przydział, a następnie przydziel wolne osoby do nowego produktu.')));
    }
    if (id !== 'warehouse') { const transport=renderTransportControls(id,developmentPanelOptions()); if(transport)main.append(transport); }
  }
  if(Development.isDevelopment(state)&&language()==='pl'){
    const paragraphs=developmentBuildingInformation(id,state);
    if(paragraphs.length)upgrades.append(el('details',{class:'v32-info info-card','data-building-information':id},el('summary',{},'Informacje o budynku'),...paragraphs.map(value=>el('p',{},value))));
  }
  content.append(el('div', { class: 'building-layout' }, main, upgrades));
  if (id === 'warehouse' && Development.isDevelopment(state)) content.append(warehouseControlSections());
  const detailsEntry = !Development.isDevelopment(state) ? 'More building details' : id === 'house' ? uiCopy('Resident purchases, visits and roster', 'Zakup, wizyty i lista mieszkańców') : id === 'townhall' ? uiCopy('Milestones and island events', 'Osiągnięcia i wydarzenia wyspy') : null;
  if (detailsEntry) content.append(el('footer', { class: 'building-navigation' }, button(detailsEntry, () => openPanel('building-details', id), { class: 'action secondary', 'data-building-more': id })));
  return content;
}
function compactBuildingPremium(id) {
  const content = card(informationHeading(`compact-premium-${id}`, 'Premium building options', ...premiumInformationParagraphs()),
    el('div', { class: 'compact-premium-actions' }, quotedButton('Buy building package', () => Activities.quotePremiumBuilding?.(state, id, { buildingCost }), { type: 'premiumBuyBuilding', building: id }, { 'data-premium-buy': id }), paymentButton({ kind: 'building', building: id }),
      PRODUCTION_RECIPES[id] ? premiumTransportButton({ route: 'producer', building: id }, { payment: false }) : null));
  content.classList.add('compact-building-premium');
  return content;
}
function compactBlessingPanel() {
  return card(informationHeading('compact-blessings', 'Blessings', 'A manual blessing grants +50 of every resource and +20 happiness for one hour. One free use renews at Warsaw midnight and does not accumulate. Paid and ad uses share a four-hour cooldown after the previous paid or ad effect ends.', chapelCareDescription()),
    chapelGraceWrathPanel(),
    el('div', { class: 'stat-grid' }, stat('Free daily use', el('span', { 'data-daily-blessing-remaining': '' }, dailyBlessing().remaining)), stat('Paid blessing cooldown', el('span', { 'data-compact-blessing-cooldown': '' }, durationText(state.paidBlessingCooldownRemaining || 0)))),
    el('div', { class: 'building-quick-actions' },
      button('Activate free blessing', () => perform({ type: 'blessing' }), { disabled: state.blessingRemaining > 0 || !dailyBlessing().available, 'data-blessing': '' }),
      button(`Paid blessing · ${count(100 * state.buildings.chapel.level)} coins`, () => perform({ type: 'paidBlessing' }), { class: 'action secondary', disabled: state.blessingRemaining > 0 || state.resources.coins < 100 * state.buildings.chapel.level || (state.paidBlessingCooldownRemaining || 0) > 0, 'data-paid-blessing': '' }), adBlessingButton(), paymentButton({ kind: 'blessing' })));
}
function warehouseDispatchSummary() {
  const status = Logistics.warehouseDispatchStatus(state);
  return uiCopy(`Assigned: ${status.assignedCrew}. Ready: ${status.readyCrew}. Construction crew: ${status.constructionCrew}. Pickup support: ${status.utilityCrew}.`,
    `Przydzieleni: ${status.assignedCrew}. Na miejscu: ${status.readyCrew}. Dostawy na budowę: ${status.constructionCrew}. Odbiór towarów: ${status.utilityCrew}.`);
}
function buildingDetailsPanel(id) {
  const building = state.buildings[id];
  const content = el('div', { class: 'building-details-panel', 'data-building-details': id, 'data-building-signature': `${building.level}:${(building.construction || building.premiumService)?.stage || ''}` }, el('p', { class: 'building-purpose' }, buildingPurpose(id,language(),state)));
  if (id === 'townhall') content.append(levelSharePanel(), worldEventsPanel(), activeEffectsPanel(), el('p', { class: 'notice', 'data-construction-summary': '' }, constructionSummary()), button('Construction and queue', () => openPanel('construction'), { class: 'action secondary' }));
  if (id === 'house') content.append(residentPurchasePanel(), rules('Lighthouse visits', visitsPanel()), residentRoster());
  if (id === 'warehouse') {
    if (Development.isDevelopment(state)) content.append(warehouseControlSections());
    else content.append(carrierJobsPanel(), warehouseOverview(), el('p', { class: 'notice', 'data-i18n-ignore': '', 'data-warehouse-dispatch-summary': '' }, warehouseDispatchSummary()), transportPriorityPanel());
  }
  if (id === 'market') content.append(marketPanel());
  if (id === 'dock') content.append(button('Open Harbor orders', () => openPanel('trade')), note('Harbor workers carry goods between central storage, Harbor storage and the ship.'));
  if (id === 'chapel') content.append(blessingPanel());
  if (id === 'lighthouse') content.append(el('div', { class: 'stat-grid' }, stat('Level', state.buildings[id].level || 'Ruins'), stat('Stage', lighthouseLevelName(state.buildings[id].level))), visitsPanel());
  if (Development.isDevelopment(state)&&Development.Provisions.availableRecipes(state,id).length)content.append(productionCard(id));
  else if (PRODUCTION_RECIPES[id]) content.append(productionCard(id), el('p', { class: 'notice', 'data-i18n-ignore': '' }, productionDescriptionText(id)));
  const project = state.buildings[id].construction || state.buildings[id].premiumService;
  if (project) content.append(card(el('h3', {}, 'Delivered building materials'), projectDeliveryView(project), el('p', { 'data-project-status': project.order }, projectDescription(project))));
  return content;
}
function stat(label, value) { return el('div', { class: label === 'Level' ? 'stat level-stat' : 'stat' }, el('small', {}, label), el('strong', {}, value)); }
function lighthouseDescription() {
  return state.lighthouseRemaining > 0 ? `Lighthouse upgrade bonus: everyone has 100 happiness points and material production ×2. Remaining: ${durationText(state.lighthouseRemaining)}.` : 'Complete a Lighthouse level to give everyone 100 happiness points and material production ×2 for 24 hours × that level.';
}

function worldEventsPanel() {
  const rows = WorldEvents.worldEventRows?.(state, language()) || [];
  if (!rows.length) return null;
  return card(el('h3', {}, uiCopy('Island events', 'Wydarzenia na wyspie')),
    ...rows.map(row => el('div', { class: `world-event-row ${row.polarity}`, 'data-world-event': row.id, 'data-i18n-ignore': '' }, el('strong', {}, row.title), el('p', {}, row.description), row.remaining > 0 ? el('small', {}, durationText(row.remaining)) : null)));
}
function objectivePanel() {
  return el('div', {}, note(gameGoal().description),
    el('div', { class: 'panel-grid' }, button('Buildings', () => openPanel('buildings')), button('Residents and happiness', () => openPanel('residents')), button('Warehouse and transport', () => openPanel('resources')), button('Tasks', () => openPanel('tasks'))));
}
function buildingsPanel() {
  return el('div', {}, note(`Town Hall level ${state.buildings.townhall.level} allows other buildings to reach the same level.`),
    el('div', { class: 'panel-grid' }, BUILDING_DOCK_ORDER.map(id => card(el('h3', {}, titleOf(id)), el('p', { 'data-building-purpose': id }, buildingPurpose(id,language(),state)), el('p', {}, `Level ${state.buildings[id].level} / ${buildingLevelLimit(state, id)}`), button('Details and upgrades', () => openPanel('building', id))))));
}
function resourcesPanel(selected) {
  const development = Development.isDevelopment(state);
  return el('div', {}, note(warehousePurpose()), resourceNotationPanel(), selected === 'food' && !development ? feedingPanel() : null, selected ? note(`${nameOf(selected)} — stock in the ${selected === 'coins' ? 'treasury' : 'central warehouse'}: ${count(state.resources[selected])}.`) : null,
    selected === 'coins' ? card(el('h3', {}, 'Treasury'),
      stat('Coins', el('span', { 'data-stock': 'coins' }, count(state.resources.coins))),
      note('Coins are stored separately and do not use goods storage.'),
      treasuryIncomeDescription(),
      button('Open House', () => openPanel('building', 'house'), { class: 'action secondary' })) : null,
    development ? warehouseControlSections() : warehouseOverview(),
    button('Trade at the harbor', () => openPanel('trade')), button('Warehouse and carriers', () => openPanel('building', 'warehouse'), { class: 'action secondary' }),
    el('h3', {}, 'Production and transport'),
    note(Development.isDevelopment(state)?'Gospodarstwo dostarcza zboże, warzywa, a od poziomu 2 również żywiec i surowe mleko. Młyn przerabia zboże na mąkę, Piekarnia wypieka chleb i ciasto, a pozostałe zakłady mają własne receptury. Tragarze wożą składniki i gotowe wyroby między magazynami.':'Farm → grain → Windmill → food. Lumber Camp → wood → Sawmill → planks. Quarry → stone. Carriers deliver finished goods from buildings to the warehouse.'),
    el('div', { class: 'panel-grid' }, productionBuildings.map(id => productionCard(id, true))), development ? null : transportPriorityPanel());
}
function resourceNotationPanel() {
  return card(el('h3', {}, uiCopy('Reading resource cards', 'Jak czytać karty zasobów')),
    el('p', { class: 'notice', 'data-resource-notation': '', 'data-i18n-ignore': '' }, uiCopy(
      'Example: Stone 0 / 537 (0), → 0 units/h means 0 units in the Quarry’s local store, 537 stored in the central Warehouse, 0 in transport and a current hourly balance of zero. The hourly line is the net balance at the current crew and bonuses; an up or down arrow shows growth or consumption.',
      'Jak czytać „Kamień 0 / 537 (0)”? Pierwsza liczba to kamień czekający przy kamieniołomie. Druga pokazuje zapas w magazynie centralnym, a liczba w nawiasie — ilość w transporcie. W tym przykładzie masz więc 537 sztuk w magazynie i nic w drodze. Wiersz „→ 0 szt./h” oznacza, że przy obecnej liczbie pracowników i aktywnych bonusach zapas nie rośnie ani nie maleje. Strzałka w górę pokazuje przyrost, a w dół — ubywanie zasobu.')),
    el('p', { class: 'notice', 'data-i18n-ignore': '' }, uiCopy('Reward stock is already spendable in central storage even above ordinary capacity. It is not a second shipment waiting to arrive.', 'Materiały z nagród trafiają od razu do magazynu centralnego i możesz je od razu wydawać. Nie zajmują miejsca przeznaczonego na zwykłe dostawy, więc łączny zapas może przekroczyć limit magazynu. Nie musisz czekać na ich dowóz.')));
}
function treasuryIncomeDescription() {
  return el('section', { class: 'treasury-income', 'data-treasury-income': '', 'data-i18n-ignore': '' },
    el('h4', {}, uiCopy('Taxes, advertisements and minigames', 'Podatki, reklamy i minigry')),
    el('p', {}, uiCopy('Taxes are paid by residents who have actually reached their assigned workplace: each assigned resident who has arrived pays 1 coin per hour before bonuses, including during a production blockage or while waiting for cargo. Available residents, people walking to work, Lighthouse visitors and people returning Home do not pay. A recalled carrier carrying a load continues paying until leaving the workplace. Active play doubles this income; after 48 hours without play it halves. The Chapel upgrade bonus doubles tax income while it lasts.', 'Każdy mieszkaniec, który dotarł do swojego miejsca pracy, płaci 1 monetę podatku na godzinę przed doliczeniem bonusów. Płaci także wtedy, gdy produkcja stoi lub czeka na ładunek. Mieszkańcy w domu, w drodze do pracy, na zwiedzaniu latarni i wracający do domu nie płacą podatków. Tragarz odwołany z pracy kończy dostawę i płaci do chwili opuszczenia stanowiska. Podczas aktywnej gry dochód jest dwukrotnie większy. Po 48 godzinach bez gry spada o połowę. Bonus za rozbudowę kaplicy dodatkowo podwaja podatki przez cały czas swojego działania.')),
    el('p', {}, uiCopy('Optional rewarded ads grant the displayed material bonus, blessing or extra expedition time only after completion. Standard invitations use active play time: first an ad offer after 4–8 minutes, then a choice of minigame or material bonus. With the no-ads entitlement the same eligible bonus can be collected without a film, with the same limits. DEV advertisements and payments are explicitly simulated.', 'Po obejrzeniu reklamy odbierzesz wskazaną wcześniej nagrodę: materiały, błogosławieństwo albo dodatkowy czas ekspedycji. Pierwszą propozycję reklamy zobaczysz po 4–8 minutach aktywnej gry. Później gra zaproponuje wybór minigry lub materiałów. Jeśli masz opcję „bez reklam”, odbierzesz taki sam dostępny bonus bez oglądania filmu; limity pozostają te same. Na DEV reklamy i płatności są oznaczone jako symulacja.')),
    el('p', {}, uiCopy('Expeditions let you choose Marble maze or Picture triples. Round rewards are 50, 100, 200, 400 coins before time penalties, so the accumulated pots are 50, 150, 350, 750. Cash out to keep the pot or risk it in the next round; losing or running out of time clears the unclaimed pot. Buying additional time is voluntary.', 'Wybierz jedną z dwóch minigier: kulki w labiryncie albo dopasowywanie trójek. Za kolejne wygrane rundy dostaniesz 50, 100, 200 i 400 monet, pomniejszone o karę za czas. Przed tym potrąceniem uzbierasz więc kolejno 50, 150, 350 i 750 monet. Przed następną rundą możesz wypłacić zebraną pulę albo zagrać dalej, ryzykując jej utratę. Jeśli przegrasz lub skończy się czas, niewypłacone monety przepadną. Dodatkowe sekundy możesz dokupić, jeśli chcesz.')));
}
function houseAssignmentPanel() {
  return card(el('h3', {}, uiCopy('Residents and work', 'Mieszkańcy i praca')),
    note(uiCopy('Assign or recall workers in one place. Happy residents attract new settlers; the Town Hall sets the population limit and the House provides beds.', 'W jednym miejscu przydzielisz mieszkańców do wszystkich miejsc pracy lub odwołasz ich do domu. Szczęście przyciąga nowych osadników, Ratusz wyznacza limit mieszkańców, a Dom zapewnia łóżka.')),
    button(uiCopy('Manage workers', 'Zarządzaj pracownikami'), () => openPanel('workers'), { class: 'action secondary', 'data-manage-workers': '' }));
}
function townhallPopulationRequirement() {
  const rule = Logistics.townhallPopulationRequirement(state);
  return el('p', { class: 'notice', 'data-townhall-population-prerequisite': '', 'data-i18n-ignore': '' }, uiCopy(`Town Hall upgrade to level ${rule.targetLevel}: ${rule.populationCurrent} / ${rule.populationRequired} required residents. From 3 → 4 onward, the requirement is 75% of the preceding level’s population capacity (${rule.populationCapacity} at level ${rule.populationLevel}). Queued upgrades use the level they are ordered for. This rule applies only to the Town Hall.`, `Awans Ratusza na poziom ${rule.targetLevel}: ${rule.populationCurrent} / ${rule.populationRequired} wymaganych mieszkańców. Od awansu 3 → 4 potrzeba 75% limitu ludności poprzedniego poziomu (${rule.populationCapacity} na poziomie ${rule.populationLevel}). Kolejka sprawdza poziom, na który zamawiasz rozbudowę. Ta zasada dotyczy tylko Ratusza.`));
}
function upgradeEligibilityMessage(eligibility) {
  return eligibility?.code === 'townhall-population' ? uiCopy(eligibility.message, `Awans Ratusza na poziom ${eligibility.targetLevel} wymaga co najmniej ${eligibility.populationRequired} mieszkańców (75% limitu poziomu ${eligibility.populationLevel}). Obecnie: ${eligibility.populationCurrent}.`) : text(eligibility?.message || '');
}
function productionCard(id, navigation = false) {
  if(Development.isDevelopment(state)){
    const content=card(el('h3',{},titleOf(id)),el('p',{},buildingPurpose(id,language(),state)),renderProductionControls(id,developmentPanelOptions({withoutBuildingControls:true})));
    if(navigation)content.append(button('Workers and details',()=>openPanel('building',id),{class:'action secondary'}));
    content.classList.add('production-overview-card');content.dataset.developmentProductionCard=id;return content;
  }
  const recipe = PRODUCTION_RECIPES[id];
  const content = card(el('h3', {}, titleOf(id)),
    el('p', {}, 'Product: ', el('strong', {}, nameOf(recipe.output))),
    el('div', { class: 'stat-grid logistics-stats' },
      el('div', { class: 'stat producer-storage' }, el('small', {}, 'Storage'), localStockValues(id)),
      stat('Potential output', el('span', { 'data-local-rate': id }, localProductionRate(id)))),
    el('p', { class: 'production-status', 'data-work-progress': id }, productionDescription(id)),
    recipe.input ? note(`Per unit: ${recipe.amount} ${nameOf(recipe.input).toLocaleLowerCase('en-US')} from the central warehouse → 1 ${nameOf(recipe.output).toLocaleLowerCase('en-US')}.`) : null,
    note('Finished goods wait at the building until warehouse workers deliver them to central storage.'));
  if (navigation) content.append(button('Workers and details', () => openPanel('building', id), { class: 'action secondary' }));
  content.classList.add('production-overview-card');
  content.dataset.productionCard = id;
  return content;
}
function productionDescription(id) {
  const building = state.buildings[id], recipe = PRODUCTION_RECIPES[id];
  if (!building.workers) return 'Assign workers to start production.';
  if (!activeCrew(id)) return productionTimerText(id);
  if (building.ready >= producerCapacity(state, id)) return 'Local storage is full. Production is waiting for carriers to collect the goods.';
  if (recipe.input && Logistics.centralAvailable(state, recipe.input) < recipe.amount) return `Missing central warehouse input: ${recipe.amount} ${nameOf(recipe.input).toLocaleLowerCase('en-US')} per unit.`;
  const progress = Math.max(0, ...(building.workProgress || []));
  return `Next unit in ${durationText((3600 / ownProductionRate(id) - progress) / productionSpeed(id))}.`;
}
function centralStockText(id, limits = warehouseLimits(state)) {
  return uiCopy(`${count(state.resources[id])} available`, `${count(state.resources[id])} dostępne`);
}
// UI state only: do not put world data or forms in browser storage. Keep the
// selected section across model acknowledgements that rebuild the dialog.
const warehouseSectionSelection = new Map();
function warehouseControlSections() {
  const key = `${devAccount?.uid || 'preview'}:${state.islandId || 'island-1'}:${state.islandGeneration || 1}`;
  const selected = warehouseSectionSelection.get(key) || null;
  const root = el('section', { class: 'warehouse-control-sections', 'data-warehouse-controls': '' });
  const navigation = el('div', { class: 'warehouse-section-nav', 'aria-label': uiCopy('Warehouse sections', 'Sekcje Magazynu') });
  const buttons = new Map(), contents = new Map();
  const definitions = [
    ['overview', uiCopy('Warehouse overview', 'Przegląd Magazynu')],
    ['feeding', uiCopy('Feeding', 'Wyżywienie')],
    ['priorities', uiCopy('Transport priorities', 'Priorytety transportu')]
  ];
  function populate(id, content) {
    if (content.childElementCount) return;
    if (id === 'overview') content.append(warehouseOverview(), carrierJobsPanel(), el('p', { class: 'notice', 'data-i18n-ignore': '', 'data-warehouse-dispatch-summary': '' }, warehouseDispatchSummary()));
    else if (id === 'feeding') content.append(renderFoodControls(developmentPanelOptions()));
    else {
      content.append(transportPriorityPanel());
      const direct = renderTransportControls('warehouse', developmentPanelOptions());
      if (direct) content.append(direct);
    }
    localize(content);
  }
  function select(id) {
    const next = warehouseSectionSelection.get(key) === id ? null : id;
    warehouseSectionSelection.set(key, next);
    for (const [section, content] of contents) {
      const open = section === next;
      content.hidden = !open;
      buttons.get(section).setAttribute('aria-expanded', String(open));
      if (open) populate(section, content);
    }
    queueMicrotask(() => { if (root.isConnected && tutorialReady) refreshTutorialExperience(); });
  }
  root.append(navigation);
  for (const [id, label] of definitions) {
    const content = el('div', { id: `warehouse-section-${id}`, class: 'warehouse-section-content', 'data-warehouse-section': id, hidden: selected !== id });
    const toggle = button(label, () => select(id), { class: 'action secondary warehouse-section-toggle', 'data-warehouse-section-toggle': id, 'aria-controls': content.id, 'aria-expanded': String(selected === id) });
    buttons.set(id, toggle); contents.set(id, content);
    navigation.append(toggle); root.append(content);
    if (selected === id) populate(id, content);
  }
  return root;
}
function warehouseOverview() {
  const limits = warehouseLimits(state);
  const firstLevel = warehouseLimits({ ruleset: state.ruleset, buildings: { warehouse: { level: 1 } } });
  return card(informationHeading('central-warehouse', 'Central warehouse',
      uiCopy('All listed materials can be spent immediately. Ordinary deliveries use storage capacity; rewards do not. This is why the available amount can exceed the stated capacity. Coins are stored separately.', 'Wszystkie pokazane materiały możesz od razu wydać. Zwykłe dostawy zajmują miejsce w magazynie, a nagrody nie. Dlatego dostępny zapas może przekraczać podaną pojemność. Monety są przechowywane osobno.'),
      uiCopy(`Level 1 holds ${count(firstLevel.total)} ordinary items in total, up to ${count(firstLevel.perResource)} per material. Each level has fixed limits allowing for upgrades, a mission, meals and a buffer. Carriers collect goods and supply construction according to your priorities.`, `Na poziomie 1 magazyn mieści łącznie ${count(firstLevel.total)} sztuk ze zwykłych dostaw, do ${count(firstLevel.perResource)} każdego materiału. Każdy poziom ma stałą pojemność uwzględniającą rozbudowę, misję, jedzenie i bufor. Tragarze odbierają towary i zaopatrują budowy zgodnie z ustawionymi priorytetami.`),
      Development.isDevelopment(state)?'Tragarz przewozi jeden rodzaj materiału na kurs. Ustawiaj priorytety dostaw i pilnuj miejsca w magazynach. Chroniona rezerwa obejmuje najtańsze pełne wyżywienie mieszkańców na godzinę, z wymaganą różnorodnością. Od Magazynu 5 i po odkryciu konkretnego kierunku możesz oddelegować tragarzy na stałą trasę.':!PRACTICAL_TUTORIAL_ENABLED?uiCopy('A carrier takes one material per trip, including a partial load. The base round trip is 5 minutes; completed path levels reduce it. Level 1 carries 120 units per trip. Hunger halves effective transport. Central replenishment comes before construction unless you change priorities. Food reserve: 50 × Warehouse level, capped at level 24. The Kingdom Advisor can help you plan supplies and construction.', 'Tragarz przewozi jeden rodzaj materiału na kurs, także przy częściowym ładunku. Podstawowy kurs w obie strony trwa 5 minut; ukończone ścieżki go skracają. Na poziomie 1 tragarz zabiera do 120 sztuk. Głód zmniejsza wydajność transportu o połowę. Uzupełnianie magazynu wyprzedza budowy, dopóki nie zmienisz priorytetu. Rezerwa żywności wynosi 50 × poziom Magazynu, najwyżej 1200 na poziomie 24. Doradca Królestwa pomoże zaplanować dostawy i rozbudowę.'):uiCopy('A carrier takes one material per trip, including a partial load. The base round trip is 5 minutes; completed path levels reduce it. Level 1 carries 120 units per trip. Hunger halves effective transport. Central replenishment comes before construction unless you change priorities. Food reserve: 50 × Warehouse level, capped at level 24. The practical guide teaches paid acceleration using game coins; it does not secretly shorten ordinary delivery times.', 'Tragarz przewozi jeden rodzaj materiału na kurs, także przy częściowym ładunku. Podstawowy kurs w obie strony trwa 5 minut; ukończone ścieżki go skracają. Na poziomie 1 tragarz zabiera do 120 sztuk. Głód zmniejsza wydajność transportu o połowę. Uzupełnianie magazynu wyprzedza budowy, dopóki nie zmienisz priorytetu. Rezerwa żywności wynosi 50 × poziom Magazynu, najwyżej 1200 na poziomie 24. Samouczek pokazuje przyspieszenia za monety; nie skraca ukradkiem zwykłego czasu dostaw.'),
      ...MATERIAL_IDS.map(id => uiCopy(`${nameOf(id)}: ${count(Logistics.ordinaryStock(state, id))} ordinary, ${count(Logistics.bonusStock(state, id))} from rewards.`, `${text(nameOf(id))}: ${count(Logistics.ordinaryStock(state, id))} ze zwykłych dostaw, ${count(Logistics.bonusStock(state, id))} z nagród.`))),
    el('div', { class: 'stat-grid logistics-stats' },
      stat('Storage used', el('span', { 'data-logistics-stat': 'used' }, logisticsStatValue('used'))),
      stat('Total capacity', el('span', { 'data-logistics-stat': 'total' }, count(limits.total))),
      stat('Capacity per resource', el('span', { 'data-logistics-stat': 'per-resource' }, count(limits.perResource))),
      stat('Transport capacity', el('span', { 'data-logistics-stat': 'carrier-rate' }, transportRate('warehouse')))),
    el('div', { class: 'warehouse-stock-list' }, MATERIAL_IDS.map(id => el('div', { class: 'warehouse-stock-row' },
      el('strong', {}, nameOf(id)), el('span', { 'data-central-resource': id, 'data-value': state.resources[id], 'data-limit': limits.perResource }, centralStockText(id, limits))))),
    el('p', { class: 'warehouse-pending' }, 'Deliveries waiting for space: ', el('strong', { 'data-logistics-stat': 'pending' }, logisticsStatValue('pending'))),
    el('div', { class: 'warehouse-pending-details' }, MATERIAL_IDS.map(id => el('span', {}, `${nameOf(id)}: `, el('span', { 'data-pending-resource': id }, count(state.pendingDeliveries?.[id] || 0))))),
    note(uiCopy('Open ⓘ for storage rules and stock details.', 'Zasady magazynowania i szczegóły zapasu znajdziesz pod ⓘ.')));
}
function carrierJobRows() {
  return Logistics.warehouseCarrierJobs?.(state) || [];
}
function deliveryPlace(id, row) {
  if (id === 'construction') return row.projectOrder ? `${titleOf(state.constructionProjects.find(project => project.order === row.projectOrder)?.building || 'warehouse')} construction` : 'Construction site';
  if (id === 'pending') return 'Waiting deliveries';
  return id === 'house' ? 'Home' : titleOf(id);
}
function refreshCarrierJobs(node) {
  const rows = carrierJobRows(), people = createResidentDirectory(state,{language:language()});
  node.replaceChildren(...rows.map(row => {
    const name = row.residentId == null ? 'Cargo in transit' : people.label(row.residentId);
    const status = row.status === 'walking' ? 'Walking to Warehouse' : row.status === 'delivering' ? 'Delivering' : 'Waiting for a delivery';
    return el('div', { class: `carrier-job carrier-job-${row.status}`, 'data-carrier-status': row.status, 'data-carrier-resident': row.residentId ?? '', 'data-carrier-resource': row.resource || '' },
      el('div', { class: 'carrier-job-person' }, el('strong', {}, name), el('span', {}, status)),
      el('div', { class: 'carrier-job-cargo' }, el('strong', {}, row.resource ? `${count(row.amount)} ${nameOf(row.resource)}` : '—'), el('small', {}, row.status !== 'idle' ? `${deliveryPlace(row.from, row)} → ${deliveryPlace(row.to, row)}` : 'Ready for the next available job')),
      el('div', { class: 'carrier-job-eta' }, el('small', {}, row.status === 'walking' ? 'Arrives in' : row.status === 'delivering' ? 'Delivery ends in' : 'Next delivery'), el('strong', { 'data-carrier-eta': row.residentId ?? 'cargo' }, row.status === 'idle' ? 'Waiting' : durationText(row.remaining))));
  }));
  if (!rows.length) node.append(el('p', { class: 'carrier-empty' }, 'No warehouse workers assigned. Use + to send a free resident from Home.'));
}
function carrierJobsPanel() {
  const list = el('div', { class: 'carrier-jobs', 'data-carrier-jobs': '', 'aria-label': 'Warehouse workers and current deliveries' });
  refreshCarrierJobs(list);
  return card(informationHeading('carrier-jobs', 'Warehouse workers', uiCopy('Each row shows the current carrier, cargo, route and remaining delivery time. A new worker walks two minutes from Home. An idle worker takes the next available job; loaded shipments keep their cargo.', 'Tutaj sprawdzisz tragarza, jego ładunek, trasę i czas do zakończenia dostawy. Nowy pracownik idzie z Domu dwie minuty. Wolny tragarz podejmie następne dostępne zlecenie, a rozpoczęta dostawa zachowuje ładunek.')), list);
}
function priorityProgressText() {
  const selected = state.warehousePriorities || [];
  const position = state.warehousePriorityCycle?.position || 0;
  if (!selected.length) return 'No priorities selected · available goods are collected normally.';
  const shares = selected.length === 1 ? [8] : selected.length === 2 ? [5, 3] : [5, 3, 2];
  return `${shares.map((share, index) => `${share} ${nameOf(selected[index])}`).join(' · ')}${selected.length < 3 ? ' · 2 random' : ''} per 10 trips · next allocation ${position + 1} / 10`;
}
function transportPriorityPanel() {
  const selected = state.warehousePriorities || [];
  return card(informationHeading('transport-priority', 'Transport priority',
    'Choose up to three priorities from goods and Construction. Selected priorities stay highlighted and numbered. Click a selected priority to remove it; the remaining priorities move up.',
    'Each repeating block contains 10 trips: one priority gets 8 trips and 2 random; two priorities get 5 + 3 and 2 random; three get 5 + 3 + 2. Priorities stay active until you change them. Unavailable goods are skipped so carriers can continue with an available delivery.'),
    el('div', { class: 'material-priority-options', 'data-transport-priority-list': '' }, [...MATERIAL_IDS, 'construction'].map(id => {
      const index = selected.indexOf(id), active = index >= 0;
      return button('', () => perform({ type: 'warehousePriority', resource: id }), { class: `material-priority-button${active ? ' is-active' : ''}`, disabled: !active && selected.length >= 3, 'aria-pressed': String(active), 'aria-label': active ? `${nameOf(id)}: priority ${index + 1}, remove priority` : `Prioritize ${nameOf(id)}`, 'data-warehouse-priority': id, 'data-priority-number': active ? index + 1 : '' });
    }).map((node, index) => {
      const id = [...MATERIAL_IDS, 'construction'][index], number = selected.indexOf(id) + 1;
      node.append(el('span', { class: 'material-priority-number', 'aria-hidden': 'true' }, number || '−'), el('span', {}, nameOf(id)));
      return node;
    })),
    el('p', { class: 'priority-cycle-summary', 'data-priority-progress': '' }, priorityProgressText()));
}
function logisticsStatValue(key) {
  const limits = warehouseLimits(state);
  const values = { used: count(Logistics.ordinaryWarehouseUsed?.(state) ?? warehouseUsed(state)), total: count(limits.total), 'per-resource': count(limits.perResource), 'carrier-rate': transportRate('warehouse'), 'market-rate': transportRate('market'), pending: count(Object.values(state.pendingDeliveries || {}).reduce((sum, value) => sum + value, 0)), returning: (state.returningWorkers || []).length, 'next-return': returnDescription() };
  return values[key] ?? '';
}
function durationText(seconds) { return I18n.formatDuration(seconds, language()); }

function returnDescription() {
  const returning = state.returningWorkers || [];
  return returning.length ? `Next worker returns in ${durationText(Math.min(...returning))}` : 'No workers are returning home.';
}
function rules(title, ...children) {
  return el('details', { class: 'island-rules' }, el('summary', {}, title), ...children);
}
function foodStatValues() {
  const affected = hasFoodForResidents(state) ? 0 : state.residents.filter(resident => resident.hungerSeconds >= 12 * 3600).length;
  return { demand: `${foodDemandPerHour(state)} food/h`, demandValue: count(foodDemandPerHour(state)), status: hasFoodForResidents(state) ? 'Food available' : 'Food needed', penalty: hungerPenaltyPerHour(state) ? `−5 happiness points/h per affected resident (${affected})` : '0 happiness points/h', penaltyCompact: hungerPenaltyPerHour(state) ? `−5 points/h × ${count(affected)}` : '0 points/h', efficiency: `${productionMultiplier(state) * 100}%` };
}
function feedingPanel() {
  if(Development.isDevelopment(state)){const meal=Development.Provisions.mealStatus(state,null,developmentModelContext(state)),reserve=meal.reserve;return card(el('h3',{},'Posiłki mieszkańców'),el('div',{class:'stat-grid'},stat('Zapotrzebowanie na godzinę',`${count(meal.hourlySatiety)} pkt sytości`),stat('Pokrycie posiłków',`${Math.round(meal.coverage*100)}%`),stat('Rodzaje jedzenia',meal.requiredTypes),stat('Chroniona rezerwa',`${count(reserve.satiety)} / ${count(reserve.requiredSatiety)} pkt`)),note('Mieszkaniec potrzebuje 6 punktów sytości na godzinę; bez łóżka potrzebuje dwa razy więcej. Posiłki są przygotowywane również podczas nieobecności. Każdy wymagany rodzaj jedzenia powinien dostarczać co najmniej 20% sytości z ostatnich 24 godzin. Nowa osoba i nowy próg Ratusza mają 24 godziny ochrony przed karą za różnorodność.'),note('W Magazynie ustawisz kolejność wydawania oraz jednorazowe limity. Godzinna rezerwa jest dobierana według najtańszego wyżywienia i chroniona przed wydatkami.'),button('Ustaw wyżywienie',()=>openPanel('building','warehouse'),{class:'action secondary'}));}
  const values = foodStatValues();
  const content = card(el('div', { class: 'workers-food-heading' }, el('h3', {}, 'Meals for everyone'), el('span', { class: 'workers-meal-status', 'data-food-stat': 'status', 'data-fed': String(hasFoodForResidents(state)) }, values.status)),
    el('div', { class: 'workers-food-metrics' },
      el('div', {}, el('strong', { 'data-food-stat': 'demandValue' }, values.demandValue), el('span', {}, 'Food per hour')),
      el('div', {}, el('strong', { 'data-food-stat': 'efficiency' }, values.efficiency), el('span', {}, 'Work efficiency')),
      el('div', {}, el('strong', { 'data-food-stat': 'penaltyCompact' }, values.penaltyCompact), el('span', {}, 'Hunger penalty'))),
    rules('How meals work', note('A resident with a bed consumes 1 Food per real hour from central storage; a resident without a bed consumes 2. Meals continue while offline. Eating adds 1 happiness point per hour. Without food, work efficiency is immediately halved; after 12 accumulated hungry hours the resident also loses 5 points per hour. Feeding stops the penalty immediately; one full uninterrupted hour of feeding resets the hunger clock. Food reserved for meals cannot be spent twice.'), note('The hunger penalty shows the loss for each affected resident and how many people are affected.')));
  content.classList.add('workers-food');
  return content;
}
function workerManagementPanel() {
  const metric = (label, id, value) => el('div', { class: 'workers-metric' }, el('strong', { 'data-population-stat': id }, count(value)), el('span', {}, label));
  return el('div', { class: 'workers-panel', 'data-workers-panel': '' },
    el('p', { class: 'workers-intro' }, approvedCopy('workersDescription', language())),
    el('div', { class: 'workers-overview' }, metric(Development.isDevelopment(state)?uiCopy('Available','Dostępni'):'Free at home', 'free', freeWorkers(state)), metric('Assigned', 'workers', totalWorkers(state)), metric('Walking to work', 'arriving', state.residents.filter(person => person.workplace && person.arrivalRemaining > 0).length), metric('Returning home', 'returning', (state.returningWorkers || []).length)),
    feedingPanel(), Development.isDevelopment(state)?civilianRescuePanel():null,
    el('div', { class: 'workers-section-heading' }, el('h3', {}, 'Your workplaces'), rules('Assignment help',
      note(Development.isDevelopment(state)?'Limit załogi zależy od poziomu budynku i odblokowanych produktów. Jedną osobę przydzielasz do jednego produktu. Panel pokazuje osoby przydzielone, dostępnych mieszkańców oraz aktualny limit pracowników.':'Each workplace can employ up to 12 × its own building level, limited by free residents at home. Each resident has one assignment. Workers shows assigned / free at Home / this building’s limit.'),
      note('A resident starts working after the 2-minute walk to work. The Town Hall, House, Chapel and Lighthouse have no employees.'),
      note('A recalled carrier finishes the delivery already in progress, then walks home for two minutes. Other released workers start their two-minute walk immediately. They become available again on arrival.'),
      note(Development.isDevelopment(state)?'Produkcja zależy od wybranej receptury, poziomu budynku, wyżywienia, wykształcenia i badań. Sprawdź składniki i podział załogi w oknie producenta. Brak pełnego wyżywienia spowalnia pracę i transport.':'Base production per worker is 20, 24, 26, 28… units per hour by the workplace’s own level, before temporary multipliers. Hunger halves production and transport immediately. Releasing a worker discards their unfinished unit.'))),
    el('div', { class: 'panel-grid workforce-grid' }, WORKPLACE_IDS.map(id => workplaceCard(id, true))),
    el('div', { class: 'workers-footer' }, button('Residents and happiness', () => openPanel('residents'), { class: 'action secondary' }), button('Open House', () => openPanel('building', 'house'), { class: 'action secondary', 'data-workers-house-link': '' })));
}
function residentsPanel(manageWorkers = false) {
  if (manageWorkers) return workerManagementPanel();
  const liveStat = (label, id, value) => stat(label, el('span', { 'data-population-stat': id }, value));
  return el('div', { class: 'residents-panel' }, note(residentsPurpose(language(),state)), el('div', { class: 'stat-grid' }, liveStat('Town Hall level', 'level', state.buildings.townhall.level), liveStat('Residents', 'population', `${state.population} / ${state.capacity}`), liveStat('Assigned', 'workers', totalWorkers(state)), liveStat('Happiness', 'happiness', happinessText())),
    feedingPanel(),
    card(el('h3', {}, 'Workforce'),
      el('div', { class: 'stat-grid workforce-summary' }, liveStat('Available', 'free', freeWorkers(state)), liveStat('Returning home', 'returning', (state.returningWorkers || []).length), liveStat('Workplace limit', 'worker-limit', Development.isDevelopment(state) ? uiCopy('Depends on the building and its products', 'Zależy od budynku i jego produktów') : '12 × building level')),
      el('p', { class: 'returning-status', 'data-population-stat': 'next-return' }, returnDescription()),
      rules('Work and return rules',
        note(Development.isDevelopment(state)?'Limit załogi zależy od poziomu budynku i odblokowanych produktów. Jedną osobę przydzielasz do jednego produktu. Panel pokazuje osoby przydzielone, dostępnych mieszkańców oraz aktualny limit pracowników.':'Each workplace can employ up to 12 × its own building level, limited by free residents at home. Each resident has one assignment. Workers shows assigned / free at Home / this building’s limit.'),
        note('A recalled carrier finishes the delivery already in progress, then walks home for two minutes. Other released workers start their two-minute walk immediately. They become available again on arrival.'),
        note(Development.isDevelopment(state)?'Produkcja zależy od wybranej receptury, poziomu budynku, wyżywienia, wykształcenia i badań. Sprawdź składniki i podział załogi w oknie producenta. Brak pełnego wyżywienia spowalnia pracę i transport.':'Base production per worker is 20, 24, 26, 28… units per hour by the workplace’s own level, before temporary multipliers. Hunger halves production and transport immediately. Releasing a worker discards their unfinished unit.'),
        note('A resident starts working after the 2-minute walk to work. The Town Hall, House, Chapel and Lighthouse have no employees.'))),
    manageWorkers ? null : button('Open House', () => openPanel('building', 'house'), { class: 'action secondary', 'data-workers-house-link': '' }),
    el('div', { class: 'panel-grid workforce-grid' }, WORKPLACE_IDS.map(id => manageWorkers ? workplaceCard(id, true) : workplaceOverviewCard(id))),
    card(el('h3', {}, 'Happiness — population average'),
      note(uiCopy('Every resident has their own happiness, from −100 to +100 points. The island shows their average, rounded up. Partial hours are counted precisely. Each resident loses one point at Warsaw midnight, also while you are away.', 'Każdy mieszkaniec ma własne szczęście od −100 do +100 punktów. Na wyspie widzisz średnią, zaokrągloną w górę. Ułamki godzin są liczone dokładnie. O północy czasu Warszawy każdy traci jeden punkt, również podczas Twojej nieobecności.')),
      individualHappinessRules(),
      note('A blocked producer gives its assigned workers −10 happiness, with another −10 every 24 hours, down to −50 from this penalty. The blockage resets on release; the population average uses each resident’s own happiness.'),
      el('div', { 'data-happiness-breakdown': '' }, happinessBreakdown()),
      residentRoster()),
    card(el('h3', {}, 'Town Hall and housing'),
      el('div', { class: 'stat-grid housing-stats' }, liveStat('Town Hall capacity', 'capacity', state.capacity), liveStat('Housing', 'housing', housingCapacity(state)), liveStat('Unhoused', 'unhoused', unhousedResidents(state)), liveStat(uiCopy('Housing effects', 'Skutki braku łóżek'), 'penalty', housingPenaltyText())),
      housingNotice(), note(Development.isDevelopment(state) ? uiCopy('Population capacity = 36 × Town Hall level. Housing = 36 × House level. Population can exceed housing, up to the Town Hall capacity.', 'Limit populacji = 36 × poziom Ratusza. Miejsca mieszkalne = 36 × poziom Domu. Populacja może przekroczyć liczbę miejsc mieszkalnych, do limitu Ratusza.') : 'Population capacity = 24 × Town Hall level. Housing = 24 × House level. Population can exceed housing, up to the Town Hall capacity.'),
      note(uiCopy('Residents without beds work at half speed, eat twice as much and cannot receive daily House points. The Town Hall sets population capacity; the House supplies beds.', 'Osoby bez łóżka pracują z połową wydajności, jedzą dwa razy więcej i nie dostają codziennych punktów z Domu. Ratusz wyznacza limit ludności, a Dom zapewnia łóżka.')),
      button('Upgrade House', () => openPanel('building', 'house')), button('Upgrade Town Hall', () => openPanel('building', 'townhall'), { class: 'action secondary' })),
    card(el('h3', {}, 'Population growth'), el('p', { class: 'population-growth', 'data-population-stat': 'growth' }, populationDescription()),
      note(uiCopy('At 0 happiness points, population stays the same. Positive happiness attracts new residents; negative happiness causes departures. At least 12 residents remain on the mother island and 6 on a daughter.', 'Przy szczęściu równym 0 punktów populacja się nie zmienia. Dodatnie przyciąga mieszkańców, ujemne powoduje odejścia. Na matce pozostaje minimum 12 osób, na córce 6.')),
      el('div', { class: 'population-rate-table', 'data-population-rates': '' },
        el('div', {}, el('span', {}, 'Happiness'), el('strong', {}, 'Change of 1 resident')),
        ...[25,50,75,100].flatMap(value => [value,-value]).map(value =>
          el('div', { 'data-population-rate': value }, el('span', {}, `${value>0?'+':'−'}${Math.abs(value)}%`),
            el('strong', {}, uiCopy(`${value>0?'Arrival':'Departure'} every ${durationText(3600/Math.abs(currentPopulationRate(value)))}`, `${value>0?'Przybycie':'Odejście'} co ${durationText(3600/Math.abs(currentPopulationRate(value)))}`))))),
      note('Hours mean real elapsed time. Production, feeding, happiness, population and all delivery/building timers continue while the game is closed.'),
      note('Food, employment and active effects change individual happiness over time. Missing beds affect only the unhoused residents: they work at half speed, eat twice as much and cannot receive House points. The next population change is estimated using the current population average.')),
    el('p', { class: 'notice', 'data-lighthouse-bonus': '' }, lighthouseDescription()), note('Attractions grant temporary happiness to selected residents. Upgraded paths improve transport. Chapel and Lighthouse bonuses last for a limited time.'));
}
function workplaceOverviewCard(id) {
  return card(el('h3', {}, titleOf(id)), workerStat(id, true),
    button('View building', () => openPanel('building', id), { class: 'action secondary' }));
}

function workplaceCard(id, bulk = false) {
  const building = state.buildings[id];
  const content = card(el('h3', {}, titleOf(id)),
    !workplaceUnlocked(state, id) ? note(`Available from Town Hall level ${id === 'market' ? 2 : 4}.`) : null,
    workerStat(id),
    el('p', { 'data-full-penalty': id, class: 'full-storage-status' }, fullPenaltyDescription(id)));
  if (bulk) content.append(el('div', { class: 'workforce-actions workforce-bulk-actions' },
    button('Assign to limit', () => adjustWorkforce(id, 'max'), { class: 'action secondary', disabled: freeWorkers(state) <= 0 || building.workers >= workerLimit(state, id), 'data-worker-building': id, 'data-worker-action': 'max', 'aria-label': `Assign to limit: ${titleOf(id)}` }),
    button('Release all', () => adjustWorkforce(id, 'clear'), { class: 'action secondary', disabled: releasableWorkers(id) === 0, 'data-worker-building': id, 'data-worker-action': 'clear', 'aria-label': `Release all: ${titleOf(id)}` })));
  content.dataset.workplace = id;
  if (bulk) content.classList.add('workers-workplace');
  return content;
}
function adjustWorkforce(id, action) {
  settleActiveTick();
  const building = state.buildings[id];
  const delta = action === 'clear' ? -releasableWorkers(id) : Math.min(freeWorkers(state), workerLimit(state, id) - building.workers);
  if (delta) perform({ type: 'assign', building: id, delta });
}
function activeEffectsPanel() {
  const node = card(el('h3', {}, 'Active bonuses and penalties'), el('div', { class: 'active-effects-list', 'data-active-effects': '' }));
  refreshActiveEffects(node);
  return node;
}
function refreshActiveEffects(root = dialog) {
  if (!root.querySelector('[data-active-effects]')) return;
  let people = null;
  const eventRows = new Map((WorldEvents.worldEventRows?.(state, language()) || []).map(row => [row.id, row]));
  const rows = Effects.activeEffects(state).map(effect => {
    const event = eventRows.get(effect.id);
    if (event) return { ...effect, title: event.title, effect: event.description, explain: uiCopy('This event keeps its own timer. Lighthouse protection maintains 100 happiness points but does not return lost people or materials.', 'Wydarzenie ma własny czas działania. Ochrona Latarniana utrzymuje 100 punktów szczęścia, ale nie zwraca utraconych ludzi ani materiałów.'), scope: uiCopy('Island', 'Wyspa') };
    if (effect.id === 'active-play') return { ...effect, effect: uiCopy('Production and transport speed ×2', 'Produkcja i szybkość transportu ×2') };
    if (effect.id === 'long-absence') return { ...effect, effect: uiCopy('Production and transport speed ×0.5', 'Produkcja i szybkość transportu ×0,5') };
    if (effect.residentIds?.length === 1 && /^Resident #\d+$/.test(effect.scope || '')) {
      people ||= createResidentDirectory(state,{language:language()});
      return {...effect,scope:people.label(effect.residentIds[0])};
    }
    return effect;
  });
  root.querySelectorAll('[data-active-effects]').forEach(node => {
    const opened = new Set([...node.querySelectorAll('details[open]')].map(item => item.dataset.effect));
    node.replaceChildren(...rows.map(effect => el('details', { class: `active-effect active-effect-${effect.polarity}`, 'data-effect': effect.id, open: opened.has(effect.id) },
      el('summary', { class: 'active-effect-line' }, el('strong', {}, effect.title), el('span', { class: 'effect-value' }, effect.effect), el('span', { class: 'effect-time' }, effect.remaining == null ? 'Ongoing' : durationText(effect.remaining)), el('span', { class: 'effect-info', 'aria-label': 'More information' }, 'i')),
      el('div', { class: 'active-effect-details' }, el('p', {}, effect.explain || effect.effect), el('p', {}, effect.scope), el('small', {}, effect.endCondition || 'Until the timer ends')))));
    if (!rows.length) node.append(el('p', { class: 'active-effects-empty' }, 'No active bonuses or penalties.'));
  });
}

function housingPenaltyText() {
  const unhoused = unhousedResidents(state);
  return unhoused ? uiCopy(`${unhoused} residents: work ×0.5, food ×2`, `${unhoused} osób: praca ×0,5, jedzenie ×2`) : uiCopy('Everyone has a bed', 'Każdy ma łóżko');
}
function housingDescription() {
  const unhoused = unhousedResidents(state);
  return unhoused ? uiCopy(`${unhoused} residents have no bed. They work at half speed, eat twice as much and cannot receive House happiness points. Expand the House to provide more beds.`, `${unhoused} mieszkańców nie ma łóżka. Pracują z połową wydajności, jedzą dwa razy więcej i nie otrzymują punktów szczęścia z Domu. Rozbuduj Dom, aby zapewnić im miejsce do odpoczynku.`) : uiCopy(`Everyone has a home: ${state.population} / ${housingCapacity(state)} beds occupied.`, `Każdy ma swoje miejsce w Domu: zajęte łóżka ${state.population} / ${housingCapacity(state)}.`);
}
function housingNotice() {
  return el('p', { class: 'notice housing-notice', 'data-housing-warning': '', 'data-overcrowded': String(unhousedResidents(state) > 0), 'data-population-stat': 'housing-status' }, housingDescription());
}
function populationGrowthRateText() {
  const rate = currentPopulationRate(state.happiness);
  if (rate > 0 && state.population >= state.capacity) return 'At population limit · 0/h';
  if (rate < 0 && state.population <= Residents.residentPopulationMinimum(state)) return uiCopy('Minimum population · 0/h', 'Minimalna populacja · 0/h');
  if (!rate) return 'Stable · 0 residents/h';
  const amount = Math.abs(rate) < 0.01 ? '<0.01' : I18n.formatNumber(Math.abs(rate), language(), { maximumFractionDigits: 2 });
  return `${rate > 0 ? 'Growth' : 'Decline'} · ${rate > 0 ? '+' : '−'}${amount} residents/h`;
}
function populationDescription() {
  const rate = currentPopulationRate(state.happiness);
  if (!rate) return `0 happiness points · no population growth or decline.`;
  if (rate > 0 && state.population >= state.capacity) return `Population capacity of ${state.capacity} reached. Upgrade the Town Hall to increase capacity.`;
  if (rate < 0 && state.population <= Residents.residentPopulationMinimum(state)) return uiCopy(`Minimum population of ${Residents.residentPopulationMinimum(state)} reached. Population cannot fall further; production and development remain available.`, `Osiągnięto minimum ${Residents.residentPopulationMinimum(state)} mieszkańców. Populacja nie spadnie niżej; produkcja i rozwój pozostają dostępne.`);
  const direction = Math.sign(rate);
  const progress = state.populationDirection === direction ? state.populationProgress : 0;
  const seconds = Math.max(0, Math.ceil((1 - progress) * 3600 / Math.abs(rate)));
  const hours = Math.floor(seconds / 3600), minutes = Math.floor(seconds % 3600 / 60), remainder = seconds % 60;
  const time = `${hours ? `${hours} h ` : ''}${minutes ? `${minutes} min ` : ''}${remainder} s`;
  return `Estimate at current happiness: ${rate > 0 ? 'A new resident' : 'One resident leaves'} in ${time}.`;
}
function uiOwnsLegacyGood(id) {
  const worlds=Object.values(archipelago?.worlds||{active:state});
  for(const world of worlds){
    if([world.resources?.[id],world.market?.stock?.[id],world.dock?.stock?.[id],world.pendingDeliveries?.[id]].some(value=>Number(value)>0))return true;
    if([...(world.market?.orders||[]),...(world.market?.locked||[]),...(world.dock?.orders||[])].some(row=>row.resource===id&&Number(row.amount||row.remaining)>0))return true;
    if((world.accountGifts?.outgoing||[]).some(row=>Number(row.cargo?.[id]||row.remainingCargo?.[id])>0))return true;
  }
  return (archipelago?.transfers||[]).some(row=>row.status!=='complete'&&Number(row.remainingCargo?.[id]||row.cargo?.[id])>0);
}
function developmentVisibleGoods({target=false}={}) { return MATERIAL_IDS.filter(id=>!Development.isDevelopment(state)||!Development.Provisions.GOODS[id]?.legacy||!target&&uiOwnsLegacyGood(id)); }
function tradePanel() {
  if (!workplaceUnlocked(state, 'dock')) return el('div', {}, note('The Harbor unlocks at Town Hall level 4.'), button('Market — barter goods', () => openPanel('market')), button('Upgrade Town Hall', () => openPanel('building', 'townhall'), { class: 'action secondary' }));
  const dock = state.dock || { stock: {}, orders: [] };
  const offers = developmentVisibleGoods().map(id => {
    const sell = Logistics.quoteTrade?.(state, { resource: id, amount: 100, direction: 'sell' });
    const buy = Logistics.quoteTrade?.(state, { resource: id, amount: 100, direction: 'buy' });
    const legacy=Development.isDevelopment(state)&&Development.Provisions.GOODS[id]?.legacy;
    const base = Development.isDevelopment(state)?[Development.Provisions.quoteGoods(id,100,'sell').coins,Development.Provisions.quoteGoods(id,100,'buy').coins]:['food', 'planks'].includes(id) ? [140, 150] : [40, 50];
    return card(el('h3', {}, nameOf(id)), el('p', {}, `Central: ${count(state.resources[id])} · Harbor: ${count(dock.stock?.[id])}`),
      button(`Sell 100 → ${count(sell?.price ?? base[0])} coins`, () => perform({ type: 'trade', resource: id, amount: 100, direction: 'sell' }), { disabled: sell?.ok === false }),
      legacy?null:button(`Buy 100 for ${count(buy?.price ?? base[1])} coins`, () => perform({ type: 'trade', resource: id, amount: 100, direction: 'buy' }), { class: 'action secondary', disabled: buy?.ok === false }));
  });
  return el('div', {}, button(uiCopy('I help — charity port', 'Pomagam — port dobroczynności'), () => openPanel('charity'), { class: 'action secondary', 'data-open-charity': '' }), islandShippingPanel(), state.buildings.townhall.level >= 6 ? playerTradePanel() : null, note(uiCopy('Harbor trade with the game remains available. From Town Hall 6 you can also sell materials to players for coins, at or below the base NPC sale price.', 'Handel portowy z grą pozostaje dostępny. Od Ratusza 6 możesz także sprzedawać materiały graczom za monety po cenie nie wyższej od bazowej ceny sprzedaży NPC.')), note(Development.isDevelopment(state)?'Ceny przycisków pochodzą z bieżącej wyceny całego zamówienia. Zakup kosztuje 150% bazowej wartości towaru, a sprzedaż przynosi jego bazową wartość; końcową kwotę zaokrąglamy w górę do pełnej monety. Cena jest ustalana przy potwierdzeniu. Towar wymaga transportu przez Port.':'Orders use full lots of 100. Purchase prices are frozen when ordered. Consecutive purchases within 3 hours increase the base price linearly. Every voyage takes 5 minutes; Harbor workers handle both transport stages.'),
    el('div', { class: 'stat-grid' }, stat('Harbor stock', `${count(Logistics.dockUsed?.(state) || 0)} / ${count(Logistics.dockCapacity?.(state)?.total || Logistics.dockCapacity?.(state) || 4000)}`), stat('Carriers', transportRate('dock'))),
    button('Open Market — goods for goods', () => openPanel('market'), { class: 'action secondary' }),
    el('div', { class: 'panel-grid' }, offers),
    el('h3', {}, 'Shipping orders'),
    ...(dock.orders || []).filter(order => order.stage !== 'complete').map(order => card(el('h3', {}, `${order.direction === 'buy' ? 'Purchase' : 'Sale'}: ${count(order.amount)} ${nameOf(order.resource)}`),
      el('p', { 'data-harbor-order-status': order.id, 'data-i18n-ignore': '' }, harborOrderText(order)),
      ...['dockInbound', 'dockLoad', 'dockUnload', 'dockOutbound'].map(route => premiumTransportButton({ route, order: order.id })))),
    !(dock.orders || []).some(order => order.stage !== 'complete') ? note('No active shipping orders.') : null);
}

function tradeViewOpen() {
  return ['trade', 'market'].includes(panel?.kind) || panel?.kind === 'building-details' && panel.id === 'market';
}
function tradeServiceReady() {
  return !!devAccount && devCloud.accountApiEnabled === true && typeof devCloud.listTradeOffers === 'function';
}
async function refreshPlayerTrade(cursor = null) {
  if (playerTradeLoading || !tradeServiceReady()) return;
  playerTradeLoading = true; playerTradeError = '';
  try {
    if (!await save(true)) throw new Error(uiCopy('Wait for the cloud save.', 'Poczekaj na zapis w chmurze.'));
    const offers = await devCloud.listTradeOffers({ islandId: archipelago.activeIslandId, ...(cursor ? { cursor } : {}) });
    const returns = typeof devCloud.listTradeReturns === 'function' ? await devCloud.listTradeReturns() : { inbox: [] };
    playerTradeCache = { ...offers, offers: cursor ? [...(playerTradeCache?.offers || []), ...(offers.offers || [])] : offers.offers || [], inbox: returns.inbox || [], inboxCursor: returns.cursor || null };
  } catch (error) { playerTradeError = error.message || uiCopy('Offers could not be loaded.', 'Nie udało się pobrać ofert.'); }
  finally { playerTradeLoading = false; if (dialog.open && tradeViewOpen()) renderPanel(); }
}
async function moreTradeReturns() {
  if (!playerTradeCache?.inboxCursor || playerTradeLoading) return;
  playerTradeLoading = true;
  try {
    const page = await devCloud.listTradeReturns({ cursor: playerTradeCache.inboxCursor });
    playerTradeCache.inbox = [...new Map([...playerTradeCache.inbox, ...(page.inbox || [])].map(item => [item.id, item])).values()];
    playerTradeCache.inboxCursor = page.cursor || null;
  } catch (error) { playerTradeError = error.message; }
  finally { playerTradeLoading = false; if (dialog.open && tradeViewOpen()) renderPanel(); }
}
async function mutatePlayerTrade(kind, id, values = {}, retry = null) {
  if (tradeMutationBusy || shipMutationPreparing || uncertainShipPurchase || !tradeServiceReady()) return;
  if (uncertainTradeRequest && !retry) { toast(uiCopy('Resolve the pending exchange before starting another.', 'Najpierw potwierdź oczekującą operację wymiany.')); return; }
  let intent;
  try {
    settleActiveTick();
    if (!await save(true)) throw new Error(uiCopy('The cloud save must finish before trading.', 'Zapis w chmurze musi zakończyć się przed wymianą.'));
    const body = retry?.body || { ...values, islandId: archipelago.activeIslandId, expectedRevision: devSync.version?.revision,
      generation: devCloud.accountStatus?.generation ?? state.islandGeneration ?? 1, requestId: crypto.randomUUID() };
    intent = { kind, id, values, body };
    tradeMutationBusy = true;
    let result;
    if (kind === 'create') result = await devCloud.createTradeOffer(body);
    else if (kind === 'accept') result = await devCloud.acceptTradeOffer(id, body);
    else if (kind === 'cancel') result = await devCloud.cancelTradeOffer(id, body);
    else result = await devCloud.claimTradeReturn(id, body);
    await reloadConfirmedIsland();
    uncertainTradeRequest = null;
    if (kind === 'accept' && result?.offer?.status === 'accepted') {
      tradeMutationBusy = false;
      const lesson = act(state, { type: 'tutorialPlayerTrade', receiptId: result.offer.id }, Date.now(), { playerTradeVerified: true });
      if (lesson.ok) await save(true);
    }
    playerTradeCache = null; playerTradeError = '';
    toast(uiCopy('Exchange confirmed in the cloud.', 'Operacja wymiany potwierdzona w chmurze.'));
  } catch (error) {
    // A missing response may still mean the server committed the operation.
    // Reload before any further action and retain the same request identifier
    // for an explicit retry; never publish a second offer after a lost ACK.
    if (intent && ['offline', 'rate-limited', 'timeout'].includes(error.code)) uncertainTradeRequest = intent;
    else uncertainTradeRequest = null;
    try { if (intent && devSync) await reloadConfirmedIsland(); } catch { /* The normal cloud error/recovery flow remains active. */ }
    playerTradeCache = null;
    playerTradeError = error.message || uiCopy('The exchange could not be confirmed.', 'Nie udało się potwierdzić wymiany.'); toast(playerTradeError);
  }
  finally { tradeMutationBusy = false; renderHUD(); if (dialog.open && tradeViewOpen()) renderPanel(); }
}
function playerTradePanel() {
  const root = el('section', { class: 'player-trade-panel', 'data-player-trade': '' },
    el('h3', {}, uiCopy('Player exchange offers', 'Oferty wymiany między graczami')),
    el('p', { class: 'notice', 'data-i18n-ignore': '' }, uiCopy('Your island’s name, offered goods and requested exchange will be visible to other signed-in players.', 'Nazwa Twojej wyspy, oferowane towary i oczekiwana wymiana będą widoczne dla innych zalogowanych graczy.')),
    el('p', { class: 'notice', 'data-i18n-ignore': '' }, Development.isDevelopment(state)?'Od 6. poziomu Ratusza możesz sprzedawać towary graczom za monety. Limit ceny zależy od bazowej wartości wybranego towaru i liczby sztuk; aktualną kwotę maksymalną zobaczysz pod formularzem. Oferta jest realizowana w całości i wygasa po 24 godzinach. Towary pozostają zarezerwowane do przyjęcia oferty albo zwrotu.':uiCopy('From Town Hall 6 you can sell materials for coins alongside NPC trade. Set a price no higher than the base NPC sale price: 50 coins per 100 wood, stone or grain; 150 per 100 food or planks. Whole offers expire after 24 hours; goods stay reserved until acceptance or return. Historical barter offers retain their original terms.', 'Od 6. poziomu ratusza możesz sprzedawać materiały innym graczom za monety i nadal handlować z grą. Cena oferty nie może przekraczać podstawowej ceny zakupu tego samego towaru od gry: 50 monet za 100 jednostek drewna, kamienia lub zboża; 150 monet za 100 jednostek żywności albo 100 desek. Oferta jest realizowana w całości i wygasa po 24 godzinach. Do tego czasu towary są zarezerwowane. Starsze oferty wymiany towar za towar zachowują wcześniej ustalone warunki.')));
  if (!tradeServiceReady()) {
    root.append(el('p', { class: 'notice', 'data-player-trade-unavailable': '', 'data-i18n-ignore': '' }, uiCopy('Player trading needs a signed-in account and the exchange service. This environment has not connected the service yet. No offer or exchange is simulated.', 'Handel między graczami wymaga konta gry i uruchomionej usługi handlu. W tym podglądzie nie jest jeszcze dostępny.')));
    return root;
  }
  if (uncertainTradeRequest) root.append(card(el('h4', {}, uiCopy('Exchange awaiting confirmation', 'Operacja czeka na potwierdzenie')),
    note(uiCopy('Retry checks the same operation. It will not reserve or exchange these goods twice.', 'Ponowienie sprawdzi tę samą operację. Nie zarezerwuje ani nie wymieni towarów drugi raz.')),
    button(uiCopy('Confirm the pending operation', 'Potwierdź oczekującą operację'), () => void mutatePlayerTrade(uncertainTradeRequest.kind, uncertainTradeRequest.id, uncertainTradeRequest.values, uncertainTradeRequest), { class: 'action secondary', disabled: tradeMutationBusy, 'data-retry-player-trade': '' })));
  if (!playerTradeCache && !playerTradeLoading && !playerTradeError) queueMicrotask(refreshPlayerTrade);
  const resourceChoice = (key, selected) => el('select', { 'aria-label': key === 'give' ? uiCopy('Offered resource', 'Oferowany zasób') : uiCopy('Requested resource', 'Oczekiwany zasób'), [`data-trade-${key}-resource`]: '' }, developmentVisibleGoods().map(id => el('option', { value: id, selected: id === selected }, nameOf(id))));
  const give = resourceChoice('give', 'stone');
  const giveAmount = el('input', { type: 'number', min: '1', step: '1', value: '100', 'aria-label': uiCopy('Offered quantity', 'Oferowana ilość'), 'data-trade-give-amount': '' });
  const wantAmount = el('input', { type: 'number', min: '1', step: '1', value: '50', 'aria-label': uiCopy('Price in coins', 'Cena w monetach'), 'data-trade-want-amount': '' });
  const maximum = el('small', { 'data-trade-price-maximum': '', 'data-i18n-ignore': '' });
  const updateMaximum = () => { const cap = Development.isDevelopment(state)?Math.ceil((Development.Provisions.GOODS[give.value]?.price||0)*Number(giveAmount.value)-1e-9):Math.floor((['food','planks'].includes(give.value) ? 150 : 50) * Number(giveAmount.value) / 100); wantAmount.max = String(cap); maximum.textContent = uiCopy(`Maximum: ${cap} coins`, `Maksymalnie: ${cap} monet`); };
  give.addEventListener('change', updateMaximum); giveAmount.addEventListener('input', updateMaximum); updateMaximum();
  const form = el('form', { class: 'player-trade-form', 'data-trade-create': '', onsubmit: event => {
    event.preventDefault();
    void mutatePlayerTrade('create', null, { give: { resource: give.value, amount: Number(giveAmount.value) }, want: { resource: 'coins', amount: Number(wantAmount.value) } });
  } }, el('h4', {}, uiCopy('Create an exchange offer', 'Wystaw ofertę wymiany')),
    el('label', {}, uiCopy('I give', 'Oddaję'), give, giveAmount), el('label', {}, uiCopy('Price in coins', 'Cena w monetach'), wantAmount, maximum),
    el('button', { type: 'submit', class: 'action', disabled: tradeMutationBusy || !!uncertainTradeRequest, 'data-create-trade-offer': '' }, uiCopy('Reserve goods and publish offer', 'Zarezerwuj towary i wystaw ofertę')));
  root.append(form, button(playerTradeLoading ? uiCopy('Loading…', 'Wczytywanie…') : uiCopy('Refresh offers', 'Odśwież oferty'), () => { playerTradeCache = null; void refreshPlayerTrade(); }, { class: 'action secondary', disabled: playerTradeLoading || tradeMutationBusy, 'data-refresh-trade': '' }));
  if (playerTradeError) root.append(el('p', { class: 'notice', role: 'alert', 'data-player-trade-error': '', 'data-i18n-ignore': '' }, playerTradeError));
  const offers = [...new Map([...(playerTradeCache?.ownOffers || []), ...(playerTradeCache?.offers || [])].filter(offer => offer.status === 'open' || offer.isMine || offer.ownerUid === devAccount.uid).map(offer => [offer.id, offer])).values()];
  if (playerTradeCache && !offers.length) root.append(note(uiCopy('No offers yet. You can create the first one.', 'Nie ma jeszcze ofert. Możesz wystawić pierwszą.')));
  root.append(el('div', { class: 'player-trade-offers', 'data-trade-offers': '' }, ...offers.map(offer => {
    const mine = offer.isMine || offer.ownerUid === devAccount.uid;
    const expired = offer.expired === true || Date.now() >= offer.expiresAt;
    const item = card(el('h4', { 'data-i18n-ignore': '' }, offer.ownerIslandName || uiCopy('Player island', 'Wyspa gracza')),
      el('p', { 'data-i18n-ignore': '' }, `${count(offer.give?.amount)} ${text(nameOf(offer.give?.resource))} ⇄ ${count(offer.want?.amount)} ${text(nameOf(offer.want?.resource))}`),
      el('small', { 'data-i18n-ignore': '' }, expired ? uiCopy('Expired', 'Wygasła') : uiCopy(`Expires in ${durationText((offer.expiresAt - Date.now()) / 1000)}`, `Wygasa za ${durationText((offer.expiresAt - Date.now()) / 1000)}`)));
    item.dataset.tradeOffer = offer.id;
    if (mine && offer.status === 'open') item.append(button(expired ? uiCopy('Collect returned goods', 'Odbierz zwrot') : uiCopy('Cancel and return goods', 'Anuluj i zwróć towary'), () => void mutatePlayerTrade('cancel', offer.id), { class: 'action secondary', disabled: tradeMutationBusy || !!uncertainTradeRequest, 'data-cancel-trade': offer.id }));
    else if (!mine && !expired && offer.status === 'open') item.append(button(uiCopy('Accept this exchange', 'Przyjmij wymianę'), () => void mutatePlayerTrade('accept', offer.id), { disabled: tradeMutationBusy || !!uncertainTradeRequest, 'data-accept-trade': offer.id }));
    return item;
  })));
  if (playerTradeCache?.cursor) root.append(button(uiCopy('Load more offers', 'Wczytaj kolejne oferty'), () => void refreshPlayerTrade(playerTradeCache.cursor), { class: 'action secondary', disabled: playerTradeLoading, 'data-more-trade-offers': '' }));
  for (const entry of playerTradeCache?.inbox || []) root.append(card(el('h4', {}, uiCopy('Goods waiting for storage space', 'Towary oczekujące na miejsce')),
    el('small', { 'data-i18n-ignore': '' }, `${uiCopy('Destination', 'Cel')}: ${islandNameFor(entry.islandId || 'island-1')}`),
    el('p', { 'data-i18n-ignore': '' }, `${count(entry.amount ?? entry.remaining)} ${text(nameOf(entry.resource))}`),
    button(uiCopy('Unload as much as fits', 'Rozładuj tyle, ile się zmieści'), () => void mutatePlayerTrade('claim', entry.id), { class: 'action secondary', disabled: tradeMutationBusy, 'data-claim-trade-return': entry.id })));
  if (playerTradeCache?.inboxCursor) root.append(button(uiCopy('Load more returned goods', 'Wczytaj kolejne zwroty'), () => void moreTradeReturns(), { class: 'action secondary', disabled: playerTradeLoading, 'data-more-trade-returns': '' }));
  return root;
}
function legacyHarborOrders() {
  const orders = (state.dock?.orders || []).filter(order => order.stage !== 'complete' && order.stage !== 'expired');
  return orders.length ? card(el('h3', {}, uiCopy('Earlier shipping orders', 'Wcześniejsze zamówienia statku')), ...orders.map(order => el('p', { 'data-harbor-order-status': order.id, 'data-i18n-ignore': '' }, `${count(order.amount)} ${text(nameOf(order.resource))}: ${harborOrderText(order)}`))) : null;
}

function islandNameFor(id) {
  const world = Archipelago.worldFor(archipelago, id);
  return world ? islandDisplayName(world, language()) : uiCopy('Second island', 'Druga wyspa');
}
function allowIslandMutation() {
  if (startupPreparing || startupReplayCancelled) return false;
  if (tradeMutationBusy || shipMutationPreparing || uncertainShipPurchase || devSync && (!devSync.writable || devSync.status === 'saving')) { toast(devSync ? devSyncMessage() : uiCopy('Wait for the exchange confirmation.', 'Poczekaj na potwierdzenie wymiany.')); return false; }
  return true;
}
function renderIslandSelection() {
  let strip = document.querySelector('[data-island-selection]');
  if (!archipelago.secondary) { strip?.remove(); return; }
  if (!strip) { strip = el('nav', { class: 'island-choice-bar', 'data-island-selection': '', 'data-i18n-ignore': '', 'aria-label': uiCopy('Choose your island', 'Wybierz swoją wyspę') }); document.body.append(strip); }
  const signature = JSON.stringify([archipelago.activeIslandId, Object.values(archipelago.worlds).map(world => world.islandName), language()]);
  if (strip.dataset.signature !== signature) {
    strip.dataset.signature = signature;
    strip.replaceChildren(...Object.keys(archipelago.worlds).map((id, index) => button(`${index + 1} · ${islandNameFor(id)}`, () => void switchArchipelagoIsland(id), { class: 'island-choice', 'data-quick-island': id, 'aria-pressed': archipelago.activeIslandId === id, disabled: archipelago.activeIslandId === id, title: islandNameFor(id) })));
  }
  const mobileHeader = document.querySelector('.mobile-island-hud');
  strip.style.top = `${matchMedia('(max-width:900px),(max-height:500px)').matches ? (mobileHeader?.getBoundingClientRect().bottom || 120) + 5 : 66}px`;
}
function resetWorldInterface() {
  clearTutorialGuidance(true);
  miniController?.dispose(); miniController = null; puzzle = null;
  placement = null; placementBanner.hidden = true;
  activitySignature = ''; worldSignature = ''; mobileDockSignature = ''; leisureDockSignature = '';
  estimateCache.clear(); tutorialGuideSignature = ''; tutorialPanelSignature = '';
  deferredTutorialRewards.clear();
  document.querySelector('[data-active-tutorial-guide]')?.remove();
  document.querySelector('[data-tutorial-pointer]')?.remove();
  playerTradeCache = null; playerTradeError = '';
  shippingPanelSignature = '';
}
function refreshIslandShipping() {
  if (!dialog.open || !dialog.querySelector('[data-island-shipping]')) return;
  const signature = JSON.stringify([!!archipelago.secondary, archipelago.shipCapacity, archipelago.activeIslandId, archipelago.transfers.map(item => [item.id, item.status, item.remainingCargo])]);
  if (shippingPanelSignature !== signature) { shippingPanelSignature = signature; renderPanel(); return; }
  for (const node of dialog.querySelectorAll('[data-island-voyage-status]')) {
    const voyage = archipelago.transfers.find(item => item.id === node.dataset.islandVoyageStatus);
    if (voyage?.status === 'sailing') node.textContent = uiCopy(`Sailing: ${durationText(Math.max(0, (voyage.arrivesAt - simulationNow()) / 1000))} remaining`, `Rejs: pozostało ${durationText(Math.max(0, (voyage.arrivesAt - simulationNow()) / 1000))}`);
  }
}
function islandResetBlocked() {
  return !!archipelago.secondary || archipelago.transfers.some(item => item.status !== 'complete') || !!uncertainTradeRequest;
}
async function resetSingleIsland() {
  if (islandResetBusy || islandResetBlocked()) { toast(uiCopy('Keep the archipelago and finish outstanding shipments or exchanges before resetting.', 'Zachowaj archipelag i zakończ oczekujące transporty oraz wymiany przed resetem.')); return; }
  if (devSync && (!devSync.writable || devSync.status === 'saving')) { toast(devSyncMessage()); return; }
  islandResetBusy = true;
  try {
    if (!await save(true)) { toast(devSyncMessage()); return; }
    if (tradeServiceReady()) {
      const returns = await devCloud.listTradeReturns();
      const offers = state.buildings.townhall.level >= 6 ? await devCloud.listTradeOffers({ islandId: archipelago.activeIslandId }) : { ownOffers: [] };
      if ((returns.inbox || []).length || (offers.ownOffers || []).some(item => item.status === 'open')) {
        toast(uiCopy('Cancel outstanding offers and collect all returned goods before starting over.', 'Przed rozpoczęciem od nowa anuluj własne oferty i odbierz wszystkie zwroty towarów.')); return;
      }
    }
    readWorldPayload(Commerce.preserveAccountProgress(state, worldAdapters.createState(simulationNow(), { onboarding: true })));
    resetWorldInterface();
    if (!await save(true)) { renderHUD(); toast(devSyncMessage()); return; }
    tutorialReady = false; worldExperienceReady = false; closePanel(true);
    renderHUD(); await beginOnboarding();
  } catch (error) { toast(error.message || uiCopy('The reset could not be verified.', 'Nie udało się zweryfikować resetu.')); }
  finally { islandResetBusy = false; }
}
async function switchArchipelagoIsland(id) {
  if (tradeMutationBusy || shipMutationPreparing || uncertainShipPurchase || devSync && !devSync.writable || archipelago.activeIslandId === id) return;
  settleActiveTick();
  if (!await save(true)) { toast(devSyncMessage()); return; }
  const result = Archipelago.switchIsland(archipelago, id, simulationNow());
  if (!result.ok) { toast(result.message); return; }
  state = Archipelago.activeIsland(archipelago);
  resetWorldInterface(); closePanel(true);
  if (!await save(true)) { renderHUD(); return; }
  renderHUD(); openPanel('archipelago');
}
async function createArchipelagoIsland(name) {
  if (tradeMutationBusy || shipMutationPreparing || uncertainShipPurchase || devSync && !devSync.writable) return;
  settleActiveTick();
  // The server must see the earned level 10 before accepting a second world.
  if (!await save(true)) { toast(devSyncMessage()); return; }
  const result = Archipelago.createNextIsland(archipelago, { name }, simulationNow());
  if (!result.ok) { toast(result.message); return; }
  await save(true); renderHUD(); if (dialog.open) renderPanel();
}
function archipelagoPanel() {
  const status = Archipelago.archipelagoStatus(archipelago), quote = status.nextIsland;
  const content = el('section', { class: 'archipelago-panel', 'data-archipelago-panel': '' },
    el('h3', {}, uiCopy('Your archipelago', 'Twój archipelag')),
    note(uiCopy('Your mother island unlocks daughters at Town Hall levels 10, 13, 16 and every three levels, up to 20 islands total. A daughter’s name always begins with the current mother name. Founding instantly moves six existing residents who are actually at Home, leaving at least twelve on the mother island.', 'Ratusz matki odblokowuje córki na poziomach 10, 13, 16 i co trzy kolejne, do 20 wysp łącznie. Nazwa córki zawsze zaczyna się od bieżącej nazwy matki. Założenie natychmiast przenosi sześciu istniejących mieszkańców rzeczywiście obecnych w Domu; na matce musi pozostać co najmniej dwunastu.')));
  for (const world of status.worlds) {
    const rename = el('input', { type: 'text', minlength: '2', maxlength: '40', required: true, value: world.id === 'island-1' ? world.name : world.suffix, 'aria-label': uiCopy('Name or daughter suffix', 'Nazwa matki lub końcówka córki'), 'data-rename-island-input': world.id });
    content.append(card(el('h4', { 'data-i18n-ignore': '' }, world.name), stat(uiCopy('Town Hall', 'Ratusz'), world.townhallLevel), stat(uiCopy('Residents', 'Mieszkańcy'), world.population),
      button(archipelago.activeIslandId === world.id ? uiCopy('Current island', 'Bieżąca wyspa') : uiCopy('Go to island', 'Przejdź na wyspę'), () => void switchArchipelagoIsland(world.id), { class: 'action secondary', disabled: archipelago.activeIslandId === world.id, 'data-switch-island': world.id }),
      el('form', { onsubmit: event => { event.preventDefault(); if (!allowIslandMutation()) return; const result = Archipelago.renameArchipelagoIsland(archipelago, world.id, rename.value); if (!result.ok) toast(result.message); else { void save(true); renderHUD(); renderPanel(); } } }, rename, el('button', { class: 'action secondary', type: 'submit', 'data-rename-island': world.id }, uiCopy('Save name', 'Zapisz nazwę')))));
  }
  if (status.worlds.length < 20 && archipelago.primary.buildings.townhall.level >= quote.requiredLevel) {
    const input = el('input', { type: 'text', minlength: '2', maxlength: '40', required: true, 'aria-label': uiCopy('Daughter island suffix', 'Końcówka nazwy córki'), 'data-second-island-name': '', placeholder: uiCopy('Daughter name suffix', 'Końcówka nazwy córki') });
    content.append(card(el('h4', {}, uiCopy('Found another island', 'Załóż kolejną wyspę')),
      note(uiCopy(`Cumulative Town Hall and House upgrades 1→${quote.valuationLevel}, each resource: ${count(quote.cost.coins)}. Six residents must be at Home; the mother keeps twelve.`, `Suma rozbudów Ratusza i Domu 1→${quote.valuationLevel}, każdego zasobu: ${count(quote.cost.coins)}. Sześć osób musi być w Domu; na matce pozostaje dwanaście.`)),
      resourceList(quote.cost), !quote.ok ? note(text(quote.message)) : null,
      el('form', { class: 'archipelago-create', 'data-create-second-island': '', onsubmit: event => { event.preventDefault(); void createArchipelagoIsland(input.value); } },
        el('span', { 'data-i18n-ignore': '' }, `${archipelago.primary.islandName} - `), input, el('button', { type: 'submit', class: 'action', disabled: !quote.ok, 'data-create-second-island-confirm': '' }, uiCopy('Found daughter island', 'Załóż wyspę córkę')))));
  }
  content.append(islandShippingPanel());
  return content;
}

function islandShippingPanel() {
  const section = card(el('h3', {}, uiCopy('Shipping between your islands', 'Transport między Twoimi wyspami')),
    el('p', { class: 'notice', 'data-i18n-ignore': '' }, uiCopy('One shared ship has a base capacity of 1000 items and sails for free in 10 minutes each way. Both islands need a working Port. If ordinary destination storage is full, remaining ordinary cargo stays visibly on the ship; free space and unload it. Reward-origin cargo keeps its reward status outside ordinary capacity. Another voyage can start after the ship is empty.', 'Jeden wspólny statek przewozi towary między wyspami. Rejs w jedną stronę trwa 10 minut i nie kosztuje monet. Bazowa pojemność statku to 1000 sztuk. Obie wyspy potrzebują działającego Portu. Gdy zwykły magazyn docelowy jest pełny, reszta zwykłego ładunku pozostaje widoczna na statku; zrób miejsce i ją rozładuj. Towary pochodzące z nagród zachowują status nagród poza zwykłą pojemnością. Kolejny rejs ruszy po opróżnieniu statku.')));
  section.dataset.islandShipping = '';
  if (!archipelago.secondary) {
    section.append(button(uiCopy('Second island — unlocks at Town Hall 10', 'Druga wyspa — od Ratusza 10'), () => openPanel('archipelago'), { class: 'action secondary', 'data-archipelago-entry': '' }));
    return section;
  }
  section.append(stat(uiCopy('Ship capacity', 'Pojemność statku'), el('span', { 'data-ship-capacity': '' }, count(archipelago.shipCapacity))));
  const destination = el('select', { 'aria-label': uiCopy('Destination island', 'Wyspa docelowa'), 'data-island-destination': '' }, Object.keys(archipelago.worlds).filter(id => id !== archipelago.activeIslandId).map(id => el('option', { value: id, 'data-i18n-ignore': '' }, islandNameFor(id))));
  const cargoInputs = new Map();
  const form = el('form', { class: 'island-shipping-form', 'data-island-transfer-form': '', onsubmit: event => {
    event.preventDefault(); if (!allowIslandMutation()) return; settleActiveTick();
    const cargo = Object.fromEntries([...cargoInputs].map(([id, input]) => [id, Number(input.value)]).filter(([, amount]) => amount > 0));
    const result = Archipelago.sendIslandTransfer(archipelago, { fromIslandId: archipelago.activeIslandId, toIslandId: destination.value, cargo }, simulationNow());
    if (!result.ok) { toast(result.message); return; }
    void save(true); renderHUD(); if (dialog.open) renderPanel();
  } }, el('label', {}, uiCopy('Destination', 'Cel'), destination),
    ...MATERIAL_IDS.map(id => {
      const input = el('input', { type: 'number', min: '0', step: '1', value: '0', 'aria-label': text(nameOf(id)), 'data-island-cargo': id });
      cargoInputs.set(id, input);
      return el('label', {}, nameOf(id), input);
    }), el('button', { type: 'submit', class: 'action', 'data-send-island-transfer': '' }, uiCopy('Send ship — free', 'Wyślij statek — bezpłatnie')));
  section.append(form);
  const passengerAmount = el('input', { type: 'number', min: '1', max: '100', step: '1', value: '1', 'aria-label': uiCopy('Passenger count', 'Liczba pasażerów'), 'data-island-passenger-amount': '' });
  const passengerConfirmation=Development.isDevelopment(state)?el('p',{'data-v32-passenger-confirm':'','data-i18n-ignore':''}):null;
  if(passengerConfirmation){
    const updatePassengerConfirmation=()=>{passengerConfirmation.textContent=developmentText('MSG-PASSENGERS-CONFIRM',{liczba:count(Number(passengerAmount.value)||0),wyspa:islandNameFor(destination.value)});};
    passengerAmount.addEventListener('input',updatePassengerConfirmation);destination.addEventListener('change',updatePassengerConfirmation);updatePassengerConfirmation();
  }
  section.append(card(el('h4', {}, uiCopy('Passenger voyage', 'Rejs pasażerski')),
    note(uiCopy('To the destination selected above: up to 100 residents actually at Home, 30 real minutes, no coins. Normal meals are prepared at departure: 0.5 Food for each passenger with a bed and 1 Food for each passenger without one. The mother keeps at least 12 residents, a daughter 6; the destination needs free Town Hall population places. Its House provides beds separately. The shared ship carries people or goods.', 'Do wybranego powyżej celu możesz wysłać do 100 osób obecnych w Domu. Rejs trwa 30 rzeczywistych minut i nie kosztuje monet. Przy wypłynięciu przygotowujesz posiłki: po 0,5 jednostki żywności dla pasażera mającego łóżko i po 1 jednostce dla osoby bez łóżka. Na wyspie macierzystej zostaje minimum 12 mieszkańców, na córce — 6. U celu potrzeba wolnych miejsc w limicie Ratusza; liczbę łóżek określa osobno Dom. Wspólny statek przewozi ludzi albo towary.')),
    el('form', { 'data-island-passenger-form': '', onsubmit: event => {
      event.preventDefault(); if (!allowIslandMutation()) return; settleActiveTick();
      const result = Archipelago.sendPassengerTransfer(archipelago, { fromIslandId: archipelago.activeIslandId, toIslandId: destination.value, amount: Number(passengerAmount.value) }, simulationNow());
      if (!result.ok) { toast(text(result.message)); return; }
      void save(true); renderHUD(); if (dialog.open) renderPanel();
    } }, passengerAmount, passengerConfirmation, el('button', { type: 'submit', class: 'action', 'data-send-island-passengers': '' }, uiCopy('Send passengers — 30 minutes', 'Wyślij pasażerów — 30 minut')))));
  for (const transfer of archipelago.transfers || []) {
    if (transfer.status === 'complete') continue;
    const remaining = Math.max(0, ((transfer.arrivesAt ?? transfer.arrivalAt ?? simulationNow()) - simulationNow()) / 1000);
    const cargo = transfer.remainingCargo || transfer.cargo || {};
    const row = card(el('h4', { 'data-i18n-ignore': '' }, `${islandNameFor(transfer.fromIslandId)} → ${islandNameFor(transfer.toIslandId)}`),
      el('p', { 'data-i18n-ignore': '', 'data-island-voyage-status': transfer.id }, transfer.status === 'waiting' ? uiCopy('Waiting for destination storage space', 'Czeka na miejsce w magazynie docelowym') : uiCopy(`Sailing: ${durationText(remaining)} remaining`, `Rejs: pozostało ${durationText(remaining)}`)),
      el('p', { 'data-i18n-ignore': '' }, transfer.mode === 'passengers' ? uiCopy(`Passengers: ${transfer.passengers.length} / 100`, `Pasażerowie: ${transfer.passengers.length} / 100`) : costText(cargo)));
    if (transfer.status === 'waiting') row.append(button(uiCopy('Unload cargo that fits', 'Rozładuj mieszczący się towar'), () => {
      if (!allowIslandMutation()) return;
      const result = Archipelago.unloadIslandTransfer(archipelago, transfer.id, simulationNow());
      if (!result.ok) toast(result.message); else void save(true);
      renderHUD(); if (dialog.open) renderPanel();
    }, { class: 'action secondary', 'data-unload-island-transfer': transfer.id }));
    if(transfer.mode==='passengers'&&transfer.status==='waiting'&&Development.isDevelopment(state)){const target=el('select',{'aria-label':'Nowy cel pasażerów'},Object.keys(archipelago.worlds).filter(id=>id!==transfer.toIslandId).map(id=>el('option',{value:id},islandNameFor(id))));row.append(note('Pasażerowie czekają na miejsce w Ratuszu. Możesz skierować statek na inną swoją wyspę; rejs trwa 30 minut.'),target,button('Skieruj pasażerów',()=>{if(!allowIslandMutation())return;const result=Archipelago.redirectPassengerTransfer(archipelago,{transferId:transfer.id,toIslandId:target.value},simulationNow());toast(result.message);if(result.ok){void save(true);renderHUD();renderPanel();}},{class:'action secondary','data-v32-redirect-passengers':transfer.id}));}
    section.append(row);
  }
  const units = el('input', { type: 'number', min: '1000', max: '100000', step: '1000', value: '1000', 'aria-label': uiCopy('Additional ship capacity', 'Dodatkowa pojemność statku'), 'data-ship-capacity-units': '' });
  section.append(card(el('h4', {}, uiCopy('Increase ship capacity', 'Zwiększ pojemność statku')),
    el('p', { class: 'notice', 'data-i18n-ignore': '' }, uiCopy('A permanent extra 1000 cargo items costs 50 game coins. You can buy 1–100 expansions at once. Passenger capacity stays at 100, and shipping remains free.', 'Trwałe dodatkowe 1000 sztuk ładunku kosztuje 50 monet z gry. Jednorazowo możesz kupić od 1 do 100 rozszerzeń. Limit pasażerów nadal wynosi 100 osób. Sam przewóz pozostaje bezpłatny.')),
    units, button(uiCopy('Increase capacity with coins', 'Zwiększ pojemność za monety'), () => openShipCapacityPayment(Number(units.value)), { class: 'action paynow-payment-link', 'data-ship-capacity-payment': '' })));
  return section;
}
function openShipCapacityPayment(units) {
  if (document.getElementById('ship-capacity-checkout')) return;
  const increments = uncertainShipPurchase?.body.units ?? units / Archipelago.ARCHIPELAGO_RULES.capacityUnit;
  const quote = uncertainShipPurchase?.quote || Archipelago.quoteShipCapacity(archipelago, { units: increments });
  if (!quote.ok) { toast(quote.message); return; }
  const popup = createFlowDialog('ship-capacity-checkout', uiCopy('Increase cargo capacity', 'Zwiększ pojemność ładowni'), el('div', { 'data-i18n-ignore': '' },
    el('p', {}, uiCopy(`Additional capacity: ${count(increments * 1000)} items`, `Dodatkowa pojemność: ${count(increments * 1000)} sztuk`)),
    el('strong', { 'data-ship-capacity-price': '' }, uiCopy(`${count(quote.coins)} game coins`, `${count(quote.coins)} monet z gry`)),
    el('p', {}, uiCopy('Coins are taken from this island. Passenger capacity remains 100.', 'Monety zostaną pobrane z tej wyspy. Limit pasażerów pozostaje równy 100.'))));
  const close = () => { if (tradeMutationBusy || shipMutationPreparing) return; popup.close(); popup.remove(); };
  const actions = el('div', { class: 'flow-actions' }); popup.querySelector('.flow-body').append(actions);
  const status = el('p', { role: 'status', 'data-ship-capacity-status': '', 'data-i18n-ignore': '' }); popup.querySelector('.flow-body').append(status);
  const requestId = crypto.randomUUID(), payerIslandId = quote.payerIslandId || archipelago.activeIslandId;
  const confirm = button(uiCopy('Buy with coins', 'Kup za monety'), async () => {
    if (tradeMutationBusy || shipMutationPreparing || !uncertainShipPurchase && !allowIslandMutation()) return;
    shipMutationPreparing = true; confirm.disabled = true; cancel.disabled = true;
    let request = uncertainShipPurchase, commandSent = false;
    try {
      if (devAccount && devCloud.accountApiEnabled) {
        if (!request) {
          settleActiveTick();
          if (!await save(true, { allowShipPreparation: true })) throw new Error(uiCopy('Finish saving before buying capacity.', 'Zakończ zapis przed zwiększeniem pojemności.'));
          if (archipelago.activeIslandId !== payerIslandId) throw new Error(uiCopy('The active island changed. Reopen the capacity purchase.', 'Aktywna wyspa się zmieniła. Otwórz ponownie zakup pojemności.'));
          request = { quote, body: { units: increments, requestId, islandId: payerIslandId,
            expectedRevision: devSync.version?.revision, generation: devCloud.accountStatus?.generation ?? state.islandGeneration ?? 1 } };
        }
        tradeMutationBusy = true; shipMutationPreparing = false; uncertainShipPurchase = request; commandSent = true;
        await devCloud.requestGameService('/api/v1/ship-capacity', request.body);
        await reloadConfirmedIsland();
        uncertainShipPurchase = null;
      } else {
        const result = Archipelago.purchaseShipCapacity(archipelago, { units: increments, requestId }, simulationContext());
        if (!result.ok) throw new Error(result.message);
        if (!await save(true, { allowShipPreparation: true })) throw new Error(uiCopy('The purchase has not been saved.', 'Zakup nie został zapisany.'));
      }
      tradeMutationBusy = false; shipMutationPreparing = false; close(); renderHUD(); if (dialog.open) renderPanel();
    } catch (error) {
      let reconciled = false;
      if (commandSent) {
        try {
          await reloadConfirmedIsland();
          reconciled = !!archipelago.primary.commerce?.capacityPurchases?.some(receipt => receipt.id === request.body.requestId);
          if (reconciled || error.code && !['offline', 'timeout', 'rate-limited'].includes(error.code)) uncertainShipPurchase = null;
        } catch { /* Keep the immutable command until the same request can be checked. */ }
      }
      if (reconciled) { tradeMutationBusy = false; shipMutationPreparing = false; close(); toast(uiCopy('Capacity purchase confirmed.', 'Zakup pojemności potwierdzony.')); }
      else {
        status.textContent = uncertainShipPurchase ? uiCopy('The purchase is awaiting cloud confirmation. Retry checks the same purchase and cannot charge it twice. Other island actions are paused until it is confirmed.', 'Zakup czeka na potwierdzenie chmury. Ponowienie sprawdza ten sam zakup i nie pobierze monet drugi raz. Do potwierdzenia pozostałe działania na wyspie są wstrzymane.') : error.message;
        confirm.textContent = uncertainShipPurchase ? uiCopy('Check this purchase', 'Sprawdź ten zakup') : uiCopy('Buy with coins', 'Kup za monety');
        cancel.textContent = uncertainShipPurchase ? uiCopy('Close', 'Zamknij') : text('Cancel');
        toast(error.message);
      }
    } finally { tradeMutationBusy = false; shipMutationPreparing = false; confirm.disabled = false; cancel.disabled = false; renderHUD(); }
  }, { 'data-confirm-ship-capacity-payment': '' });
  const cancel = button('Cancel', close, { class: 'action secondary' });
  actions.append(confirm, cancel);
  if (uncertainShipPurchase) status.textContent = uiCopy('Check the preceding purchase before starting another.', 'Sprawdź poprzedni zakup, zanim rozpoczniesz kolejny.');
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal();
}

function harborOrderText(order) {
  const stages = { voyage: ['voyage', 'rejs'], unloading: ['unloading', 'rozładunek'], collecting: ['collection', 'odbiór'], supplying: ['delivery to Harbor', 'dostawa do Portu'], loading: ['loading', 'załadunek'], complete: ['complete', 'ukończone'], expired: ['expired', 'wygasło'] };
  const name = stages[order.stage] || [order.stage, order.stage];
  return uiCopy(`Stage: ${name[0]} · agreed price ${count(order.price)} coins`, `Etap: ${name[1]} · uzgodniona cena: ${count(order.price)} monet`) + (order.remaining > 0 ? ` · ${durationText(order.remaining)}` : '');
}
function refreshTradeOrders() {
  dialog.querySelectorAll('[data-harbor-order-status]').forEach(node => {
    const order = state.dock.orders.find(item => String(item.id) === node.dataset.harborOrderStatus);
    if (order) node.textContent = harborOrderText(order);
    else node.closest('.info-card')?.remove();
  });
  dialog.querySelectorAll('[data-market-order-status]').forEach(node => {
    const orders = state.market.orders.filter(item => item.resource === node.dataset.marketOrderResource);
    if (!orders.length) { node.closest('.info-card')?.remove(); return; }
    const amount = orders.reduce((sum, order) => sum + order.amount, 0);
    node.textContent = uiCopy(`${count(amount)} remaining`, `Pozostało: ${count(amount)}`);
  });
}
function fullPenaltyDescription(id) {
  const blocked = state.residents.filter(person => person.workplace === id && !(person.newbornRemaining > 0) && Residents.residentProductionBlocked?.(state, person));
  if (!blocked.length) return uiCopy('No active production-blockage penalty.', 'Brak aktywnej kary za przestój produkcji.');
  const penalties = blocked.map(person => Math.min(50, 10 * (1 + Math.floor((person.blockedSeconds || 0) / 86400))));
  const low = Math.min(...penalties), high = Math.max(...penalties);
  const loss = low === high ? `${low}` : `${low}–${high}`;
  const recipe = PRODUCTION_RECIPES[id], inputMissing = recipe?.input && (Logistics.centralAvailable?.(state, recipe.input) ?? state.resources[recipe.input]) < recipe.amount;
  const product = text(nameOf(PRODUCTION_RECIPES[id]?.output || Object.entries(PRODUCTION_RECIPES).find(([key]) => key === id)?.[1]?.resource || ({ farm: 'grain', lumber: 'wood', quarry: 'stone', mill: 'food', sawmill: 'planks' }[id]) || 'materials'));
  return inputMissing
    ? uiCopy(`Production has stopped because ${text(nameOf(recipe.input))} is missing. Affected workers lose ${loss} happiness points each until production resumes or they are recalled Home.`, `Produkcja stoi, ponieważ brakuje surowca: ${text(nameOf(recipe.input))}. Kara wynosi ${loss} punktów szczęścia na pracownika. Dostarcz surowiec albo odeślij pracowników do Domu.`)
    : uiCopy(`Local storage is full, so production of ${product} has stopped. This frustrates workers while they remain assigned here. Empty local storage or recall the workers Home. The current blockage penalty is ${loss} happiness points per affected worker.`, `Magazyn lokalny jest pełny, dlatego dalsza produkcja (${product}) nie jest możliwa. To frustruje pracowników. Dopóki są przypisani do tego budynku, obejmuje ich kara za przestój: ${loss} punktów szczęścia na pracownika. Opróżnij magazyn albo odeślij pracowników do Domu.`);
}

function happinessBreakdown() {
  return happinessGroups(state).map(group => el('div', { class: 'happiness-row' },
    el('span', {}, group.building ? titleOf(group.building) : 'Available and returning'),
    el('strong', {}, `${group.count} ${group.count === 1 ? 'resident' : 'residents'} · ${happinessPercent(group.happiness)}`)));
}
function individualHappinessRules() {
  const rows = [
    ['Fed and employed', '+2 points/h'],
    ['Fed, unemployed for up to 12 h', '+1 points/h'],
    ['Fed, unemployed for more than 12 h', '−4 points/h'],
    ['Hungry for up to 12 h, employed', '+1 points/h'],
    ['Hungry for more than 12 h, employed', '−4 points/h'],
    ['Hungry and unemployed, both for more than 12 h', '−10 points/h']
  ];
  return rules('Individual happiness rules',
    note('Eating adds +1 point per hour and actual work adds another +1. After twelve accumulated hungry hours, hunger costs −5 points/hour until feeding resumes; one full uninterrupted fed hour resets that clock. Assignment pauses the unemployment penalty during the walk; arrival resets its clock. Returning home counts as unemployment.'),
    el('table', { class: 'happiness-rules-table' },
      el('caption', {}, 'Hourly changes before housing, storage and temporary bonuses'),
      el('thead', {}, el('tr', {}, el('th', { scope: 'col' }, 'Resident state'), el('th', { scope: 'col' }, 'Change'))),
      el('tbody', {}, rows.map(([label, value]) => el('tr', {}, el('th', { scope: 'row' }, label), el('td', {}, value))))),
    note('Hunger immediately halves production and transport, even during the grace period. Timers continue offline.'));
}
function residentRoster() {
  const details = el('details', { class: 'island-rules resident-roster', 'data-resident-roster': '' },
    el('summary', {}, 'Individual residents (', el('span', { 'data-resident-count': '' }, state.residents.length), ')'),
    el('ul', { class: 'resident-happiness-list', 'data-resident-list': '', 'aria-label': 'Individual resident happiness' }));
  details.addEventListener('toggle', () => { if (details.open) refreshResidentRosters(); });
  return details;
}
function residentRow(resident, displayName) {
  return el('li', { class: 'resident-happiness-row', 'data-resident-id': resident.id },
    el('div', { class: 'resident-summary' }, el('strong', { 'data-resident-name': '', 'data-i18n-ignore': '' }, displayName), el('strong', { 'data-resident-value': '' })),
    el('div', { class: 'resident-status' }, el('span', { 'data-resident-job': '' }), el('span', { 'data-resident-rate': '' }), el('span', { 'data-resident-housing': '', 'data-i18n-ignore': '' })),
    el('small', { 'data-resident-timers': '' }));
}
function refreshResidentRosters() {
  dialog.querySelectorAll('[data-resident-roster]').forEach(details => {
    details.querySelector('[data-resident-count]').textContent = state.residents.length;
    if (!details.open) return;
    const residents = new Map(state.residents.map(resident => [String(resident.id), resident]));
    const list = details.querySelector('[data-resident-list]');
    const people = createResidentDirectory(state,{language:language()});
    const groups = people.groups(state.residents);
    const signature = JSON.stringify(groups.map(group => [group.key,group.people.map(entry => [entry.uid,entry.label])]));
    if (list.dataset.residentSignature !== signature) {
      const scroll = list.scrollTop;
      list.replaceChildren(...groups.map(group => el('li', {class:'resident-role-group','data-resident-group':group.key},
        el('h4', {class:'resident-role-heading','data-i18n-ignore':''}, `${group.label} (${group.people.length})`),
        el('ul', {class:'resident-role-members'}, group.people.map(entry => residentRow(entry.person,entry.label))))));
      list.scrollTop = scroll;
      list.dataset.residentSignature = signature;
    }
    list.querySelectorAll('[data-resident-id]').forEach(row => {
      const resident = residents.get(row.dataset.residentId);
      const value = residentHappiness(state, resident);
      const rate = residentHappinessRate(state, resident);
      const roundedRate = roundUpHappiness(rate);
      const housed = Residents.residentHasHousing(state, resident);
      const housingBadge = row.querySelector('[data-resident-housing]');
      housingBadge.dataset.residentHousing = housed ? 'housed' : 'unhoused';
      housingBadge.textContent = housed ? uiCopy('Has a bed', 'Ma łóżko') : uiCopy('No bed · work ×0.5 · food ×2 · no House points', 'Bez łóżka · praca ×0,5 · jedzenie ×2 · bez punktów Domu');
      if(Development.isDevelopment(state)&&language()==='pl'){
        const meal=Development.Provisions.mealStatus(state,resident,developmentModelContext(state)),diet=meal.people[0]?.diet;
        const notes=[];
        if(meal.coverage<1)notes.push(developmentText('MSG-RATION-SHORT',{procent:Math.round(meal.coverage*100),tempo:Math.round(meal.multiplier*100)}));
        if(diet?.penalty>0)notes.push(developmentText('MSG-DIET-SHORT',{liczba:Math.max(0,diet.requiredTypes-diet.types),kara:diet.penalty}));
        if(!housed)notes.push(developmentText('MSG-NO-BED'));
        row.title=notes.join(' ');
      }
      row.querySelector('[data-resident-value]').textContent = happinessPercent(value);
      row.querySelector('[data-resident-job]').textContent = resident.visitGroup ? 'Visiting the Lighthouse' : resident.arrivalRemaining > 0 ? `Walking to ${titleOf(resident.workplace)} · ${durationText(resident.arrivalRemaining)}` : resident.workplace ? titleOf(resident.workplace) : resident.returnRemaining > 0 ? `Returning home · ${durationText(resident.returnRemaining)}` : 'At home';
      row.querySelector('[data-resident-rate]').textContent = state.lighthouseRemaining > 0 || resident.visitHappinessRemaining > 0 ? uiCopy('100 happiness points maintained', 'Utrzymywane 100 punktów szczęścia') : `${roundedRate > 0 ? '+' : roundedRate < 0 ? '−' : ''}${Math.abs(roundedRate)} points/h`;
      row.querySelector('[data-resident-timers]').textContent = `${resident.newbornRemaining > 0 && !(state.lighthouseRemaining > 0 || resident.visitHappinessRemaining > 0 || State.welcomeStatus?.(state)?.active) ? `Newborn: 0% for ${durationText(resident.newbornRemaining)} · ` : ''}${hasFoodForResidents(state) ? 'Fed' : `Hungry for ${durationText(resident.hungerSeconds)}`} · ${resident.workplace ? uiCopy('Assigned', 'Przydzielony') : resident.visitGroup ? 'Visit in progress' : `Without work for ${durationText(resident.unemployedSeconds)}`}${resident.visitCooldownRemaining > 0 ? ` · Next visit in ${durationText(resident.visitCooldownRemaining)}` : ''}${resident.visitHappinessRemaining > 0 ? ` · 100% bonus: ${durationText(resident.visitHappinessRemaining)}` : ''}`;
    });
    // Opening the disclosure adds live rows after the panel's initial render.
    localize(details);
  });
}
function blessingDescription() {
  const automatic = state.chapelRemaining > 0 ? `Upgrade bonus: ${durationText(state.chapelRemaining)} remaining, +${state.buildings.chapel.level * 10} happiness.` : 'No active upgrade bonus.';
  const manual = state.blessingRemaining > 0 ? `Blessing: +20 happiness for ${durationText(state.blessingRemaining)}.` : `Uses remaining: ${dailyBlessing().remaining}.`;
  return `${automatic} ${manual}${state.paidBlessingCooldownRemaining > 0 ? ` Next paid blessing in ${durationText(state.paidBlessingCooldownRemaining)}.` : ''}`;
}
function chapelCareDescription() {
  return uiCopy('From Chapel level 3, use a manual blessing at least every 3 + Chapel level days. Neglect can trigger a harmful wreck 6–15 days after that grace period. The Lighthouse protects the island while its global bonus lasts.', 'Od 3. poziomu kaplicy pamiętaj o regularnym odbieraniu błogosławieństw. Przerwa między nimi nie powinna być dłuższa niż 3 + poziom kaplicy dni. Po przekroczeniu tego czasu masz jeszcze 6–15 dni, zanim na wyspę może trafić niebezpieczny wrak. Bonus latarni chroni przed tym zdarzeniem przez cały czas swojego działania.');
}
function chapelGraceWrathPanel() {
  const level = state.buildings.chapel.level;
  const allowedDays = 3 + level;
  return el('section', { class: 'chapel-care-guide', 'data-chapel-grace-wrath': '', 'data-i18n-ignore': '' },
    el('h4', {}, uiCopy('Divine grace and wrath', 'Łaska i gniew boży')),
    el('p', {}, uiCopy('Grace appears as favourable wreck events: treasure, supplies, a castaway or a temporary Farm bonus. They are random events, not a guaranteed extra reward for each blessing. A manual blessing gives its stated material and happiness reward immediately.', 'Łaska objawia się w sprzyjających wydarzeniach związanych z wrakiem: skarbie, zapasach, rozbitku lub czasowej premii do produkcji zboża w gospodarstwie. To zdarzenia losowe, a nie gwarantowana dodatkowa nagroda za każde błogosławieństwo. Ręczne błogosławieństwo od razu daje podane zasoby i premię do szczęścia.')),
    el('p', {}, level < 3 ? uiCopy('Neglect is monitored from Chapel level 3. Before that level, lack of blessings does not start the divine-wrath forecast.', 'Zaniedbanie jest monitorowane od poziomu Kaplicy 3. Wcześniej brak błogosławieństw nie uruchamia prognozy gniewu bożego.') : uiCopy(`Use a manual blessing at least once every ${allowedDays} days (3 + Chapel level). After exceeding that allowance, a harmful wreck may occur after a further 6–15 days: plague, royal tax, beetles or damaged roads. A new blessing renews the allowance. Plague does not reduce population below twelve on the mother island or six on a daughter. The Lighthouse protects the island while its global bonus lasts.`, `Używaj ręcznego błogosławieństwa co najwyżej co ${allowedDays} dni (3 + poziom Kaplicy). Po przekroczeniu tego odstępu, po kolejnych 6–15 dniach może wystąpić szkodliwy wrak: dżuma, podatek królewski, korniki lub uszkodzone drogi. Kolejne błogosławieństwo odnawia dozwolony odstęp. Dżuma nie zmniejsza populacji poniżej dwunastu osób na matce lub sześciu na córce. Latarnia chroni wyspę przez czas swojej globalnej premii.`)),
    worldEventsPanel());
}
function blessingPanel() {
  return card(el('h3', {}, 'Chapel and blessings'),
    chapelGraceWrathPanel(),
    note('Completing a Chapel upgrade gives everyone +10 happiness per new level for 10 hours. Level 1 has no passive bonus.'),
    el('p', { 'data-chapel-time': '', class: 'notice' }, blessingDescription()),
    note('A manual blessing grants +50 of every resource and +20 happiness to everyone for one hour. One free use renews at Warsaw midnight without accumulating. Only one manual blessing can be active at a time.'),
    button('Activate free blessing', () => perform({ type: 'blessing' }), { disabled: state.blessingRemaining > 0 || !dailyBlessing().available, 'data-blessing': '' }),
    button(`Paid blessing · ${count(100 * state.buildings.chapel.level)} coins`, () => perform({ type: 'paidBlessing' }), { class: 'action secondary', disabled: state.blessingRemaining > 0 || state.resources.coins < 100 * state.buildings.chapel.level || (state.paidBlessingCooldownRemaining || 0) > 0, 'data-paid-blessing': '' }),
    adBlessingButton(), paymentButton({ kind: 'blessing' }),
    note('A paid blessing costs 100 × Chapel level coins and has the same effect. Paid and ad uses share a 4-hour cooldown from the end of the previous paid or ad effect. A free daily use does not move that deadline. Active blessings cannot overlap.'),
    note(chapelCareDescription()));
}
function marketPanel() {
  if (!workplaceUnlocked(state, 'market')) return note('The Market unlocks at Town Hall level 2.');
  const rows = developmentVisibleGoods().map(id => card(el('h3', {}, nameOf(id)),
    el('div', { class: 'stat-grid' }, stat('Available at Market', el('span', { 'data-market-stock': id }, count(state.market.stock[id]))), stat('Locked for one hour', el('span', { 'data-market-locked': id }, count(state.market.locked.filter(lot => lot.resource === id).reduce((sum, lot) => sum + lot.amount, 0))))),
    button('Bring 10 to Market', () => perform({ type: 'marketOrder', resource: id, amount: 10 }), { class: 'action secondary', 'data-market-order': id }),
    button('Return goods to Warehouse', () => perform({ type: 'marketDispatch', resource: id, amount: Math.max(0, state.market.stock[id] - (state.market.dispatch?.[id] || 0)) }), { class: 'action secondary', 'data-market-dispatch': id }),
    premiumTransportButton({ route: 'marketOutbound', resource: id, amount: Math.max(0, state.market.stock[id] - (state.market.dispatch?.[id] || 0)) })));
  const from = el('select', { id: 'market-from', 'aria-label': 'Goods offered' }, developmentVisibleGoods().map(id => el('option', { value: id }, nameOf(id))));
  const to = el('select', { id: 'market-to', 'aria-label': 'Goods received' }, developmentVisibleGoods({target:true}).map(id => el('option', { value: id, selected: id === 'stone' }, nameOf(id))));
  const quantity = el('input', { id: 'market-quantity', type: 'number', min: Development.isDevelopment(state)?'1':'10', step: Development.isDevelopment(state)?'1':'10', value: '10', 'aria-label': 'Quantity to exchange' });
  const preview=el('p',{class:'notice','data-market-value-preview':'','data-i18n-ignore':''});
  const updatePreview=()=>{if(!Development.isDevelopment(state))return;const offered=Development.Provisions.GOODS[from.value],received=Development.Provisions.GOODS[to.value],amount=Number(quantity.value);if(!Number.isSafeInteger(amount)||amount<1){preview.textContent='Podaj dodatnią, pełną liczbę sztuk.';return;}if(from.value===to.value||offered.category!==received.category){preview.textContent='Wybierz dwa różne towary tej samej kategorii.';return;}const output=Math.floor(amount*offered.price*.9/received.price+1e-9);preview.textContent=`Za ${count(amount)} szt. ${nameOf(from.value)} otrzymasz ${count(output)} szt. ${nameOf(to.value)} po prowizji 10%. Wynik zaokrąglamy w dół do pełnych sztuk.`;};
  from.addEventListener('change',updatePreview);to.addEventListener('change',updatePreview);quantity.addEventListener('input',updatePreview);updatePreview();
  const categoryInfo=Development.isDevelopment(state)?'Wymieniaj towary według ich bazowej wartości, w obrębie tej samej kategorii. Prowizja wynosi 10%, a liczbę otrzymanych sztuk zaokrąglamy w dół. Wybierz towary, aby sprawdzić wynik przed potwierdzeniem.':null;
  const categoryRows=Development.isDevelopment(state)?[1,2,3].map(category=>el('p',{'data-i18n-ignore':''},`Kategoria ${['I','II','III'][category-1]}: ${developmentVisibleGoods({target:true}).filter(id=>Development.Provisions.GOODS[id].category===category).map(nameOf).join(', ')}.`)):[];
  return el('div', {}, state.buildings.townhall.level >= 6 ? playerTradePanel() : null, el('h3', {}, 'Market — barter without coins'),
    categoryInfo?el('div',{class:'notice','data-i18n-ignore':''},el('p',{},categoryInfo),...categoryRows):note('Raw materials: Wood, Stone, Grain. Processed goods: Planks, Food. Exchange within one category at 1:1 before the 10% fee: 10 units yield 9. There is no limit on the number of exchanges.'),
    el('div', { class: 'stat-grid' }, stat('Storage used', el('strong', { 'data-market-used': '' }, `${count(marketUsed(state))} / ${count(marketCapacity(state))}`)), stat('Delivery to Market', el('span', { 'data-logistics-stat': 'market-rate' }, transportRate('market')))),
    el('p', { class: 'notice', 'data-market-timer': '' }, state.market.locked.length ? durationText(Math.min(...state.market.locked.map(lot => lot.remaining))) : 'No locked goods'),
    note('Market workers carry goods in both directions. Arrivals are locked for one hour and expire after 24 hours. Exchanged goods receive a fresh 24-hour deadline. Request a return delivery to bring goods back to central storage.'),
    card(el('h3', {}, 'Exchange goods'), el('div', { class: 'market-exchange-fields' }, el('label',{},uiCopy('Goods offered','Oddajesz'),from),el('label',{},uiCopy('Goods received','Otrzymujesz'),to),el('label',{},uiCopy('Quantity','Liczba sztuk'),quantity)), Development.isDevelopment(state)?preview:null, button('Exchange — 10% fee', () => perform({ type: 'marketExchange', from: from.value, to: to.value, amount: Number(quantity.value) }), { 'data-market-exchange': '' })),
    ...(state.market.orders || []).map(order => card(el('h3', {}, `Delivery to Market: ${nameOf(order.resource)}`), el('p', { 'data-market-order-status': order.id || order.resource, 'data-market-order-resource': order.resource, 'data-i18n-ignore': '' }, uiCopy(`${count(order.amount)} remaining`, `Pozostało: ${count(order.amount)}`)), premiumTransportButton({ route: 'marketInbound', resource: order.resource }))),
    el('div', { class: 'panel-grid' }, rows));
}
function visibleNotifications() {
  return state.notifications.map(item => notificationPresentation(item, language())).filter(item => state.settings.notificationCategories?.[notificationCategory(item)] !== false).map(item => item.effectId || item.worldEventId || item.kind?.startsWith('world-event-') ? item : ({ ...item, title: omitTaxInformation(item.title), message: omitTaxInformation(item.message) })).filter(item => item.title || item.message);
}
function omitTaxInformation(text = '') {
  const value = String(text)
    .replace(/\s+and\s+doubles?\s+taxes\s+for\s+(\d+\s+hours?)/gi, ' for $1')
    .replace(/\s*(?:,?\s*and\s+)?taxes\s*×\s*2/gi, '');
  return value.split(/(?<=[.!?])\s+/).filter(sentence => !/\btax(?:es)?\b/i.test(sentence)).join(' ').replace(/\s{2,}/g, ' ').trim();
}

function notificationsPanel() {
  return el('div', {}, ...(Activities.pendingTaskAchievements?.(state) || []).map(achievement => card(el('h3', {}, achievement.title), note('Your task reward is already received. Choose Share for the prototype 500-coin bonus or Skip.'), button('Review sharing reward', () => showTaskCelebration(achievement)))), button('Mark all as read', () => perform({ type: 'readNotifications' }), { class: 'action secondary' }), button('Delete read notifications', () => perform({ type: 'deleteReadNotifications' }), { class: 'action secondary', 'data-delete-read-notifications': '', disabled: !state.notifications.some(item => item.read) }), notificationFilterSettings(),
    visibleNotifications().length ? visibleNotifications().map(item => card(el('h3', {}, item.title), el('p', {}, item.message), el('small', {}, item.read ? 'Read' : 'New'), item.kind === 'loyalty-available' && Progression.loyaltyStatus(state).eligible ? button(uiCopy('Collect daily reward', 'Odbierz codzienną nagrodę'), () => perform({ type: 'claimLoyalty' }), { 'data-notification-claim-loyalty': '' }) : null)) : note('No notifications. Bonuses, penalties and storage alerts will appear here.'));
}
function quoteCoins(quote) { return Number(quote?.coins ?? quote?.price ?? quote?.totalCoins ?? NaN); }
function quotedButton(label, quoteFn, action, attrs = {}) {
  const node = button(label, () => perform(typeof action === 'function' ? action() : action), attrs);
  node._quoted = { label, quoteFn };
  refreshQuoteButton(node);
  return node;
}
function refreshQuoteButton(node) {
  const { label, quoteFn } = node._quoted;
  let quote;
  try { quote = quoteFn(); } catch { quote = { ok: false, message: 'This option is not available yet.' }; }
  const coins = quoteCoins(quote);
  node.textContent = Number.isFinite(coins) ? `${label} · ${count(coins)} coins` : label;
  node.disabled = !quote || quote.ok === false || !Number.isFinite(coins) || state.resources.coins < coins;
  node.title = quote?.message || (state.resources.coins < coins ? 'Not enough coins.' : '');
}
function premiumTransportButton(action, { payment = true } = {}) {
  const labels = { producer: 'Deliver local stock now', construction: 'Deliver building materials now', marketInbound: 'Bring goods to Market now', marketOutbound: 'Return Market goods now', dockInbound: 'Deliver to Harbor now', dockLoad: 'Load ship now', dockOutbound: 'Bring Harbor goods home now', dockUnload: 'Unload ship now' };
  return el('div', { class: 'transport-payment-options' }, quotedButton(labels[action.route] || 'Instant transport', () => Activities.quoteTransport?.(state, action), { type: 'premiumTransport', ...action }, { class: 'action secondary', 'data-premium-route': action.route }), payment ? paymentButton({ kind: 'transport', ...action }) : null);
}
function refreshUpgradeEstimate(node, id) {
  const project = state.buildings[id].construction || state.buildings[id].premiumService;
  const estimate = scheduledConstructionEstimate(id, project || buildingCost(state, id));
  const total = project?.stage === 'building' ? project.buildRemaining : estimate?.total;
  node.querySelector('[data-estimate-total]').textContent = Number.isFinite(total) ? durationText(total) : estimate?.reason ? 'Estimate unavailable' : 'Waiting for carriers';
  node.querySelector('[data-estimate-breakdown]').textContent = Number.isFinite(total) ? `Transport ${durationText(project?.stage === 'building' ? 0 : estimate.transport)} + building ${durationText(project?.stage === 'building' ? project.buildRemaining : estimate.building)}` : estimate?.reason || 'Assign warehouse carriers to calculate the time.';
}
function upgradeEstimateView(id) {
  const node = el('div', { class: 'upgrade-total-estimate', 'data-upgrade-estimate': id }, el('small', {}, 'Estimated transport + building'), el('strong', { 'data-estimate-total': '' }), el('small', { 'data-estimate-breakdown': '' }));
  refreshUpgradeEstimate(node, id);
  return node;
}
function refreshProducerUpgradeTimes(node, id) {
  const project = state.buildings[id].construction || state.buildings[id].premiumService;
  const estimate = scheduledConstructionEstimate(id, project || buildingCost(state, id));
  const transport = project?.stage === 'building' ? 0 : estimate?.transport;
  const construction = project?.stage === 'building' ? project.buildRemaining : estimate?.building;
  const reason = estimate?.reason || 'Assign warehouse carriers to estimate delivery and building time.';
  const unavailable = reason.includes('Town Hall') ? 'Upgrade Town Hall first' : reason.includes('warehouse carriers') || reason.startsWith('Assign warehouse') ? 'Waiting for carriers' : 'Estimate unavailable';
  for (const [selector, seconds] of [['[data-upgrade-delivery-time]', transport], ['[data-upgrade-build-time]', construction]]) {
    const value = node.querySelector(selector);
    value.textContent = Number.isFinite(seconds) ? durationText(seconds) : unavailable;
    value.title = Number.isFinite(seconds) ? '' : reason;
  }
}
function producerUpgradeTimes(id) {
  const node = el('div', { class: 'producer-upgrade-times', 'data-producer-upgrade-times': id, 'aria-label': 'Estimated delivery and building time' },
    el('div', {}, el('small', {}, 'Delivery'), el('strong', { 'data-upgrade-delivery-time': id })),
    el('div', {}, el('small', {}, 'Building'), el('strong', { 'data-upgrade-build-time': id })));
  refreshProducerUpgradeTimes(node, id);
  return node;
}
function producerPremiumFrame(id) {
  return el('div', { class: 'producer-premium-frame', 'data-producer-premium': id, 'aria-label': 'Premium building actions' },
    el('span', { class: 'producer-premium-label' }, 'Premium'),
    el('div', { class: 'producer-premium-buttons' },
      quotedButton('Buy building package', () => Activities.quotePremiumBuilding?.(state, id, { buildingCost }), { type: 'premiumBuyBuilding', building: id }, { 'data-premium-buy': id }),
      premiumTransportButton({ route: 'producer', building: id })));
}
function premiumInformationParagraphs() {
  return [
    uiCopy('Game-coin services are available from Town Hall 1. From Town Hall 3 you can also buy coins through Paynow: PLN 1 buys 10 coins. Ordinary upgrades still use materials.', 'Usługi za monety są dostępne od Ratusza 1. Od Ratusza 3 możesz również dokupić monety przez Paynow: 1 zł daje 10 monet. Zwykła rozbudowa nadal zużywa materiały.'),
    uiCopy('A full building purchase includes its materials, base Harbor value +25%, coin cost and instant transport. It finishes in 10 seconds without using your own materials.', 'Pełny zakup budynku obejmuje materiały według bazowej ceny Portu +25%, koszt monet i natychmiastowy transport. Kończy się po 10 sekundach bez używania Twoich materiałów.'),
    uiCopy('Transport quotes include cargo already on its way. A purchase is blocked before payment if ordinary cargo has no destination space.', 'Wycena transportu uwzględnia ładunki już w drodze. Przy braku miejsca na zwykły towar zakup jest blokowany przed płatnością.'),
    uiCopy('The estimate uses the current crew, food, active-play speed, roads and priorities. Faster deliveries also reduce the resulting building phase.', 'Estymata uwzględnia obsadę, wyżywienie, szybkość aktywnej gry, drogi i priorytety. Szybsze dostawy skracają także wynikającą z nich fazę budowy.')
  ];
}

function appendProjectPremiumControls(content, id) {
  const project = state.buildings[id].construction || state.buildings[id].premiumService;
  if (project) {
    const progress = el('div', { class: 'upgrade-project-controls' }, el('p', { 'data-project-status': project.order }, projectDescription(project)), projectDeliveryView(project));
    if (project.stage === 'building' && !project.premiumService) progress.append(el('div', { class: 'premium-options' }, Activities.quoteAccelerationOptions(state, project.order).map(({ percent }) => quotedButton(percent === 100 ? 'Finish construction now' : `Shorten building time by ${percent}%`, () => Activities.quoteAcceleration?.(state, project.order, percent), { type: 'premiumAccelerate', project: project.order, percent }, { class: 'action secondary', 'data-premium-percent': percent }))));
    if (project.stage === 'transport') progress.append(premiumTransportButton({ route: 'construction', project: project.order }));
    content.append(progress);
  }
  if (premiumActive(state) && !canAfford(state, buildingCost(state, id))) content.append(quotedButton('Schedule expected deliveries', () => Activities.quoteForecastPlan?.(state, id, { buildingCost }), { type: 'forecastPlan', building: id }, { class: 'action secondary', 'data-premium-forecast': id }));
}
function premiumBuildingPanel(id) {
  const content = card(informationHeading(`premium-${id}`, 'Premium building options', ...premiumInformationParagraphs()));
  content.classList.add('premium-building-panel');
  const actions = el('div', { class: 'upgrade-premium-buttons' }, quotedButton('Buy building package', () => Activities.quotePremiumBuilding?.(state, id, { buildingCost }), { type: 'premiumBuyBuilding', building: id }, { 'data-premium-buy': id }), paymentButton({ kind: 'building', building: id }));
  if (PRODUCTION_RECIPES[id]) actions.append(premiumTransportButton({ route: 'producer', building: id }, { payment: false }));
  content.append(el('div', { class: 'upgrade-action-estimate-row' }, actions, upgradeEstimateView(id)));
  appendProjectPremiumControls(content, id);
  return content;
}
function projectDeliveryView(project) {
  return el('div', { class: 'project-materials', 'data-project-materials': project.order, 'aria-label': 'Delivered materials compared with required materials' }, MATERIAL_IDS.filter(id => project.cost?.[id]).map(id => el('div', { class: 'upgrade-cost-row' },
    el('span', {}, nameOf(id)), el('strong', { 'data-project-delivery': project.order, 'data-delivery-resource': id }, `${count(project.delivered?.[id] || 0)} / ${count(project.cost[id])}`))));
}
function premiumPanel() {
  const status = Commerce.commerceStatus?.(state) || {};
  const amount = el('select', { id: 'paynow-amount', 'aria-label': uiCopy('Payment amount in PLN', 'Kwota płatności w PLN'), 'data-payment-amount': '', 'data-i18n-ignore': '' },
    ...(Commerce.COIN_PACKAGES || []).map(pack => el('option', { value: pack.grossGrosz, selected: pack.grossGrosz === 2000 }, `${new Intl.NumberFormat(language() === 'pl' ? 'pl-PL' : 'en-GB', { style: 'currency', currency: 'PLN' }).format(pack.grossGrosz / 100)} · ${pack.coins} ${uiCopy('coins', 'monet')}`)));
  const code = el('input', { id: 'promo-code', type: 'text', maxlength: '64', autocomplete: 'off', 'aria-label': 'Promotional code', 'data-promo-code': '' });
  return el('div', {},
    card(el('h3', {}, 'Paynow'), el('img', { src: 'assets/paynow-wordmark.svg', alt: 'Paynow', class: 'paynow-logo' }),
      note(uiCopy('Coin top-ups through Paynow unlock at Town Hall level 3. Game services use coins from level 1, regardless of where those coins came from.', 'Dokupowanie monet przez Paynow jest dostępne od Ratusza 3. Z usług za monety korzystasz od poziomu 1, niezależnie od tego, skąd pochodzą monety.')),
      el('div', { class: 'promo-code-fields' }, el('label', {}, 'PLN', amount), button('Go to Paynow payment', () => openPayment({ kind: 'coins', grossGrosz: Number(amount.value) }), { class: 'action paynow-payment-link', 'data-paynow-checkout': '', disabled: state.buildings.townhall.level < 3 }))),
    el('div', { class: 'stat-grid' }, stat('Treasury', `${count(state.resources.coins)} coins`), stat('Construction package', premiumActive(state) ? 'Active' : 'Not active'), stat('Standard game without ads', status.noAds ? 'Active' : 'Not active')),
    note(uiCopy('Standard ads disappear when confirmed purchases in the last 30 days total at least PLN 19.99. Ads for extra expedition time remain available. This is separate from the construction package.', 'Reklamy standardowej gry znikają przy co najmniej 19,99 zł potwierdzonych zakupów w ostatnich 30 dniach. Reklamy za dodatkowy czas ekspedycji pozostają. To osobne uprawnienie od pakietu budowlanego.')),
    card(el('h3', {}, 'Promotional code'), el('div', { class: 'promo-code-fields' }, el('label', {}, 'Code', code), button('Redeem code', () => redeemPromoFromServer(code.value.trim()), { 'data-redeem-promo-code': '' })), note(uiCopy('Code rewards and remaining places are verified before granting. Codes with a global limit require server confirmation.', 'Nagroda i dostępne miejsca są weryfikowane przed przyznaniem. Kody z limitem globalnym wymagają potwierdzenia serwera.'))),
    note('Building acceleration charges 1 coin per full minute saved, with a minimum of 5 coins. Choose 25%, 50%, 75% or instant completion. The current quoted price is shown before you choose.'),
    note('Instant transport costs 10 coins per necessary trip, including a partial last trip. Each material and each Harbor transport stage is priced separately.'),
    el('div', { class: 'panel-grid' }, Object.keys(BUILDINGS).map(id => card(el('h3', {}, titleOf(id)), button('Building options', () => openPanel('building', id), { class: 'action secondary' })))),
    card(el('h3', {}, 'Construction package'), note(`24 hours for ${count(1000 * state.buildings.townhall.level)} coins: +4 active construction places, unlimited queue and planning from forecast deliveries. Renewing adds another 24 hours to the remaining duration. Queued material costs include a 10% surcharge.`), quotedButton(premiumActive(state) ? 'Extend package by 24 h' : 'Activate package for 24 h', () => Activities.quoteConstructionPackage?.(state), { type: 'purchaseConstructionPackage' }, { 'data-construction-package': '' })),
    progressionOverview());
}
function simulationContext() {
  const caps = Commerce.runtimeCapabilities?.() || {};
  return { ...caps, devSimulation: caps.simulatedPayments === true || caps.simulatedAds === true };
}
async function redeemPromoFromServer(code) {
  if (!devAccount || typeof devCloud.redeemPromoCode !== 'function') {
    toast(uiCopy('Code redemption requires a signed-in account and the account service. No reward was granted.', 'Wykorzystanie kodu wymaga zalogowanego konta i połączenia z usługą kont. Nie przyznano nagrody.')); return;
  }
  const control = dialog.querySelector('[data-redeem-promo-code]');
  if (control) control.disabled = true;
  try {
    if (devSync && !await devSync.flush()) throw new Error(uiCopy('Wait for the cloud save before redeeming a code.', 'Poczekaj na zapis w chmurze przed użyciem kodu.'));
    await devCloud.redeemPromoCode(code);
    // The server has already applied the reward atomically. Reload it rather
    // than granting the same receipt for a second time in the browser.
    await reloadConfirmedIsland();
    toast(uiCopy('Promotional code redeemed.', 'Wykorzystano kod promocyjny.'));
    renderHUD(); if (dialog.open) renderPanel();
  } catch (error) { toast(error.message || uiCopy('The code could not be redeemed.', 'Nie udało się wykorzystać kodu.')); }
  finally { if (control?.isConnected) control.disabled = false; }
}
function paymentButton(action) {
  if (action.kind !== 'coins') return document.createComment('Services use the common coin wallet');
  return button(uiCopy('Buy coins through Paynow', 'Dokup monety przez Paynow'), () => openPayment(action), { class: 'action paynow-payment-link', 'data-paynow-kind': 'coins', disabled: state.buildings.townhall.level < 3 });
}
function openPayment(action) {
  if (document.getElementById('paynow-checkout')) return;
  const context = { ...simulationContext(), buildingCost };
  const quote = Commerce.quoteCheckout?.(state, action, { buildingCost });
  if (!quote?.ok) { toast(quote?.message || uiCopy('This payment is unavailable.', 'Ta płatność jest niedostępna.')); return; }
  const caps = Commerce.runtimeCapabilities?.() || {};
  const popup = createFlowDialog('paynow-checkout', 'Paynow', el('div', { 'data-i18n-ignore': '' },
    el('img', { src: 'assets/paynow-wordmark.svg', alt: 'Paynow', class: 'paynow-logo' }),
    el('strong', { 'data-payment-total': '' }, new Intl.NumberFormat(language() === 'pl' ? 'pl-PL' : 'en-GB', { style: 'currency', currency: 'PLN' }).format(quote.grossGrosz / 100)),
    caps.simulatedPayments ? el('p', { class: 'simulation-label' }, uiCopy('SIMULATION — no money will be charged', 'SYMULACJA — bez pobrania pieniędzy')) : el('p', {}, uiCopy('Paynow is awaiting merchant configuration. No payment has been started.', 'Paynow oczekuje na konfigurację konta sprzedawcy. Nie rozpoczęto płatności.'))));
  const close = () => { popup.close(); popup.remove(); };
  const actions = el('div', { class: 'flow-actions' }); popup.querySelector('.flow-body').append(actions);
  if (caps.simulatedPayments) actions.append(button('Confirm simulated payment', () => {
    const start = act(state, { type: 'startCheckout', ...action }, Date.now(), context);
    if (!start.ok) { toast(start.message); return; }
    const checkoutId = start.checkoutId || start.checkout?.id;
    const completed = perform({ type: 'completeCheckout', checkoutId }, context);
    if (completed) close();
  }, { 'data-confirm-simulated-payment': '' }));
  actions.append(button('Cancel', close, { class: 'action secondary' }));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal();
}
function adBlessingButton() {
  const noAds = Commerce.commerceStatus?.(state)?.noAds === true;
  return button(noAds ? 'Collect blessing without an ad' : 'Watch ad for a blessing', () => beginStandardReward('blessing'), { class: 'action secondary', 'data-ad-blessing': '', disabled: state.blessingRemaining > 0 || state.paidBlessingCooldownRemaining > 0 });
}

function taskId(task) { return String(task.id); }
function statusOfTask(task) {
  return Activities.taskStatus?.(state, task) || { remaining: Math.max(0, task.expiresAt - (state.activityClock || 0)), multiplier: task.multiplier || 1 };
}
function rewardForTask(task) { const preview = task.acceptedAt == null ? { ...task, multiplier: statusOfTask(task).multiplier } : task; return Activities.taskReward?.(preview) || task.reward; }
function taskIsActive(task) { return state.activeTaskId === task.id || statusOfTask(task).active === true; }
function taskActionLabel(task) {
  if (taskIsActive(task)) return `Active · bonus ×${task.multiplier}`;
  return task.acceptedAt == null ? `Start task · reward ×${statusOfTask(task).multiplier || 1}` : `Resume task · bonus ×${task.multiplier}`;
}
function taskCard(task, compact = false) {
  const status = statusOfTask(task), id = taskId(task), active = taskIsActive(task);
  const inactive = !!state.activeTaskId && !active;
  const content = el('section', { class: `${compact ? 'activity-task' : 'info-card task-card'}${active ? ' is-active-task' : ''}${inactive ? ' is-inactive-task' : ''}`, 'data-task': id, 'data-task-active': String(active), 'data-task-inactive': String(inactive) },
    el('div', { class: 'task-card-heading' }, el('span', { class: `task-size task-size-${task.size}` }, ({ small: 'Small', medium: 'Medium', large: 'Large' })[task.size] || task.size), active ? el('span', { class: 'task-active-label', 'data-task-active-label': id }, 'Active') : null, el('span', { class: 'task-countdown', 'data-task-countdown': id }, durationText(status.remaining))),
    el(compact ? 'h4' : 'h3', {}, task.title),
    el('p', { class: 'task-reward', 'data-task-reward': id }, `Reward: ${costText(rewardForTask(task))}`));
  if (compact) {
    if (active) content.append(el('div', { class: 'task-compact-progress' }, Object.entries(task.requirements || {}).map(([resource, required]) => el('div', {}, el('span', {}, nameOf(resource)), el('strong', { 'data-task-progress': id, 'data-task-resource': resource }, `${count(task.deposited?.[resource] || 0)} / ${count(required)}`)))));
    content.append(button(active ? 'Active · deliver goods' : status.canActivate ? taskActionLabel(task) : 'View task', () => { if (!taskIsActive(task) && statusOfTask(task).canActivate) openTaskAcceptance(task); else openPanel('tasks'); }, { class: `activity-task-button${inactive ? ' inactive-task-view' : ''}`, 'data-task-open': id, 'data-task-start-disabled': String(inactive) }));
  } else {
    content.append(button(taskActionLabel(task), () => openTaskAcceptance(task), { disabled: active || !status.canActivate, 'data-task-accept': id }));
    for (const [resource, required] of Object.entries(task.requirements || {})) {
      const delivered = task.deposited?.[resource] || 0;
      const quantity = el('input', { type: 'number', min: '1', step: '1', value: String(Math.max(1, Math.min(required - delivered, Math.floor(spendable(resource))))), disabled: !active, 'aria-label': `${nameOf(resource)} contribution for ${task.title}`, 'data-task-input': `${id}-${resource}` });
      content.append(el('div', { class: 'task-deposit-row' }, el('div', {}, el('strong', {}, nameOf(resource)), el('span', { 'data-task-progress': id, 'data-task-resource': resource }, `${count(delivered)} / ${count(required)}`)), quantity,
        button('Donate', () => perform({ type: 'taskDeposit', task: task.id, resource, amount: Number(quantity.value) }), { class: 'action secondary', disabled: !active || delivered >= required || spendable(resource) < 1, 'data-task-deposit': `${id}-${resource}` })));
    }
    content.append(note(active ? 'Donated goods cannot be withdrawn. Complete every requirement before the deadline to receive the displayed reward.' : state.activeTaskId ? 'Finish the active task before starting another one.' : 'Start this task to begin donating goods. Only one task can be active.'));
  }
  return content;
}
const activityStack = el('aside', { class: 'island-activity-stack', 'aria-label': 'Current Lighthouse tasks and expeditions' });
layer.append(activityStack);
for (const id of ['objective-title', 'objective-repair', 'objective-wood', 'objective-stone', 'expedition-preview', 'expedition-start']) document.getElementById(`hit-${id}`)?.remove();
function renderActivityStack() {
  const tasks = state.lighthouseTasks || [];
  const mission = Missions.missionHeadline(state);
  const missionSignature = [mission.chapter?.id, mission.chapter?.status, mission.kind, mission.index, mission.task?.id, mission.task?.status];
  const signature = JSON.stringify([missionSignature, language(), state.adventures?.sequence, state.adventures?.active?.id, state.adventures?.active?.stage, state.activeTaskId, tasks.map(t => [t.id, t.acceptedAt, t.multiplier, t.deposited, statusOfTask(t).multiplier])]);
  if (activitySignature !== signature || !activityStack.firstChild) {
    activitySignature = signature;
    activityStack.replaceChildren(
      el('div', { class: 'activity-section-heading' }, el('h3', { 'data-i18n-ignore': '' }, uiCopy('Current missions', 'Aktualne Misje')), button(uiCopy('Open', 'Otwórz'), () => openPanel('tasks'), { class: 'activity-link', 'data-open-lighthouse-missions': '' })),
      el('p', { class: 'notice', 'data-i18n-ignore': '' }, mission.task ? `${language() === 'pl' ? mission.task.titlePl : mission.task.title} · ${mission.index}/${mission.total}` : uiCopy('Develop your island and restore its guiding light.', 'Rozwijaj wyspę i przywracaj blask jej Latarni.')),

      ...(!mission.available ? tasks.slice(0, 1).map(task => taskCard(task, true)) : []),
      el('div', { class: 'activity-section-heading' }, el('h3', { 'data-i18n-ignore': '' }, uiCopy('What can you do now?', 'Co możesz zrobić teraz?'))),
      ...adventureChoiceButtons(),
      el('div', { class: 'activity-section-heading' }, el('h3', {}, 'Expeditions'), button('Choose a minigame', () => openPanel('expeditions'), { class: 'activity-link' })),
      button('Choose a minigame', () => openPanel('expeditions'), { class: 'activity-expedition', 'data-advisor-expeditions-entry':'' }));
  }
  activityStack.querySelectorAll('[data-task-countdown]').forEach(node => { const task = tasks.find(t => taskId(t) === node.dataset.taskCountdown); if (task) node.textContent = durationText(statusOfTask(task).remaining); });
}
function houseHappinessPanel() {
  const status = State.houseHappinessStatus?.(state);
  if (!status) return card(el('h3', {}, uiCopy('House happiness', 'Szczęście z Domu')));
  return card(informationHeading('house-happiness', 'House happiness',
    uiCopy('The House stores up to seven unspent daily portions. At Warsaw midnight each portion records the number of residents with beds. A full bank keeps its saved points rather than adding an eighth portion.', 'Dom przechowuje do siedmiu niewydanych porcji dobowych. O północy Warszawy porcja jest naliczana według liczby mieszkańców mających łóżko. Pełny bank zachowuje zapisane punkty i nie dodaje ósmej porcji.'),
    uiCopy('Give happiness to all eligible residents together. Points are not automatically spent or removed at the end of the day. Residents without beds, settling newcomers and residents fixed at 100 cannot receive them.', 'Rozdajesz szczęście zbiorowo wszystkim uprawnionym mieszkańcom. Punkty nie są automatycznie rozdawane ani kasowane na koniec dnia. Nie otrzymują ich osoby bez łóżek, w okresie osiedlania lub z wymuszonymi 100 punktami.')),
    el('div', { class: 'stat-grid' },
      stat(uiCopy('Saved points', 'Zachowane punkty'), el('span', { 'data-house-pool': 'points' }, count(status.points))),
      stat(uiCopy('Saved daily portions', 'Zachowane porcje dobowe'), el('span', { 'data-house-days': '' }, `${status.storedDays ?? 0} / 7`)),
      stat(uiCopy('Next daily portion', 'Kolejna porcja dobowa'), el('span', { 'data-house-pool': 'refresh' }, durationText(status.nextRefresh ?? status.refreshRemaining ?? state.houseHappinessPool.refreshRemaining)))),
    el('p', { class: 'notice', 'data-house-allocation-preview': '', 'data-i18n-ignore': '' }, uiCopy(`${status.eligible ?? 0} residents can receive up to ${status.perResident ?? 0} points each.`, `Uprawnionych mieszkańców: ${status.eligible ?? 0}. Na osobę: ${I18n.formatHappinessPoints(status.perResident ?? 0, 'pl')}.`)),
    button(uiCopy(`Give happiness to residents · up to +${status.perResident ?? 0} each`, `Przekaż szczęście mieszkańcom · do +${status.perResident ?? 0} na osobę`), () => perform({ type: 'houseHappinessAll' }), { 'data-house-everyone': '', disabled: !status.canDistribute }),
    status.points > 0 && !status.canDistribute ? button(uiCopy('Keep points for later', 'Zachowaj punkty na później'), () => perform({ type: 'houseHappinessSave' }), { 'data-house-save-points': '', class: 'action secondary' }) : null);
}
function prayerPanel() {
  const status = Residents.residentPrayerStatus?.(state);
  if (!status) return document.createComment('Prayer status unavailable');
  const available = state.residents.filter(person => Residents.availableResidentCount ? Residents.canPrayResident?.(state, person) : false);
  const selection = el('select', { 'aria-label': uiCopy('Resident to send to prayer', 'Mieszkaniec do wysłania na modlitwę'), 'data-prayer-resident': '' });
  const candidates = status.availableResidents || available;
  const people = createResidentDirectory(state,{language:language()});
  for (const group of people.groups(candidates)) selection.append(el('optgroup', {label:group.label}, group.people.map(entry =>
    el('option', {value:entry.person.id,'data-i18n-ignore':''},entry.label))));
  const quote = () => Residents.residentPrayerQuote?.(state, [Number(selection.value)]);
  const details = el('p', { 'data-prayer-quote': '', 'data-i18n-ignore': '' });
  const control = button(uiCopy('Send to prayer', 'Wyślij na modlitwę'), () => perform({ type: 'prayResident', residentId: Number(selection.value) }), { 'data-prayer-start': '' });
  const update = () => {
    const q = quote(); control.disabled = !q?.ok;
    details.textContent = q?.ok ? uiCopy(`Price: ${count(q.coins)} coins. Total time: ${durationText(q.duration ?? q.seconds)} including the walk there and back.`, `Cena: ${count(q.coins)} monet. Łączny czas: ${durationText(q.duration ?? q.seconds)}, razem z dojściem i powrotem.`) : text(q?.message || 'No resident is available at Home.');
  };
  selection.addEventListener('change', update); update();
  return card(el('h3', {}, uiCopy('Individual prayer', 'Indywidualna modlitwa')), note(uiCopy('Choose a resident who is at Home. The total time is ten minutes per Town Hall level. The resident keeps eating, and prayer does not count as unemployment. On returning Home, they receive 50 happiness points for six hours. The Chapel level sets the number of simultaneous places.', 'Wybierz mieszkańca, który jest w Domu. Łączny czas wynosi 10 minut za każdy poziom Ratusza. Mieszkaniec nadal je, a modlitwa nie jest traktowana jako bezrobocie. Po powrocie do Domu otrzyma 50 punktów szczęścia na sześć godzin. Poziom Kaplicy określa liczbę równoczesnych miejsc.')), selection, details, control,
    ...(status.active || []).map(person => el('p', { class: 'notice', 'data-prayer-active': person.id, 'data-i18n-ignore': '' }, uiCopy(`${people.label(person.id)}: ${durationText(person.remaining)} remaining`, `${people.label(person.id)}: pozostało ${durationText(person.remaining)}`))));
}
function visitsPanel() {
  if (!state.buildings.lighthouse.level) return card(el('h3', {}, 'Lighthouse visits'), note('Restore the Lighthouse to welcome visitors.'));
  const capacity = Residents.visitCapacity?.(state) ?? state.buildings.lighthouse.level * 2;
  const occupied = Residents.visitOccupancy?.(state) ?? (state.lighthouseVisits || []).reduce((sum, group) => sum + group.residentIds.length, 0);
  const choices = state.residents.filter(person => Residents.canVisitLighthouse?.(state, person));
  const selection = new Set();
  const quota = Residents.visitQuota?.(state);
  const packageQuote = Residents.visitPackageQuote?.(state);
  const content = card(el('h3', {}, 'Lighthouse visits'),
    el('div', { class: 'stat-grid' }, stat('Places occupied', `${occupied} / ${capacity}`), stat('Available at home', choices.length)),
    note('Visits last 4 hours, with no travel time and no early return. Rewards start when the group returns home: each visitor has 100 happiness points for 24 hours and must wait those 24 hours before another visit. Each returning group adds +10 happiness points to everyone for 6 hours; separate groups stack.'));
  const list = el('div', { class: 'visit-resident-picker' });
  const people = createResidentDirectory(state,{language:language()});
  for (const group of people.groups(choices)) {
    const members = el('div',{class:'resident-option-group-members'});
    const groupBox = el('fieldset',{class:'resident-option-group','data-resident-choice-group':group.key},
      el('legend',{'data-i18n-ignore':''},`${group.label} (${group.people.length})`),members);
    for (const entry of group.people) {
      const person = entry.person;
    const input = el('input', { type: 'checkbox', value: person.id, 'aria-label': uiCopy(`Send ${entry.label} to Lighthouse`, `Wyślij: ${entry.label} do Latarni`), onchange: event => {
      if (event.target.checked) selection.add(person.id); else selection.delete(person.id);
      summary.textContent = `${selection.size} selected / ${Math.max(0, capacity - occupied)} free places`;
    } });
      members.append(el('label', {}, input, el('span', {'data-i18n-ignore':''}, entry.label), el('strong', {}, happinessPercent(residentHappiness(state, person)))));
    }
    list.append(groupBox);
  }
  const summary = el('p', { class: 'visit-selection-summary' }, `0 selected / ${Math.max(0, capacity - occupied)} free places`);
  if (quota) content.append(note(`Rolling 24-hour entries: ${quota.freeRemaining} free + ${quota.paidRemaining} paid. Free entries: ${quota.limit} per 24 hours; ${quota.packagesRemaining} extra packages remain.`));
  if (packageQuote) content.append(quotedButton(`Buy visit package ${packageQuote.ordinal || ''}`, () => { const quote = Residents.visitPackageQuote?.(state); return quote ? { ...quote, coins: quote.cost } : quote; }, { type: 'buyVisitPackage' }, { class: 'action secondary', 'data-buy-visit-package': '' }));
  content.append(list, summary, button('Send selected residents', () => perform({ type: 'visitLighthouse', residentIds: [...selection] }), { disabled: !choices.length || occupied >= capacity, 'data-send-visit': '' }));
  for (const group of state.lighthouseVisits || []) content.append(el('p', { class: 'notice', 'data-visit-group': group.id }, `${group.residentIds.length} visitors return in ${durationText(group.remaining)}. This visit cannot be recalled.`));
  return content;
}
function missionViewStatus(current = state, options = {}) {
  return Missions.missionStatus(current, { buildingCost, constructionEstimate: Logistics.constructionScheduleEstimate, ...options });
}
function openMissionAdventure(kind, options = {}) {
  const action = { ...(options.startAction||{}), type: 'adventureStart', kind, ...(options.variant?{variant:options.variant}:{}), ...(options.storyId ? { storyId: options.storyId } : {}), ...(options.puzzleKind ? { puzzleKind: options.puzzleKind } : {}),
    ...(options.rescueContext?.missionId ? { assistanceMissionId: options.rescueContext.missionId } : {}) };
  if (performScene(action)?.ok) openPanel('adventures');
}
function tasksPanel() {
  const missions = createLighthouseMissionsPanel({ state, missionStatus: missionViewStatus, perform, language: language(), onOpenBuilding: id => openPanel('building', id), onOpenAdventure: openMissionAdventure });
  const overview = missionViewStatus(state, { previewSteps: false });
  if (overview.available) return el('div', { 'data-task-list': overview.task?.id || '', 'data-sequential-mission': '' }, missions, ...(state.lighthouseTasks || []).filter(task => task.id === state.activeTaskId).map(task => card(el('h3', { 'data-i18n-ignore': '' }, uiCopy('Previously accepted order', 'Zlecenie przyjęte wcześniej')), taskCard(task))), button(uiCopy('Adventures while you wait', 'Przygody podczas oczekiwania'), () => openPanel('adventures'), { class: 'action secondary', 'data-open-adventures': '' }));
  return el('div', { 'data-task-list': (state.lighthouseTasks || []).map(taskId).join(',') }, missions, el('h3', { 'data-i18n-ignore': '' }, uiCopy('Additional Lighthouse orders', 'Dodatkowe zlecenia Latarni')), note('You can work on one task at a time and donate goods directly from central storage, including in instalments. Donations cannot be withdrawn and are lost if the task expires. Each task has its own countdown; protected food reserves cannot be donated.'),
    button('Lighthouse — visits and upgrades', () => openPanel('building', 'lighthouse'), { class: 'action secondary' }),
    ...(state.lighthouseTasks || []).map(task => taskCard(task)));
}

function refreshTheatreMap() {
  if (Development.isDevelopment(state)) {
    theatreMapNode?.remove();
    theatreMapNode = null;
    theatreMapSignature = null;
    return;
  }
  const signature = JSON.stringify([state.islandId, language()]);
  if (signature === theatreMapSignature) return;
  theatreMapSignature = signature;
  if (!theatreMapNode) { theatreMapNode = el('div', { class: 'theatre-map-scene', 'data-theatre-map': '', 'aria-hidden': 'true' }); layer.append(theatreMapNode); }
  theatreMapNode.innerHTML = renderTheatreMapBuilding(state, { language: language(), prefix: 'island-theatre' });
}
function refreshAdventureEffects() {
  const signature = JSON.stringify([state.adventures?.effects || [], language()]);
  if (signature === adventureEffectsSignature) return;
  adventureEffectsSignature = signature;
  const next = renderAdventureEffects(state, { language: language() });
  if (adventureEffectsNode) adventureEffectsNode.replaceWith(next); else layer.append(next);
  adventureEffectsNode = next;
}
function performScene(action, context) {
  const prepare=action.type==='adventureStart'||action.type==='adventureInput'&&['puzzleReset','puzzleEasier','puzzleNextRoom','classicRetry','classicEasier'].includes(action.command);
  if(prepare)action={...action,deferStart:true};
  perform(action, context);
  const result=lastPerformedResult;
  const newScene=action.type==='adventureStart'||action.type==='adventureInput'&&['puzzleNextRoom','puzzleReset'].includes(action.command);
  if(result?.ok&&newScene){
    const reset=()=>{if(panel?.kind==='adventures'&&dialog.open){dialog.scrollTop=0;dialog.querySelector('.dialog-body')?.scrollTo({top:0,left:0,behavior:'instant'});}};
    reset();requestAnimationFrame(reset);
  }
  return result;
}
function theatrePanel() {
  if(Development.isDevelopment(state)) {
    const host=el('div',{'data-v32-theatre':''},renderTheatreControls(developmentPanelOptions()));
    if(language()==='pl')host.querySelector('[data-v32-column="secondary"]')?.append(el('details',{class:'v32-info','data-building-information':'theatre'},el('summary',{},'Informacje o budynku'),...developmentBuildingInformation('theatre',state).map(value=>el('p',{},value))));
    host.append(button('Dekoracje Teatru',()=>openPanel('theatre-garden'),{class:'action secondary'}));return host;
  }
  return theatreGardenPanel();
}
function theatreGardenPanel() {
  theatreController = createTheatrePanel({ state, language: language(), perform: performScene,
    persistence: devAccount ? 'cloud' : 'preview', getSaveStatus: () => devSyncStatus,
    onOpenAttractions: () => { closePanel(true); setDockCategory('decorations'); }, noAds: () => Commerce.commerceStatus(state).noAds,
    requestRewardedAd: ({ nonce }) => {
      const caps = Commerce.runtimeCapabilities();
      const cancel = () => { perform({ type: 'theatreCancelUpgradeAd', nonce }); };
      if (!caps.simulatedAds) { showAdUnavailable(); cancel(); return false; }
      simulateRewardedAd({ title: uiCopy('Improve your decoration', 'Upiększ dekorację'), onCancel: cancel,
        onComplete: receiptId => perform({ type: 'theatreCompleteUpgradeAd', nonce, receiptId }, { ...caps, devSimulation: true, rewardedAdVerified: true }) });
      return true;
    } });
  return theatreController.element;
}
function adventuresPanel() {
  const overview = missionViewStatus(state, { previewSteps: false });
  adventuresController = createAdventuresPanel({ state, language: language(), onAction: performScene, assistancePlan:()=>Missions.missionAssistancePlan(state,{buildingCost}), allowAdSimulation: Commerce.runtimeCapabilities().simulatedAds,
    onMainMission: () => {if(state.adventures?.active)performScene({type:'adventureSuspend'});openPanel('tasks');}, mainMission: { title: { pl: overview.task?.titlePl, en: overview.task?.title }, description: { pl: overview.task?.descriptionPl, en: overview.task?.description } },
    onMiniGame: kind => startExpedition(EXPEDITIONS[0].id, kind),
    onRewardedAd: action => {
      const caps = Commerce.runtimeCapabilities();
      if (!caps.simulatedAds) { showAdUnavailable(); return false; }
      simulateRewardedAd({ title: uiCopy('Extra building supplies', 'Dodatkowe elementy mostu'),
        onComplete: receiptId => performScene({ ...action, receiptId }, { ...caps, devSimulation: true, rewardedAdVerified: true, rewardedAdAuthorization: { purpose: 'adventure-bridge', adventureId: action.adventureId, nonce: receiptId, verified: true } }) });
      return true;
    }, onClose: () => closePanel(true) });
  return adventuresController.element;
}
function adventureChoiceButtons() {
  const all = Adventures.adventureChoices(state);
  const choices = Missions.recommendedMissionAdventures(state,all,3,{buildingCost,constructionEstimate:Logistics.constructionScheduleEstimate});
  return choices.map(choice => button(
    el('span', { 'data-i18n-ignore': '' }, typeof choice.title === 'object' ? choice.title[language()] : choice.titlePl && language() === 'pl' ? choice.titlePl : choice.title,
      el('small', {}, uiCopy('A short island adventure — open', 'Krótka przygoda na wyspie — otwórz'))),
    () => openMissionAdventure(choice.kind,choice), { class: 'activity-adventure-choice', 'data-adventure-choice': choice.id || choice.kind }));
}

function decorationsPanel() {
  const availability = Leisure.attractionAvailability?.(state);
  return el('div', {}, note('Five attractions are offered each day. Every offer reaches a random share of 1–50% of residents, limited by the number of eligible people. The price depends on the total happiness points awarded.'),
    note('Only one attraction can be active across the island. Its effect lasts six hours; the next attraction becomes available as soon as it ends.'),
    availability?.active ? note(`The next attraction is available in ${durationText(availability.nextAvailableIn || availability.remaining)}.`) : null,
    note('Buying the same attraction repeatedly grants 100%, 75%, 50%, 25%, then 0% of its original benefit. A 24-hour break restores its full benefit.'),
    button('View daily attractions', () => { closePanel(); setDockCategory('decorations'); }));
}

function pathsPanel() {
  const summary = Leisure.roadSummary(state);
  return el('div', {}, note('Upgrade 100 path sections through five levels. Each section upgrade costs 100 Stone and is immediate. All 100 sections must reach the previous level before you start the next.'),
    stat('Completed path level', summary.level), stat('Carrier speed bonus', `+${summary.speedPercent}%`), stat('Carrier load bonus', `+${summary.capacityPercent}%`),
    button('View path upgrades', () => { closePanel(); setDockCategory('paths'); }));
}

function effectiveAnimationsEnabled() { return !!state.settings.motion && (!matchMedia('(prefers-reduced-motion: reduce)').matches || state.settings.motionOverride === true); }
function devSyncMessage() {
  const messages = {
    loading:['Wczytywanie zapisu z chmury…','Loading your cloud save…'],
    saved:['Postęp zapisany w chmurze.','Progress saved to the cloud.'],
    pending:['Zmiany oczekują na potwierdzenie w chmurze.','Changes are awaiting cloud confirmation.'],
    saving:['Zapisywanie postępu w chmurze…','Saving progress to the cloud…'],
    offline:['Brak połączenia. Gra automatycznie ponawia zapis; działania są wstrzymane.','Connection lost. The game retries saving automatically; actions are paused.'],
    conflict:['Wczytywanie nowszego zapisu z innej sesji. Działania są wstrzymane.','Loading the newer save from another session. Actions are paused.'],
    'auth-required':['Sesja wygasła. Zaloguj się ponownie.','Your session expired. Sign in again.'],
    permission:['Brak dostępu do zapisu. Działania są wstrzymane.','Cloud access denied. Actions are paused.'],
    configuration:['Usługa kont wymaga konfiguracji. Działania są wstrzymane.','The account service requires setup. Actions are paused.'],
    'second-island-locked':['Kolejna wyspa wymaga potwierdzonego progu Ratusza matki: 10, 13, 16 i dalej co trzy poziomy. Ponów po zapisaniu postępu.','The next island requires the confirmed mother Town Hall threshold: 10, 13, 16 and every three levels. Retry after saving progress.'],
    'archipelago-island-loss':['Zapis nie może usunąć istniejącej wyspy. Wstrzymano działania, aby zachować postęp.','This save cannot remove an existing island. Actions are paused to preserve progress.'],
    'unverified-ship-capacity':['Zwiększenie pojemności statku wymaga potwierdzenia przez usługę konta gry. Monety nie zostały pobrane.','Ship capacity must be confirmed by the game account service. No coins were taken.'],
    'invalid-state':['Serwer nie przyjął zapisu. Wczytaj ostatni potwierdzony stan.','The server rejected the save. Reload the last confirmed state.'],
    'invalid-cloud-data':['Nie można odczytać zapisu. Nie zostanie nadpisany.','The cloud save cannot be read and will not be overwritten.'],
    'island-expired':['Wyspa wygasła po trzech miesiącach bez gry. Odśwież stronę, aby rozpocząć nową.','The island expired after three months without play. Reload the page to start again.']
  };
  return (messages[devSyncStatus]||messages.offline)[language()==='pl'?0:1];
}
function updateDevCloudStatus() {
  if(!devAccount||!devCloudUiReady)return;
  const failure=!['loading','saved','pending','saving'].includes(devSyncStatus);
  document.body.dataset.cloudStatus=devSyncStatus;
  if(!devCloudAlert){devCloudAlert=el('button',{type:'button',class:'dev-cloud-alert','data-i18n-ignore':'',onclick:async()=>{
    if (['auth-required', 'permission', 'configuration'].includes(devSyncStatus)) { finishDevSignout(); return; }
    const reloadConfirmed = ['invalid-state', 'second-island-locked', 'archipelago-island-loss', 'unverified-ship-capacity', 'invalid-cloud-data'].includes(devSyncStatus);
    await devSync.recover({ reloadConfirmed });
  }});document.body.append(devCloudAlert);}
  if (devSyncStatus === 'saved' && panelNotice === 'Cloud confirmation is required before another action.') { panelNotice = ''; dialog.querySelector('[data-panel-notice]')?.replaceChildren(); }
  const reloadLabel = ['invalid-state', 'second-island-locked', 'archipelago-island-loss', 'unverified-ship-capacity', 'invalid-cloud-data'].includes(devSyncStatus) ? uiCopy(' Reload the confirmed save.', ' Wczytaj potwierdzony zapis.') : ['auth-required', 'permission', 'configuration'].includes(devSyncStatus) ? uiCopy(' Return to login.', ' Wróć do logowania.') : '';
  devCloudAlert.hidden=!failure;devCloudAlert.textContent=devSyncMessage()+reloadLabel;
  if (failure) (document.querySelector('dialog[open]') || document.body).append(devCloudAlert);
  if(failure) { miniController?.dispose(); miniController=null; }
}
function finishDevSignout() {
  cancelStartupReplay('startup-identity-changed');devSigningOut=true;
  foregroundInterruptions.clear();
  pendingJourneySuspension = null;
  devSync?.dispose();devCloud.signOut();
  location.assign('harborlight-auth.html?mode=login');
}
function settingsPanel() {
  const checkbox = (key, label) => el('label', { class: 'setting-row' }, el('span', {}, label), el('input', { type: 'checkbox', checked: key === 'motion' ? effectiveAnimationsEnabled() : !!state.settings[key], onchange: event => perform({ type: 'setting', key, value: event.target.checked }) }));
  const languageSelect = el('select', { 'aria-label': 'Language', onchange: event => { perform({ type: 'setting', key: 'language', value: event.target.value }); renderLeisureDock(true); localize(); renderMobileDock(true); } }, el('option', { value: 'en', selected: language() === 'en' }, 'English'), el('option', { value: 'pl', selected: language() === 'pl' }, 'Polski'));
  const signout = devAccount ? el('div', { class: 'settings-session-actions' },
    button(uiCopy('Sign out', 'Wyloguj się'), async () => { settleActiveTick(); await save(true); devSigningOut = true; finishDevSignout(); },
      { class: 'action settings-signout', 'data-dev-signout': '', 'data-settings-signout': '' })) : null;
  const legalLinks = el('nav', { class:'settings-legal-links', 'aria-label':uiCopy('Game documents','Dokumenty gry'), 'data-settings-legal':'' },
    el('a', {href:'harborlight-terms.html',target:'_blank',rel:'noopener'}, uiCopy('Game Terms','Regulamin gry')),
    el('a', {href:'harborlight-privacy.html',target:'_blank',rel:'noopener'}, uiCopy('Privacy policy','Polityka prywatności')));
  const version = el('div', { class: 'setting-row', 'data-settings-version': '', 'data-i18n-ignore': '' },
    el('span', {}, uiCopy('Game version', 'Wersja gry')), el('strong', { 'data-game-version': '' }, GAME_VERSION));
  return el('div', {}, signout, version, legalLinks, devCloud.local&&devTimeStatus?.canAdvance?button('Zegar deweloperski',()=>openPanel('time'),{class:'action secondary','data-v32-dev-clock-open':''}):null, el('label', { class: 'setting-row' }, el('span', {}, 'Language'), languageSelect), notificationFilterSettings(), checkbox('motion', 'Animations and highlights'),
    !effectiveAnimationsEnabled() ? note(state.settings.motion ? uiCopy('Your device limits animations. Change its reduced-motion setting to enable water, smoke and island animation.', 'Na urządzeniu włączono ograniczenie animacji. Aby uruchomić ruch wody, dymu i wyspy, zmień ustawienia ograniczenia ruchu na urządzeniu.') : 'Animations are off. Enable the checkbox to turn on water, smoke and island movement.') : null,
    note(devAccount ? (language() === 'pl' ? 'Postęp zapisuje się automatycznie. Po zakończeniu wprowadzenia wyspa działa w czasie rzeczywistym, także podczas nieobecności.' : 'Progress saves automatically. After the introduction, the island continues in real time, including while you are away.') : PAGES_PREVIEW ? uiCopy('DEV preview: refreshing or closing this page starts a new island. Account progress is saved only in the separate account environment.', 'Podgląd DEV: odświeżenie lub zamknięcie strony rozpocznie nową wyspę. Postęp kont zapisuje się tylko w osobnym środowisku z logowaniem.') : 'Development preview runs in memory. Hosted accounts save exclusively in the cloud.'),
    el('div', { class: 'dialog-footer' },
      button(uiCopy('Help', 'Pomoc'), () => openPanel('help'), { class: 'action secondary', 'data-open-help': '' }),
      button('Premium options', () => openPanel('premium'), { class: 'action secondary' }),
      button('Start a new island', () => openPanel('reset'), { class: 'action danger' })));
}

let replayTour = null;
function helpPanel() {
  return el('section', { 'data-help-panel': '', 'data-i18n-ignore': '' },
    el('div', { class: 'help-learning-grid' },
      card(el('h3', {}, uiCopy('Tutorial — your guide to the game', 'Tutorial — przewodnik po grze')),
        note(uiCopy('Learn the screen, the buildings and how the island works. Resume where you stopped, or start the tour again.', 'Poznaj ekran, budynki i zasady działania wyspy. Wznów od przerwanego miejsca albo obejrzyj przewodnik od początku.')),
        button(uiCopy('Resume tutorial', 'Wznów tutorial'), () => void replayIslandTour(false), { 'data-help-return-tour': '', 'data-help-continue-tour': '' }),
        button(uiCopy('Start tutorial from the beginning', 'Tutorial od początku'), () => void replayIslandTour(true), { class: 'action secondary', 'data-help-tour-from-start': '' })),
      PRACTICAL_TUTORIAL_ENABLED ? card(el('h3', {}, uiCopy('Practical tutorial — your first 25 lessons', 'Samouczek — pierwsze 25 praktycznych lekcji')),
        note(uiCopy('Learn by doing: assign residents, transport goods and develop buildings. Resume your lessons without losing progress or collecting rewards again.', 'Ucz się przez działanie: przydzielaj mieszkańców, przewoź towary i rozbudowuj budynki. Wznów lekcje bez utraty postępu i ponownego przyznawania nagród.')),
        button(uiCopy('Resume practical tutorial', 'Wznów samouczek'), () => {
          if (state.learning?.practical?.reviewPaused || state.learning?.practical?.reviewActive) void reviewPracticalTutorial(state.learning.practical.reviewIndex);
          else void resumePracticalTutorial();
        }, { 'data-help-return-lessons': '' }),
        button(uiCopy('Review all practical lessons', 'Samouczek od początku'), () => void reviewPracticalTutorial(0), { class: 'action secondary', 'data-help-lessons-from-start': '' })) : null));
}
async function persistLearning(patch) {
  if (!act(state, { type: 'learningUpdate', patch }).ok) return false;
  return save(true);
}
async function resumePracticalTutorial() {
  if (!PRACTICAL_TUTORIAL_ENABLED) return false;
  if (!await persistLearning({ practical: { reviewActive: false, reviewPaused: false } })) return false;
  if (!perform({ type: 'resumeTutorial' })) return false;
  openPanel('tutorial');
  return true;
}
async function reviewPracticalTutorial(index = 0) {
  if (!PRACTICAL_TUTORIAL_ENABLED) return false;
  if (!act(state, { type: 'dismissTutorial' }).ok) return false;
  if (!await persistLearning({ practical: { reviewActive: true, reviewPaused: false, reviewIndex: index } })) return false;
  openPanel('tutorial');
  return true;
}
async function pausePracticalReview(index) {
  if (!PRACTICAL_TUTORIAL_ENABLED) return false;
  return persistLearning({ practical: { reviewActive: false, reviewPaused: index < 24, reviewIndex: index }, ...(index < 24 ? { adsNotBeforeActiveSeconds: (state.engagementSchedule?.activeSeconds || 0) + 3600 } : {}) });
}
async function replayIslandTour(fromBeginning = false) {
  if (replayTour?.active || State.onboardingStatus(state).pending) return;
  const index = fromBeginning ? 0 : state.learning?.tour?.paused || state.learning?.tour?.active ? state.learning.tour.index : 0;
  if (!await persistLearning({ tour: { active: true, paused: false, completed: false, index } })) return;
  closePanel(true); clearTutorialGuidance(true);
  replayTour = createAdvisorIntroduction({ stage: 'tour', index, replay: true, language: language(), getLanguage: language, steps: onboardingSteps(),
    allowRestart: true, onAfterPause: detail => showTutorialExitReminder({ language: language(), firstIntroduction: !detail.replay }),
    onUpdate: next => persistLearning({ tour: { index: next.index, active: true } }),
    onPause: async next => {
      delete document.body.dataset.tourStorageDemo;
      if (!await persistLearning({ tour: { index: next.index, active: false, paused: true }, adsNotBeforeActiveSeconds: (state.engagementSchedule?.activeSeconds || 0) + 3600 })) return false;
      replayTour = null; renderHUD(); return true;
    },
    onFinish: async () => {
      delete document.body.dataset.tourStorageDemo;
      if (!await persistLearning({ tour: { active: false, paused: false, completed: true } })) return false;
      replayTour = null; renderHUD();
      return true;
    }
  });
  await replayTour.start();
}

function timePanel() {
  if(Development.isDevelopment(state)&&devCloud.local&&devTimeStatus?.canAdvance){const select=el('select',{'data-v32-dev-time':''},...[60,600,3600,21600,86400].map(seconds=>el('option',{value:seconds},durationText(seconds))));return el('div',{},stat('Dzień wyspy',state.day),note('Zegar deweloperski konta admin3. Przesuwa symulację wysp tego konta: produkcję, transport, posiłki, kursy i badania. Wspólne zadania Królestwa oraz darowizny korzystają z zegara serwera.'),select,button('Przesuń czas',()=>void advanceDevelopmentTime(Number(select.value)),{'data-v32-dev-time-submit':''}),el('p',{'data-v32-time-offset':''},`Przesunięcie: ${durationText(devTimeOffsetSeconds)}`));}
  return el('div', {}, stat('Island day', state.day), note(uiCopy('The island calendar starts on 1 January. Its clock and daily renewals use Europe/Warsaw, independently of your device time zone. Effects, food and construction follow real elapsed time, including while you are away.', 'Kalendarz wyspy zaczyna się 1 stycznia. Zegar i odnowienia dzienne korzystają z czasu Europe/Warsaw, niezależnie od strefy urządzenia. Efekty, posiłki i budowy biegną w czasie rzeczywistym, również podczas nieobecności.')), button('Town Hall', () => openPanel('building', 'townhall')));
}

function expeditionRun(id) { return state.expeditionRuns?.[id] || null; }
function expeditionsPanel() {
  const run = expeditionSession();
  if(Development.isDevelopment(state)) return el('div',{},run?.status === 'decision' ? expeditionDecisionControls(run.expedition, run) : run ? button('Resume expedition', () => startExpedition(run.expedition), { 'data-expedition-resume': '' }) : null,run ? stat('Current pot', `${count(run.pot)} coins`) : null,note('Wybierz minigrę. Każda odmiana ma własną trudność, rosnącą po wygranych i zerowaną co godzinę. Wyjście kończy bieżącą próbę jako przegraną.'),el('div',{class:'panel-grid'},card(el('h3',{},'Kulki w labiryncie'),note('Prowadź kulki do otworów myszą albo przechylając telefon.'),button('Zagraj',()=>startExpedition(EXPEDITIONS[0].id,'tilt'),{'data-expedition-choice':'tilt'})),card(el('h3',{},'Dopasuj trójki'),note('Odsłaniaj i łącz po trzy identyczne symbole.'),button('Zagraj',()=>startExpedition(EXPEDITIONS[0].id,'triples'),{'data-expedition-choice':'triples'})),...Development.OriginalPuzzles.originalPuzzleCatalog.map(game=>card(el('h3',{},game.title||game.name),note(game.description),button('Zagraj',()=>openPanel('original-puzzle',game.id),{'data-original-puzzle-choice':game.id})))),button('Poszukiwanie mieszkańców',()=>performDevelopment({type:'civilianRescueStart'}),{'data-v32-rescue-start':''}));
  const hour = Activities.expeditionHourStatus(state);
  const choiceCard = (kind, title, description) => card(el('h3', {}, title), note(description),
    !run ? button('Play this game', () => startExpedition(EXPEDITIONS[0].id, kind), { 'data-expedition-choice': kind }) : null);
  return el('div', {}, note(uiCopy('Choose a minigame. Difficulty is shared across this account and resets every hour. Leaving, cashing out, losing or changing islands does not reset the current hour.', 'Wybierz minigrę. Trudność jest wspólna dla konta i zeruje się co godzinę. Wyjście, wypłata, przegrana ani zmiana wyspy nie resetują bieżącego licznika.')),
    note(uiCopy('New series award 50, 100, 200, 400, then 800 coins per round. Wins increase your pot. Cash out or risk it on the next round. Losing or running out of time clears the unclaimed pot.', 'Nagrody nowych serii to 50, 100, 200, 400, a potem po 800 monet za rundę. Wygrane powiększają pulę. Odbierz ją lub zaryzykuj w kolejnej rundzie. Przegrana i upływ czasu zerują niewypłaconą pulę.')),
    el('p', { class: 'notice', 'data-i18n-ignore': '', 'data-expedition-hour-reset': '' }, uiCopy(`Next difficulty: ${hour.nextDifficulty}. Counter resets in ${durationText(hour.remaining)}.`, `Następny poziom trudności: ${hour.nextDifficulty}. Reset licznika za ${durationText(hour.remaining)}.`)),
    el('div', { class: 'panel-grid' },
      choiceCard('tilt', 'Marble maze', 'Guide the marbles into their goals with the mouse or by tilting your phone. The first round lasts 3 minutes: 50 coins for the first 2 minutes, then 1 coin less every 15 seconds.'),
      choiceCard('triples', 'Picture triples', 'Reveal three identical black-and-white pictures to clear them. Boards grow with difficulty; later, hidden pictures move. Time limits grow from 4 to at most 15 minutes.')),
    run?.status === 'decision' ? expeditionDecisionControls(run.expedition, run) : run ? button('Resume expedition', () => startExpedition(run.expedition), { 'data-expedition-resume': '' }) : null,
    run ? stat('Current pot', `${count(run.pot)} coins`) : null);
}
function miniGamePanel(run) {
  const side = el('div', { class: 'minigame-side' },
    el('div', { class: 'stat-grid minigame-stats' }, stat(uiCopy('Round / difficulty', 'Runda / trudność'), `${run.level} / ${run.difficultyLevel || run.level}`), stat('Time left', el('span', { 'data-minigame-time': '' }, durationText(Activities.expeditionRoundStatus(state, run).remaining))), stat('Potential pot', el('span', { 'data-minigame-pot': '' }, `${count(Activities.expeditionRoundStatus(state, run).potentialPot)} coins`))),
    el('p', { class: 'notice', 'data-i18n-ignore': '', 'data-minigame-reward-rules': '' }, language() === 'pl' ? `Nagroda rundy: do ${count(Activities.expeditionRoundReward?.(run.level, run.rewardPolicyVersion) ?? 50)} monet. Pełna kwota do ${durationText(run.roundLimit * 2 / 3)}, potem o 1 monetę mniej co ${durationText(run.roundLimit / 12)}. Limit: ${durationText(run.roundLimit)}. Dodatkowy czas kupujesz dobrowolnie przed końcem.` : `Round reward: up to ${count(Activities.expeditionRoundReward?.(run.level, run.rewardPolicyVersion) ?? 50)} coins. Full reward until ${durationText(run.roundLimit * 2 / 3)}, then 1 coin less every ${durationText(run.roundLimit / 12)}. Deadline: ${durationText(run.roundLimit)}. Extra time is a voluntary purchase before the deadline.`),
    el('div', { 'data-minigame-controls-slot': '', 'data-i18n-ignore': '' }),
    el('div', { 'data-minigame-result-actions': '' }, miniGameActions(run)),
    el('div', { class: 'minigame-ad-slot' },
      quotedButton('Buy 30 seconds', () => Activities.quoteExtraTime?.(state, run), { type: 'expeditionExtraTime', runId: run.id }, { class: 'action secondary', 'data-buy-extra-time': '' }),
      button('Watch ad', () => openRewardedAd(run), { class: 'action secondary', 'data-minigame-ad': '', title: 'Watch an ad for extra time', disabled: run.instructionsPending===true || run.status !== 'active' || (run.adAttempts || 0) >= 1 })));
  return el('div', { class: 'minigame-panel' }, side, el('div', { 'data-minigame-host': '', 'data-i18n-ignore': '' }));
}
function miniGameActions(run) {
  return run.status === 'decision' ? expeditionDecisionControls(run.expedition, run) : run.status === 'active' ?
    button('Leave attempt — lose the pot', () => requestExpeditionExit(() => { puzzle = null; openPanel('expeditions'); }), { class: 'action danger' }) :
    el('div', {}, note(run.lossReason === 'deadline' ? 'Time is up. The unclaimed pot was lost.' : 'The expedition ended. The unclaimed pot was lost.'), button('Choose a minigame', () => openPanel('expeditions')), button('Return to island', () => closePanel(true), { class: 'action secondary' }));
}
function miniGameInput(action) {
  if (tutorialCelebration || document.querySelector('.island-flow-dialog[open]')) return;
  const before = expeditionRun(panel?.id)?.status;
  settleActiveTick();
  if (action.meaningful === true && !document.hidden && document.hasFocus() && Date.now() - lastInputAt >= 250) {
    if (devAccount && devCloud.recordSessionActivity?.() === false) { finishDevSignout(); return; }
    lastInputAt = Date.now(); act(state, { type: 'userActivity', visible: true, focused: true });
  }
  const inputFrame = action.type === 'expeditionMiniGameInput';
  const tiltActive = inputFrame && (action.tiltX !== 0 || action.tiltY !== 0);
  const stoppedTilt = inputFrame && miniLastTiltActive && !tiltActive;
  if (inputFrame) miniLastTiltActive = tiltActive;
  const result = act(state, action);
  if (!result.ok) return;
  if (!inputFrame || action.meaningful === true || stoppedTilt || Date.now() - miniSavedAt >= 1000) { miniSavedAt = Date.now(); save(); }
  const run = expeditionRun(panel?.id);
  miniController?.update(run, Activities.expeditionRoundStatus(state, run));
  if (action.type === 'expeditionBegin') { refreshLivePanel(); refreshMiniGame(); localize(dialog); }
  if (before !== run?.status) { save(); renderHUD(); }
}
function refreshMiniGame() {
  const run = panel?.kind === 'puzzle' && expeditionRun(panel.id);
  if (!run?.miniGame || !miniController) return;
  const status = Activities.expeditionRoundStatus(state, run);
  miniController.update(run, status);
  const hourNode = dialog.querySelector('[data-expedition-hour-reset]');
  if (hourNode) { const hour = Activities.expeditionHourStatus(state); hourNode.textContent = uiCopy(`Counter resets in ${durationText(hour.remaining)}.`, `Reset licznika za ${durationText(hour.remaining)}.`); }
  const time = dialog.querySelector('[data-minigame-time]'), pot = dialog.querySelector('[data-minigame-pot]');
  if (time) time.textContent = durationText(status.remaining);
  if (pot) pot.textContent = `${count(status.potentialPot)} coins`;
  const adButton = dialog.querySelector('[data-minigame-ad]');
  if (adButton) adButton.disabled = run.instructionsPending===true || run.status !== 'active' || (run.adAttempts || 0) >= 1;
  if (miniGameStatus !== run.status) { miniGameStatus = run.status; dialog.querySelector('[data-minigame-result-actions]')?.replaceChildren(miniGameActions(run)); }
}
function expeditionDecisionControls(id, run) {
  const choice = run.miniGame ? el('select', { 'data-expedition-next-kind': '', 'aria-label': 'Next game' },
    ...[['tilt', 'Marble maze'], ['triples', 'Picture triples']].map(([kind, label]) => el('option', { value: kind, selected: kind === (run.selectedGameKind || run.miniGame.kind) }, label))) : null;
  return el('div', { class: 'expedition-decision' },
    button(`Cash out ${count(run.pot)} coins`, () => { if (perform({ type: 'expeditionCashout', expedition: id, runId: run.id })) { puzzle = null; closePanel(true); } }, { 'data-expedition-cashout': id }),
    choice ? el('label', { class: 'next-expedition-choice' }, el('span', {}, 'Next game'), choice) : null,
    button(`Risk ${count(run.pot)} for ${count(run.pot + (Activities.expeditionRoundReward?.(run.level + 1, run.rewardPolicyVersion) ?? 50))}`, () => {
      if (perform({ type: 'expeditionContinue', expedition: id, runId: run.id, deferStart:true, ...(choice ? { gameKind: choice.value } : {}) })) beginPuzzle(id);
    }, { class: 'action secondary', 'data-expedition-continue': id }));
}
function startExpedition(id, gameKind) {
  const run = expeditionRun(id);
  if (run?.status === 'decision') { openPanel('expeditions'); return; }
  if (run?.status !== 'active') {
    if (!['tilt', 'triples'].includes(gameKind)) { openPanel('expeditions'); return; }
    if (!perform({ type: 'expeditionStart', expedition: id, gameKind, deferStart:true })) return;
  }
  if (puzzle?.id === id && !puzzle.complete && puzzle.runId === expeditionRun(id)?.id && puzzle.stage === expeditionRun(id)?.level) { openPanel('puzzle', id); return; }
  beginPuzzle(id);
}
function openRewardedAd(run) {
  if (document.getElementById('rewarded-ad')?.open) return;
  if (!Commerce.runtimeCapabilities?.().simulatedAds) { showAdUnavailable(); return; }
  if (run.miniGame?.kind === 'tilt' && run.status === 'active') act(state, { type: 'expeditionMiniGameInput', runId: run.id, tiltX: 0, tiltY: 0, meaningful: false });
  const result = act(state, { type: 'expeditionAdBegin', runId: run.id });
  if (!result.ok) { toast(result.message); return; }
  save();
  simulateRewardedAd({
    title: uiCopy('Extra time: +60 seconds', 'Dodatkowy czas: +60 sekund'),
    onComplete: receiptId => perform({ type: 'expeditionAdComplete', runId: run.id, nonce: result.nonce, receiptId }, { ...Commerce.runtimeCapabilities?.(), devSimulation: true, rewardedAdVerified: true }),
    onCancel: () => { act(state, { type: 'expeditionAdCancel', runId: run.id, nonce: result.nonce }); save(); renderHUD(); }
  });
}
function showAdUnavailable() {
  const popup = createFlowDialog('rewarded-ad-unavailable', 'Rewarded ad', note(uiCopy('The ad provider is not connected yet. No reward has been granted and the round clock is not paused.', 'Dostawca reklam nie został jeszcze podłączony. Nie przyznano nagrody i zegar rundy nie jest zatrzymany.')));
  const close = () => { popup.close(); popup.remove(); };
  popup.querySelector('.flow-body').append(button('Return to game', close));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal();
}
function simulateRewardedAd({ title, onComplete, onCancel = () => {} }) {
  if (document.getElementById('rewarded-ad')) return;
  const countdown = el('strong', { 'data-ad-simulation-countdown': '', 'data-i18n-ignore': '' });
  const popup = createFlowDialog('rewarded-ad', title, el('div', { 'data-i18n-ignore': '' },
    el('p', { class: 'simulation-label' }, uiCopy('DEV AD SIMULATION — no real advertisement', 'SYMULACJA REKLAMY DEV — bez prawdziwej reklamy')),
    el('p', {}, uiCopy('Complete the 10-second test to verify the reward flow. Production ads require confirmation from their provider.', 'Dokończ 10-sekundowy test przepływu nagrody. Prawdziwe reklamy wymagają potwierdzenia dostawcy.')), countdown));
  popup.dataset.rewardedAd = '';
  const startedAt = Date.now(); let disposed = false;
  const close = completed => {
    if (disposed) return; disposed = true; clearInterval(timer);
    popup.close(); popup.remove();
    completed ? onComplete(`dev-ad-${Date.now()}-${crypto.randomUUID?.() || Math.random().toString(36).slice(2)}`) : onCancel();
  };
  popup.querySelector('.flow-body').append(button('Skip', () => close(false), { 'data-close-rewarded-ad': '', 'data-skip-ad': '' }));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(false); });
  const update = () => {
    const remaining = Math.max(0, 10 - (Date.now() - startedAt) / 1000);
    countdown.textContent = uiCopy(`Reward in ${Math.ceil(remaining)} s`, `Nagroda za ${Math.ceil(remaining)} s`);
    if (remaining === 0) close(true);
  };
  const timer = setInterval(update, 200); update(); localize(popup); popup.showModal();
}

function beginPuzzle(id) {
  const expedition = EXPEDITIONS.find(item => item.id === id), run = expeditionRun(id);
  bindScheduledExpedition(run);
  if (!expedition || !run || run.status !== 'active') return;
  if (run.miniGame) { puzzle = { id, runId: run.id, stage: run.level, complete: false }; openPanel('puzzle', id); return; }
  let row = 0, col = 0;
  expedition.map.forEach((line, r) => { if (line.includes('S')) { row = r; col = line.indexOf('S'); } });
  puzzle = { id, runId: run.id, stage: run.level, row, col, path: [[row, col]], moves: 0, tools: { ...expedition.tools }, cleared: new Set(), collected: new Set(), key: false, complete: false, message: 'Choose an adjacent tile to move.' };
  openPanel('puzzle', id);
}
function move(row, col) {
  if (!puzzle || expeditionRun(puzzle.id)?.miniGame || puzzle.complete || Math.abs(row - puzzle.row) + Math.abs(col - puzzle.col) !== 1) return;
  settleActiveTick();
  const expedition = EXPEDITIONS.find(item => item.id === puzzle.id), run = expeditionRun(puzzle.id);
  if (!run || run.status !== 'active' || run.id !== puzzle.runId || run.level !== puzzle.stage) { puzzle.complete = true; puzzle.message = 'This expedition attempt has ended.'; renderPanel(); return; }
  if (Activities.expeditionRoundStatus?.(state, run)?.presenceRequired) return;
  const id = `${row},${col}`, terrain = puzzle.cleared.has(id) ? '.' : expedition.map[row]?.[col];
  if (terrain == null) return;
  if (terrain === 'D' && !puzzle.key) { puzzle.message = 'Find the key to open the gate.'; renderPanel(); return; }
  const tool = { W: 'bridge', T: 'axe', R: 'dynamite' }[terrain];
  if (tool) { if (!puzzle.tools[tool]) { puzzle.message = 'You do not have the required tool. Find another route.'; renderPanel(); return; } puzzle.tools[tool]--; puzzle.cleared.add(id); }
  puzzle.row = row; puzzle.col = col; puzzle.moves++; puzzle.path.push([row, col]);
  puzzle.message = 'Choose an adjacent tile to move.';
  if (terrain === 'K') { puzzle.key = true; puzzle.collected.add(id); puzzle.message = 'Key found.'; }
  if (terrain === 'C' && !puzzle.collected.has(id)) { puzzle.collected.add(id); puzzle.message = 'Supply marker reached. Expedition rewards remain coin-only.'; }
  if (terrain === 'G') {
    puzzle.complete = true;
    const result = act(state, { type: 'expeditionWin', expedition: puzzle.id, runId: puzzle.runId, stage: puzzle.stage, path: puzzle.path });
    puzzle.message = result.message; save(); renderHUD(); toast(result.message);
  } else if (!Activities.expeditionRoundStatus && run.mode === 'moves' && Number.isFinite(run.moveLimit) && puzzle.moves >= run.moveLimit) {
    const result = act(state, { type: 'expeditionLose', expedition: puzzle.id, runId: puzzle.runId });
    puzzle.complete = true; puzzle.message = result.message; save(); renderHUD();
  }
  renderPanel();
}
function puzzlePanel() {
  if (!puzzle) return expeditionsPanel();
  const expedition = EXPEDITIONS.find(item => item.id === puzzle.id), run = expeditionRun(puzzle.id);
  if (run?.miniGame) return miniGamePanel(run);
  const names = { S: 'Camp', '.': 'Path', W: 'Water — bridge', T: 'Tree — axe', R: 'Rock — dynamite', C: 'Supply marker', G: 'Goal', K: 'Key', D: 'Gate' };
  const icons = { S: '⌂', '.': '·', W: '≈', T: '♠', R: '◆', C: '▣', G: '⚑', K: '⚿', D: '▥' };
  const board = el('div', { class: 'puzzle-board', style: { '--cols': expedition.map[0].length }, 'aria-label': 'Expedition board' });
  expedition.map.forEach((line, row) => [...line].forEach((original, col) => {
    const id = `${row},${col}`, tile = puzzle.cleared.has(id) || puzzle.collected.has(id) ? '.' : original;
    const isPlayer = row === puzzle.row && col === puzzle.col, reachable = Math.abs(row - puzzle.row) + Math.abs(col - puzzle.col) === 1;
    board.append(button(isPlayer ? '●' : icons[tile], () => move(row, col), { class: `puzzle-cell${isPlayer ? ' is-player' : ''}${reachable ? ' reachable' : ''}`, 'data-tile': tile, 'aria-label': `${isPlayer ? 'Your position' : names[tile]}, row ${row + 1}, column ${col + 1}`, disabled: puzzle.complete || !reachable || run?.status !== 'active', 'data-row': row, 'data-col': col }));
  }));
  return el('div', {},
    el('div', { class: 'stat-grid' }, stat('Level', run?.level || puzzle.stage), stat('Potential pot', el('span', { 'data-expedition-pot': puzzle.id }, `${count(Activities.expeditionRoundStatus?.(state, run)?.potentialPot ?? run?.pot)} coins`))),
    el('div', { class: 'puzzle-tools', 'data-expedition-live': puzzle.id }, expeditionStatusText(run)),
    board, el('p', { class: 'puzzle-status', role: 'status' }, puzzle.message),
    run?.status === 'decision' ? expeditionDecisionControls(puzzle.id, run) : run?.status === 'active' ? button('Leave attempt — lose the pot', () => requestExpeditionExit(() => { puzzle = null; openPanel('expeditions'); }), { class: 'action danger' }) : button('Return to island', closePanel),
    note('Move up, down, left or right. Every win increases the unclaimed coin pot; cash out to transfer it to the island.'),
    note('Overtime costs 10 coins from the potential reward per whole second. Ads are a future integration.'),
    !['active','decision'].includes(run?.status) ? button('Expedition list', () => openPanel('expeditions'), { class: 'action secondary' }) : null);
}
function expeditionStatusText(run) {
  if (!run) return 'No active attempt';
  const status = Activities.expeditionRoundStatus?.(state, run);
  if (status?.active) return `${status.remaining > 0 ? `Time left: ${durationText(status.remaining)}` : `Overtime: ${durationText(status.overtimeSeconds || 0)}`} · Potential pot: ${count(status.potentialPot)} coins${status.overtimePenalty ? ` · Penalty: −${count(status.overtimePenalty)} coins` : ''}`;
  return run.status === 'active' ? (run.mode === 'time' ? `Time left: ${durationText(run.remaining)}` : `Moves used: ${puzzle?.moves || 0}${Number.isFinite(run.moveLimit) ? ` / ${run.moveLimit}` : ' · Practice: move limit pending'}`) : run.status === 'decision' ? 'Choose to cash out or continue.' : 'Attempt ended';
}

function alignMenuSections(kind, body) {
  if (!['residents', 'workers', 'premium', 'trade'].includes(kind)) return;
  let run = [];
  const group = () => {
    if (run.length > 1) {
      const grid = el('div', { class: 'menu-section-grid' });
      run[0].before(grid);
      grid.append(...run);
    }
    run = [];
  };
  for (const child of [...body.children]) {
    if (child.matches('section.info-card')) run.push(child);
    else group();
  }
  group();
}
function renderPanel() {
  if (!panel) return;
  originalPuzzleController?.dispose();originalPuzzleController=null;kingdomController?.destroy();kingdomController=null;
  dialog.querySelector('[data-community-panel]')?.dispose?.();
  theatreController?.destroy(); theatreController = null;
  adventuresController?.destroy(); adventuresController = null;
  const rosterOpen = dialog.querySelector('[data-resident-roster]')?.open;
  const rosterScroll = dialog.querySelector('[data-resident-list]')?.scrollTop || 0;
  closeInfoPopup(false);
  miniController?.dispose(); miniController = null;
  const titles = { home: islandDisplayName(state, language()), menu: islandDisplayName(state, language()), buildings: 'Buildings', resources: 'Warehouse and transport', residents: 'Residents', trade: 'Harbor trade', archipelago: uiCopy('Your islands', 'Twoje wyspy'), tasks: 'Tasks', objective: gameGoal().title, settings: 'Settings', time: 'Island time', premium: 'Premium options', expeditions: 'Expeditions', map: 'Island map', decorations: 'Decorations', paths: 'Paths and bridges', reset: 'New island' };
  let title = titles[panel.kind] || titleOf(panel.id);
  let body;
  switch (panel.kind) {
    case 'building-locked': body = buildingLocked(panel.id) ? lockedBuildingPanel(panel.id) : buildingPanel(panel.id); break;
    case 'building': body = buildingPanel(panel.id); break;
    case 'gifts':title='Darowizna sojusznikowi';body=giftsPanel();break;
    case 'kingdom': title='Królestwo'; kingdomController=createKingdomPanel({state,getState:()=>state,getStatus:()=>devCloud.local?serverKingdomStatus:null,onAction:performDevelopment,context:()=>developmentModelContext(state,devCloud.local?{now:Date.now()}:{}),language:language()});body=kingdomController.element;break;
    case 'original-puzzle': title=panel.id==='harbor-routes'?'Konwoje w porcie':'Sieć latarnika';body=el('div',{'data-original-puzzle-host':'','data-i18n-ignore':''});break;
    case 'theatre-garden': title='Dekoracje Teatru';body=theatreGardenPanel();break;
    case 'theatre': title = uiCopy('Theatre', 'Teatr'); body = theatrePanel(); break;
    case 'adventures': title = uiCopy('Island adventures', 'Przygody na wyspie'); body = adventuresPanel(); break;
    case 'building-details': body = buildingDetailsPanel(panel.id); break;
    case 'effects': title = 'Active bonuses and penalties'; body = activeEffectsPanel(); break;
    case 'buildings': body = buildingsPanel(); break;
    case 'resources': body = resourcesPanel(panel.id); break;
    case 'residents': body = residentsPanel(); break;
    case 'workers': title = 'Manage all workers'; body = residentsPanel(true); break;
    case 'trade': body = tradePanel(); break;
    case 'archipelago': body = archipelagoPanel(); break;
    case 'market': title = 'Market'; body = marketPanel(); break;
    case 'construction': title = 'Construction and queue'; body = constructionPanel(); break;
    case 'notifications': title = 'Notifications'; body = notificationsPanel(); break;
    case 'tasks': body = tasksPanel(); break;
    case 'tutorial': title = 'Tutorial'; body = tutorialPanel(); break;
    case 'help': title = uiCopy('Help', 'Pomoc'); body = helpPanel(); break;
    case 'charity': title = uiCopy('Charity port', 'Port dobroczynności'); body = charityPanel(); break;
    case 'ranking': title = 'Ranking'; body = communityPanel('ranking'); break;
    case 'chat': title = uiCopy('Chat', 'Czat'); body = communityPanel('chat'); break;
    case 'community': title = uiCopy('Alliance and league', 'Sojusz i liga'); body = communityPanel('alliance'); break;
    case 'objective': body = objectivePanel(); break;
    case 'settings': body = settingsPanel(); break;
    case 'time': body = timePanel(); break;
    case 'premium': body = premiumPanel(); break;
    case 'decorations': body = decorationsPanel(); break;
    case 'paths': body = pathsPanel(); break;
    case 'expeditions': body = expeditionsPanel(); break;
    case 'puzzle': title = expeditionRun(puzzle.id)?.miniGame ? 'Expedition minigame' : EXPEDITIONS.find(item => item.id === puzzle.id).name; body = puzzlePanel(); break;
    case 'rules': title = 'Island rules'; body = islandRulesPanel(); break;
    case 'map': body = el('div', {}, note('Choose a district to locate it on the island.'), el('div', { class: 'panel-grid' }, [...Object.keys(buildingRegions), ...(Development.isDevelopment(state) ? Object.keys(DEVELOPMENT_BUILDINGS) : [])].map(id => button(titleOf(id), () => {
      closePanel(); const node = document.getElementById(`hit-world-${id}`); node.focus(); node.classList.add('world-pulse'); setTimeout(() => node.classList.remove('world-pulse'), 3000);
    })))); break;
    case 'reset': body = el('div', {}, note(uiCopy('Starting over replaces this island. Account purchase history and one-time entitlements are retained. Island resources are lost.', 'Rozpoczęcie od nowa zastąpi tę wyspę. Historia zakupów i jednorazowe uprawnienia konta pozostają zachowane. Zasoby wyspy zostaną utracone.')), button('Yes, start over', () => void resetSingleIsland(), { class:'action danger','data-reset-island':'', disabled:islandResetBlocked() }), islandResetBlocked() ? note(uiCopy('Starting over is unavailable while you own multiple islands, have a ship in use, or await an exchange confirmation. Your islands, people and goods must be preserved.', 'Rozpoczęcie od nowa jest niedostępne przy kilku wyspach, zajętym statku lub oczekującym potwierdzeniu wymiany. Wyspy, ludzie i towary muszą zostać zachowane.')) : null, button('Keep my island', () => openPanel('settings'), { class:'action secondary' })); break;
    default: body = el('div', {}, note(gameGoal().description),
      stat('Loyalty — consecutive days', `${state.loyalty.streak} / 10`),
      Progression.loyaltyStatus?.(state)?.eligible ? button('Claim daily reward', () => perform({ type: 'claimLoyalty' }), { 'data-claim-loyalty': '' }) : null,
      button('Town Hall', () => openPanel('building', 'townhall'), { class: 'action secondary' }),
      button('Notifications', () => openPanel('notifications'), { class: 'action secondary' }),
      button('Premium options', () => openPanel('premium'), { class: 'action secondary' }),
      el('div', { class: 'stat-grid' }, stat('Town Hall level', el('span', { 'data-population-stat': 'level' }, state.buildings.townhall.level)), stat('Residents', el('span', { 'data-population-stat': 'population' }, `${state.population} / ${state.capacity}`)), stat('Happiness', el('span', { 'data-population-stat': 'happiness' }, happinessText())), stat('Day', state.day)),
      el('div', { class: 'panel-grid' }, [...(Development.isDevelopment(state)?[['kingdom','Królestwo']]:[]),['rules', 'Island rules'], ['objective', 'Main objective'], ['buildings', 'Buildings'], ['expeditions', 'Expeditions'], ['tasks', 'Tasks'], ['residents', 'Residents'], ['resources', 'Warehouse'], ['trade', 'Trade'], ['archipelago', uiCopy('Your islands', 'Twoje wyspy')], ['map', 'Island map'], ['theatre', uiCopy('Theatre', 'Teatr')], ['adventures', uiCopy('Island adventures', 'Przygody na wyspie')], ['settings', 'Settings']].map(([kind, label]) => button(label, () => openPanel(kind), { 'data-menu-route': kind, ...(kind === 'expeditions' ? { 'data-advisor-expeditions-entry':'' } : {}), ...(kind === 'archipelago' ? { 'data-archipelago-open': '' } : {}) }))),
      el('div', { class: 'social-menu-entries', 'data-social-menu': '' },
        card(button('Ranking', () => openPanel('ranking'), { 'data-open-ranking': '' }), note(uiCopy('Compare hourly results and your place among players.', 'Sprawdź swoją pozycję i porównaj wyniki graczy, aktualizowane co pełną godzinę.'))),
        card(button(uiCopy('Alliance and league', 'Sojusz i liga'), () => openPanel('community'), { 'data-open-community': '' }), note(uiCopy('Join forces, talk to your alliance and compete in the monthly league.', 'Dołącz do sojuszu, rozmawiaj z jego członkami i rywalizuj we wspólnej lidze.'))),
        card(button(uiCopy('I help', 'Pomagam'), () => openPanel('charity'), { 'data-open-charity': '' }), note(uiCopy('Give eligible earned coins to support a chosen cause. DEV is a simulation without a bank transfer.', 'Przekaż kwalifikujące się monety zdobyte w grze na wybrany cel pomocy. Na DEV to symulacja bez przelewu pieniędzy.')))),
      button('Return to island', closePanel, { class: 'action secondary' }));
  }
  const menuInformation = menuTourInformation(panel.kind);
  // Controllers such as Kingdom replace their own children when refreshed.
  // Keep help outside that managed subtree so it survives ordinary updates.
  if (menuInformation) body = el('div', { class: 'menu-with-tour-information' }, menuInformation, body);
  alignMenuSections(panel.kind, body);
  const scroll = dialog.querySelector('.dialog-body')?.scrollTop || 0;
  const dialogScroll = dialog.scrollTop || 0;
  dialog.dataset.panelKind = panel.kind;
  if (panel.id) dialog.dataset.panelBuilding = panel.id; else delete dialog.dataset.panelBuilding;
  const showPanelBack = panelHistory.length > 0 && panel.kind !== 'puzzle';
  dialog.replaceChildren(el('header', { class: `dialog-header${showPanelBack ? ' has-panel-back' : ''}` },
    showPanelBack ? button('←', backPanel, { class: 'dialog-back', 'aria-label': 'Back to previous menu', 'data-panel-back': '' }) : null,
    el('div', { class: 'dialog-heading' }, el('span', { class: 'eyebrow', 'data-i18n-ignore': '' }, `HARBORLIGHT · ${uiCopy('ISLAND', 'WYSPA')} ${archipelago.activeIslandId.slice(7).padStart(2, '0')}`), el('h2', { id: 'dialog-title', 'data-i18n-ignore': ['home', 'menu'].includes(panel.kind) && !!state.islandName }, title)),
    el('div', { class: 'dialog-header-feedback', role: 'status', 'aria-live': 'polite', 'data-panel-notice': '', 'data-i18n-ignore': '' }, text(panelNotice || '')),
    button('×', closePanel, { class: 'dialog-close', 'aria-label': 'Close window' })), el('div', { class: 'dialog-body' }, body));
  const headerBuilding = panel.kind === 'theatre' ? 'theatre' : ['building','building-details','building-locked'].includes(panel.kind) ? panel.id : null;
  if (Development.isDevelopment(state) && getBuildingStages()?.enabled && headerBuilding && state.buildings[headerBuilding]) {
    const picture=buildingArtwork(headerBuilding,{level:buildingStageLevel(state,headerBuilding),width:44,height:32});
    picture.dataset.buildingStageHeader=headerBuilding;
    Object.assign(picture.style,{display:'inline-block',verticalAlign:'middle',marginRight:'8px'});
    dialog.querySelector('#dialog-title').prepend(picture);
  }
  if (rosterOpen) {
    const roster = dialog.querySelector('[data-resident-roster]');
    if (roster) { roster.open = true; refreshResidentRosters(); roster.querySelector('[data-resident-list]').scrollTop = rosterScroll; }
  }
  dialog.querySelector('.dialog-body').scrollTop = scroll;
  dialog.scrollTop = dialogScroll;
  localize(dialog);
  const originalHost=dialog.querySelector('[data-original-puzzle-host]');if(originalHost)originalPuzzleController=mountOriginalPuzzle({host:originalHost,state,getState:()=>state,language:language(),variant:panel.id,onAction:performDevelopment,onClose:closePanel,allowAdSimulation:!Development.OriginalPuzzles.originalPuzzleStatus(state,panel.id).attempt?.civilianRescue&&Commerce.runtimeCapabilities().simulatedAds===true});
  const gameHost = dialog.querySelector('[data-minigame-host]');
  if (gameHost) { const run = expeditionRun(panel.id); miniGameStatus = run.status; miniController = mountMiniGame({ host: gameHost, controlsHost: dialog.querySelector('[data-minigame-controls-slot]'), run, onAction: miniGameInput, language: language(), status: Activities.expeditionRoundStatus(state, run), animations: effectiveAnimationsEnabled(), onRewardedAd:()=>openRewardedAd(run) }); }
  if (tutorialReady) refreshTutorialExperience();
}

function levelSharePanel() {
  const level = state.buildings.townhall.level;
  if (level < 2) return null;
  const verified = Progression.socialSummary?.(state)?.levelShares?.includes(level) === true;
  return el('section', { class: 'milestone-share-row' },
    el('div', {}, el('strong', {}, `Town Hall level ${level}`), el('small', {}, verified ? 'Milestone publication verified' : '500 coins after verified publication')),
    button(verified ? 'Already verified' : 'Share milestone', () => openLevelShare(level), { class: 'action secondary', disabled: verified, 'data-share-level': level }));
}
function openLevelShare(level) {
  const nickname = String(state.player?.nickname || state.profile?.nickname || state.nickname || text('Island explorer')).slice(0,80);
  const prepared = language() === 'pl' ? `${nickname} ma już ratusz na poziomie ${level} w HARBORLIGHT! Zbuduj własną wyspę: ${OFFICIAL_GAME_URL}` : `${nickname} reached Town Hall level ${level} in HARBORLIGHT! Build your own island: ${OFFICIAL_GAME_URL}`;
  const field = el('textarea', { readonly: true, rows: 4, 'aria-label': 'Prepared milestone post', 'data-share-post': '' }); field.value = prepared;
  const status = el('p', { class: 'share-intent-status', role: 'status', 'data-share-status': '' });
  const popup = createFlowDialog('milestone-share', 'Share your level milestone', el('div', {}, note('You control what is published. The 500-coin reward requires verified publication; verification is not connected yet. Opening or copying this post does not award coins.'), field, status));
  const dispose = () => { popup.close(); popup.remove(); };
  const actions = el('div', { class: 'flow-actions share-intent-actions' });
  if (typeof navigator.share === 'function') actions.append(button('Open share dialog', async () => {
    try { await navigator.share({ title:'HARBORLIGHT', text:prepared, url:OFFICIAL_GAME_URL }); status.textContent = 'The share dialog closed. Publication verification is not connected; no coins were awarded.'; }
    catch (error) { status.textContent = error?.name === 'AbortError' ? 'Sharing cancelled. No coins were awarded.' : 'Use Copy post or the Facebook sharing link.'; }
    localize(popup);
  }, { 'data-native-share': '' }));
  actions.append(button('Copy post', async () => {
    try { if (!navigator.clipboard?.writeText) throw new Error('clipboard'); await navigator.clipboard.writeText(prepared); status.textContent = 'Post copied. Publish it yourself; no coins were awarded.'; }
    catch { field.focus(); field.select(); status.textContent = 'Select and copy the prepared post.'; }
    localize(popup);
  }, { class:'action secondary', 'data-copy-share': '' }));
  const facebook = new URL('https://www.facebook.com/sharer/sharer.php'); facebook.searchParams.set('u',OFFICIAL_GAME_URL); facebook.searchParams.set('quote',prepared);
  actions.append(el('a', { class:'action secondary', href:facebook.href, target:'_blank', rel:'noopener noreferrer', 'data-facebook-share': '' }, 'Open Facebook sharing dialog'), button(uiCopy('Back to island', 'Wróć na wyspę'), dispose, { class:'action secondary', 'data-i18n-ignore': '', 'data-close-share': '' }));
  popup.querySelector('.flow-body').append(actions); popup.addEventListener('cancel',event=>{event.preventDefault();dispose();}); localize(popup); popup.showModal(); field.focus();
}

function canCancelProject(project) {
  return project.stage !== 'building' && !project.transportStarted && !(project.transportSeconds > 0) && !Object.values(project.delivered || {}).some(value => value > 0) && !(state.haulTrips?.warehouse || []).some(trip => trip.projectOrder === project.order) && !state.constructionProjects.some(other => other.building === project.building && other.targetLevel > project.targetLevel);
}

function resourceInTransit(resource) {
  return Object.values(state.haulTrips || {}).flat().reduce((sum, trip) => sum + (trip.resource === resource ? Number(trip.amount || 0) : 0), 0);
}
function refreshResourceTrends() {
  const rates = State.resourceRates?.(state) || {};
  resourceDock.querySelectorAll('[data-resource-trend]').forEach(node => {
    const value = Number(rates[node.dataset.resourceTrend]?.net ?? rates[node.dataset.resourceTrend] ?? 0);
    const absolute = I18n.formatNumber(Math.abs(value), language(), { maximumFractionDigits: 2 });
    node.textContent = `${value > 0.0001 ? '↑ +' : value < -0.0001 ? '↓ −' : '→ '}${Math.abs(value) < 0.0001 ? '0' : absolute} units/h`;
    node.dataset.trend = value > 0.0001 ? 'positive' : value < -0.0001 ? 'negative' : 'neutral';
  });
}
function nextResidentText() {
  const rate = currentPopulationRate(state.happiness);
  if (!rate) return '0 · Stable';
  if (rate > 0 && state.population >= state.capacity) return 'Capacity reached';
  if (rate < 0 && state.population <= Residents.residentPopulationMinimum(state)) return 'Minimum: 6';
  const progress = state.populationDirection === Math.sign(rate) ? state.populationProgress : 0;
  const remaining = Math.max(0, (1 - progress) * 3600 / Math.abs(rate));
  const compact = remaining >= 31536000 ? `${count(Math.floor(remaining / 31536000))} yr` : remaining >= 86400 ? `${count(Math.floor(remaining / 86400))} d ${Math.floor(remaining % 86400 / 3600)} h` : durationText(remaining);
  return `${rate < 0 ? '−1 · ' : '+1 · '}${compact}`;
}
function refreshDockBadges() {
  buildingDock.querySelectorAll('[data-dock-building]').forEach(node=>{node.title=buildingMenuCopy(node.dataset.dockBuilding,language(),state);});
  buildingDock.querySelectorAll('[data-dock-level]').forEach(node => { node.textContent = `Lv. ${state.buildings[node.dataset.dockLevel].level}`; });
  buildingDock.querySelectorAll('[data-dock-workers]').forEach(node => {
    const id = node.dataset.dockWorkers;
    const working = state.residents.filter(person => person.workplace === id && Residents.residentIsWorking(state, person)).length;
    const arriving = state.residents.filter(person => person.workplace === id && person.arrivalRemaining > 0).length;
    const returning = state.residents.filter(person => person.workplace === id && person.pendingRelease || (person.returnFrom === id || person.returningFrom === id || person.previousWorkplace === id) && person.returnRemaining > 0).length;
    node.replaceChildren(el('span', { class: 'dock-worker-caption' }, 'Working here:'), ' ', el('span', { 'data-dock-working-count': id }, `${working}${arriving ? ` (+${arriving})` : ''}${returning ? ` (−${returning})` : ''}`));
    node.setAttribute('aria-label', `Working: ${working}${arriving ? `, arriving: ${arriving}` : ''}${returning ? `, returning home: ${returning}` : ''}`);
  });
}
function compactSettlementSummary(id) {
  return el('section', { class: 'settlement-summary', 'data-settlement-summary': id },
    stat('Level', state.buildings[id].level), stat('Residents', `${state.population} / ${state.capacity}`), stat('Beds', housingCapacity(state)),
    id === 'house' ? stat('Population change', nextResidentText()) : null);
}
function residentPurchasePanel() {
  const quote = State.residentPurchaseQuote?.(state);
  if (!quote) return card(el('h3', {}, 'Invite a resident'), note('Resident purchases are unavailable.'));
  return card(informationHeading('invite-resident', 'Invite a resident', uiCopy('A resident costs 500 times the completed Town Hall level of each of the six resources, without a starter discount. You need a free population place. Residents without beds work at half speed, eat twice as much and cannot receive House points. New residents settle for 24 hours.', 'Zaproszenie mieszkańca kosztuje po 500 × ukończony poziom Ratusza każdego z sześciu zasobów, bez rabatu startowego. Potrzebujesz wolnego miejsca w limicie ludności. Osoba bez łóżka pracuje o połowę wolniej, je dwa razy więcej i nie otrzymuje punktów z Domu. Nowi mieszkańcy osiedlają się przez 24 godziny.')),
    upgradeCostView(quote.cost || quote.price || {}, 'resident'), button('Invite resident', () => perform({ type: 'buyResident' }), { disabled: !quote.ok, title: quote.message || '', 'data-buy-resident': '' }));
}
const NOTIFICATION_CATEGORIES = [['bonuses', 'Bonuses'], ['penalties', 'Penalties'], ['storage', 'Storage'], ['construction', 'Construction'], ['trade', 'Trade'], ['tasks', 'Tasks'], ['expeditions', 'Expeditions'], ['system', 'Other notifications']];
function notificationCategory(item) {
  const kind = `${item.kind || ''} ${item.title || ''}`.toLowerCase();
  if (/effect|bonus|penalty/.test(kind)) return /penalty|shortage|unemployment|blockage|not enough beds|familiarity/.test(kind) ? 'penalties' : 'bonuses';
  if (/storage|warehouse-full|producer-full/.test(kind)) return 'storage';
  if (/construction|upgrade|build/.test(kind)) return 'construction';
  if (/trade|market|harbor|port/.test(kind)) return 'trade';
  if (/task|quest/.test(kind)) return 'tasks';
  if (/expedition/.test(kind)) return 'expeditions';
  return 'system';
}
function notificationFilterSettings() {
  return rules('Notification categories', note('Choose which categories appear in the list and on the bell. The island keeps the latest 100 notifications. Only read notifications can be deleted manually.'), ...NOTIFICATION_CATEGORIES.map(([id, label]) => el('label', { class: 'setting-row' }, el('span', {}, label), el('input', { type: 'checkbox', checked: state.settings.notificationCategories?.[id] !== false, 'data-notification-category': id, onchange: event => perform({ type: 'setting', key: 'notificationCategories', value: { ...(state.settings.notificationCategories || {}), [id]: event.target.checked } }) }))));
}
function tutorialOptions() {
  const review = state.learning?.practical?.reviewActive === true;
  return { state, progression: Progression, language: language(), onReviewFromStart: () => reviewPracticalTutorial(0), onResumePractical: () => resumePracticalTutorial(), onPendingConstruction: showPendingConstruction, isBuildingRoute: route => !!BUILDINGS[route], onAction: tutorialAction, onVisit: visitTutorialRoute, onClose: () => closePanel(),
    ...(review ? { reviewIndex: state.learning.practical.reviewIndex, onReviewUpdate: index => persistLearning({ practical: { reviewIndex: index } }), onReviewExit: pausePracticalReview } : {}) };
}
function tutorialPanel() { return PRACTICAL_TUTORIAL_ENABLED ? createTutorialPanel(tutorialOptions()) : helpPanel(); }
function tutorialAction(action) {
  if (!PRACTICAL_TUTORIAL_ENABLED) return false;
  if (action.type === 'seeTutorialReward') deferredTutorialRewards.delete(action.taskId);
  const result = perform(action);
  if (result && action.type === 'seeTutorialReward' && !tutorialCelebration) {
    const achievement = Progression.tutorialPendingRewards(state).find(item => item.lessonId === action.taskId);
    if (achievement) openTutorialReward(achievement, Progression.tutorialRows(state));
  }
  if (result && action.type === 'dismissTutorial') closePanel(true);
  return result;
}
function visitTutorialRoute(route) {
  if (route === 'market') { openPanel('market'); return; }
  if (route === 'rules' && !state.tutorial.events['visit:rules-read:home']) { openPanel('home'); return; }
  if (['paths', 'decorations'].includes(route) || route === 'resources' && Progression.tutorialStatus(state).nextLessonId === 'resources-dock') {
    closePanel(true); setDockCategory(route); return;
  }
  if (BUILDINGS[route]) {
    if (placement) cancelPlacement();
    clearTutorialGuidance(); closePanel(true);
    // The guide reveals the real map location. Opening it remains the player's action.
    refreshTutorialExperience(); return;
  }
  openPanel(route);
}
function islandRulesPanel() {
  return el('div', { class: 'island-start-rules' }, note(gameGoal().description),
    card(el('h3', {}, 'Residents and food'), note(PRACTICAL_TUTORIAL_ENABLED ? uiCopy('Give residents jobs and keep Food in the central Warehouse. Workers need two minutes to reach work. Hunger slows production and transport. The practical guide teaches you how to accelerate upgrades with game coins.', 'Daj mieszkańcom pracę i zadbaj o żywność w magazynie centralnym. Droga do pracy zajmuje dwie minuty. Głód spowalnia produkcję i transport. Samouczek pokazuje, jak przyspieszać rozbudowę za monety z gry.') : uiCopy('Give residents jobs and keep food in the central Warehouse. Workers need two minutes to reach work. Hunger slows production and transport. The Kingdom Advisor can help you plan your next actions.', 'Daj mieszkańcom pracę i zadbaj o żywność w magazynie centralnym. Droga do pracy zajmuje dwie minuty. Głód spowalnia produkcję i transport. Doradca Królestwa pomoże zaplanować kolejne działania.'))),
    card(el('h3', {}, 'Production and transport'), note('Production waits in local storage until carriers deliver it. Upgrades spend central materials, then transport and construction take place in separate phases.')),
    card(el('h3', {}, 'Happiness and progress'), note('Food, work, housing and temporary attractions influence happiness. Develop all buildings, improve paths and complete tasks while keeping residents happy.')),
    resourceNotationPanel(),
    card(el('h3', {}, uiCopy('Town Hall population requirement', 'Ludność wymagana przez Ratusz')), el('p', { class: 'notice', 'data-i18n-ignore': '' }, uiCopy('From Town Hall 3 → 4, every further Town Hall upgrade requires at least 75% of the current level’s population limit, rounded up: level 3 has 72 places, so 54 residents are required for level 4. Other buildings do not have this population requirement.', 'Od awansu Ratusza 3 → 4 każda kolejna rozbudowa Ratusza wymaga co najmniej 75% limitu ludności bieżącego poziomu, zaokrąglonego w górę: poziom 3 ma 72 miejsca, więc do poziomu 4 potrzeba 54 mieszkańców. Inne budynki nie mają tego wymogu ludności.'))),
    PRACTICAL_TUTORIAL_ENABLED ? button('Continue tutorial', () => openPanel('tutorial'), { class: 'action secondary' }) : null);
}
function finishTutorialReward(achievement, type) {
  if (!PRACTICAL_TUTORIAL_ENABLED) return false;
  const result = act(state, { type, taskId: achievement.lessonId });
  if (!result.ok) { toast(result.message); return false; }
  save();
  queueMicrotask(() => {
    tutorialCelebration = null;
    const next = Progression.tutorialRows(state).find(row => !row.completed && !row.autoSkipped);
    if (!next || BUILDINGS[next.route] && panel?.kind !== 'tutorial') closePanel(true);
    renderHUD(); if (panel?.kind === 'tutorial') renderPanel();
  });
  return true;
}
function removeTutorialTarget(target) {
  target.classList.remove('tutorial-action-target', 'tutorial-map-target');
  delete target.dataset.tutorialMapTarget; delete target.dataset.tutorialMapBuilding;
  const describedBy = (target.getAttribute('aria-describedby') || '').split(/\s+/).filter(id => id && id !== 'island-tutorial-pointer');
  if (describedBy.length) target.setAttribute('aria-describedby', describedBy.join(' ')); else target.removeAttribute('aria-describedby');
}
function clearTutorialGuidance(removeGuide = false) {
  document.querySelector('[data-tutorial-pointer]')?.remove();
  document.querySelectorAll('.tutorial-action-target,.tutorial-map-target').forEach(removeTutorialTarget);
  document.querySelectorAll('[data-tutorial-stage-hint]').forEach(node => { node.textContent = ''; node.hidden = true; });
  if (removeGuide) document.querySelector('[data-active-tutorial-guide]')?.remove();
}
function updateTutorialPointer(row) {
  const otherModal = document.querySelector('dialog[open]:not(#island-dialog)');
  const cashoutLesson = row?.subject === 'expedition-complete' && expeditionSession()?.status === 'decision';
  if (!row || row.completed || expeditionSession() && !cashoutLesson || state.tutorial.autoOpenDisabled || otherModal || placement) { clearTutorialGuidance(); return; }
  let pointer = document.querySelector('[data-tutorial-pointer]');
  let selector = row.guideSelector || row.targetSelector;
  if (row.subject === 'task-complete') {
    const task = (state.lighthouseTasks || []).find(item => item.id === state.activeTaskId) || (state.lighthouseTasks || []).find(item => item.tutorialStarter);
    if (task) selector = state.activeTaskId === task.id ? `[data-task="${task.id}"] [data-task-deposit]:not(:disabled), [data-task-open="${task.id}"]` : `[data-task-accept="${task.id}"]:not(:disabled), [data-task-open="${task.id}"]`;
  }
  if (cashoutLesson) selector = '[data-expedition-cashout]';
  const scope = dialog.open ? dialog : document;
  const visible = selector => {
    try { return selector && [...scope.querySelectorAll(selector)].find(node => !node.disabled && node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden'); }
    catch { return null; }
  };
  const mapRoute = !!BUILDINGS[row.route];
  const matchingBuilding = ['building', 'building-details'].includes(panel?.kind) && panel.id === row.route;
  let target = mapRoute && dialog.open && !matchingBuilding ? null : visible(selector), phase = 'action';
  if (row.id === 'townhall-upgrade' && !Progression.tutorialStatus(state).buildingSuppliesClaimed && visible('[data-tutorial-supplies]')) {
    target = visible('[data-tutorial-supplies]'); phase = 'supplies';
  } else if (mapRoute && !dialog.open) {
    target = visible(`#hit-world-${row.route}`); phase = 'map';
  } else if (!target && row.kind === 'condition' && matchingBuilding) {
    target = visible(`[data-construction-status="${row.route}"]`) || visible(`[data-building-panel="${row.route}"]`); phase = 'wait';
  } else if (!target && selector && panel?.kind === 'building' && panel.id === row.route) {
    target = Development.isDevelopment(state) && row.route === 'warehouse' ? visible('[data-warehouse-section-toggle="priorities"]') : visible(`[data-building-more="${row.route}"]`);
    phase = Development.isDevelopment(state) && row.route === 'warehouse' ? 'priorities' : 'details';
  }
  if (!target) { target = visible(`[data-tutorial-go="${row.id}"], [data-tutorial-visit="${row.id}"]`); phase = 'route'; }
  if (!target) { clearTutorialGuidance(); return; }
  if (!pointer) pointer = el('div', { id: 'island-tutorial-pointer', class: 'tutorial-action-pointer', 'data-tutorial-pointer': '', 'data-i18n-ignore': '', role: 'status', 'aria-live': 'polite' });
  const pointerHost = target.closest('dialog') || document.body;
  if (pointer.parentElement !== pointerHost) pointerHost.append(pointer);
  document.querySelectorAll('.tutorial-action-target,.tutorial-map-target').forEach(node => { if (node !== target) removeTutorialTarget(node); });
  const revealTarget = !target.classList.contains('tutorial-action-target');
  target.classList.add('tutorial-action-target');
  const descriptions = new Set((target.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
  descriptions.add(pointer.id); target.setAttribute('aria-describedby', [...descriptions].join(' '));
  if (phase === 'map') {
    target.classList.add('tutorial-map-target'); target.dataset.tutorialMapTarget = row.id; target.dataset.tutorialMapBuilding = row.route;
    if (revealTarget) window.dispatchEvent(new CustomEvent('island-tour-focus', { detail: { region: buildingRegionFor(row.route) } }));
  } else { target.classList.remove('tutorial-map-target'); delete target.dataset.tutorialMapTarget; delete target.dataset.tutorialMapBuilding; }
  const label = phase === 'map' ? uiCopy(`▼ Find ${titleOf(row.route)} on the map and click it`, `▼ Znajdź na mapie podświetlony budynek „${text(titleOf(row.route))}” i kliknij go.`)
    : phase === 'priorities' ? uiCopy('▼ Open transport priorities', '▼ Otwórz „Priorytety transportu”')
    : phase === 'details' ? uiCopy('▼ First open building details', '▼ Kliknij „Więcej o budynku”')
    : phase === 'supplies' ? uiCopy('▼ Collect the building supplies first', '▼ Najpierw odbierz materiały na rozbudowę')
    : phase === 'wait' ? uiCopy('▼ Follow the real delivery and construction progress here', '▼ Tutaj sprawdzisz postęp dostaw i budowy. Poczekaj na ich zakończenie.')
    : phase === 'route' ? mapRoute ? uiCopy('▼ Show this building on the map', '▼ Pokaż ten budynek na mapie') : uiCopy('▼ Show the next step', '▼ Pokaż następny krok')
    : cashoutLesson ? uiCopy('▼ Cash out your coins to finish this lesson', '▼ Odbierz zgromadzone monety, aby ukończyć lekcję')
    : row.subject === 'task-complete' ? state.activeTaskId ? uiCopy('▼ Deliver the required materials', '▼ Dostarcz wymagane materiały') : uiCopy('▼ Accept this Lighthouse task', '▼ Przyjmij to zadanie Latarni')
    : row.currentSubstep ? uiCopy(`▼ ${row.currentSubstep.title}`, `▼ ${row.currentSubstep.titlePl}`)
    : row.subject === 'transport-priority' ? target.dataset.warehousePriority === 'construction' ? uiCopy('▼ Choose Construction as the priority', '▼ Wybierz priorytet „Budowa”') : uiCopy('▼ Set the transport priority', '▼ Wybierz wskazany priorytet transportu')
    : row.subject?.startsWith('assign-') ? uiCopy('▼ Click + to assign a resident', '▼ Kliknij +, aby przydzielić mieszkańca')
    : uiCopy('▼ Click here to complete this step', '▼ Kliknij tutaj, aby wykonać krok');
  pointer.dataset.tutorialPhase = phase;
  if (pointer.textContent !== label) pointer.textContent = label;
  document.querySelectorAll('[data-tutorial-stage-hint]').forEach(node => { const message = label.replace(/^▼\s*/, ''); if (node.textContent !== message) node.textContent = message; node.hidden = false; });
  function positionGuide(rect) {
    const guide = document.querySelector('[data-active-tutorial-guide].tutorial-guide-floating'); if (!guide) return;
    if (phase !== 'map') { for (const property of ['top','bottom','left']) guide.style.removeProperty(property); return; }
    const height = guide.offsetHeight;
    const top = Math.max(12, document.querySelector('.mobile-island-hud')?.getClientRects().length ? document.querySelector('.mobile-island-hud').getBoundingClientRect().bottom + 8 : 78);
    const dock = (document.querySelector('.mobile-bottom-dock')?.getClientRects().length ? document.querySelector('.mobile-bottom-dock') : document.querySelector('.building-dock-cards'));
    const dockTop = dock?.getClientRects().length ? dock.getBoundingClientRect().top : innerHeight - 160;
    const bottom = Math.max(top, Math.min(innerHeight - height - 12, dockTop - height - 12));
    const overlap = y => Math.max(0, Math.min(y + height, rect.bottom + 10) - Math.max(y, rect.top - 10));
    guide.style.top = `${overlap(top) <= overlap(bottom) ? top : bottom}px`; guide.style.bottom = 'auto'; guide.style.left = '12px';
  }
  const positionPointer = () => {
    if (!target.isConnected || !pointer.isConnected || !target.classList.contains('tutorial-action-target')) return;
    const rect = target.getBoundingClientRect(), width = pointer.offsetWidth, height = pointer.offsetHeight;
    positionGuide(rect);
    pointer.style.left = `${Math.max(8, Math.min(innerWidth - width - 8, rect.left + rect.width / 2 - width / 2))}px`;
    pointer.style.top = `${Math.max(8, Math.min(innerHeight - height - 8, rect.top - height - 8))}px`;
  };
  positionPointer();
  if (revealTarget) queueMicrotask(() => {
    if (!target.isConnected || !pointer.isConnected || !target.classList.contains('tutorial-action-target')) return;
    if (phase !== 'map') target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    positionPointer();
  });
}

function refreshTutorialExperience() {
  if (!PRACTICAL_TUTORIAL_ENABLED) { clearTutorialGuidance(true); return; }
  if (!practicalGuidanceRequested) { clearTutorialGuidance(true); return; }
  if (state.learning?.practical?.reviewActive || replayTour?.active || learningFeedback?.active) { clearTutorialGuidance(true); return; }
  const cashoutLesson = expeditionSession()?.status === 'decision' && Progression.tutorialRows(state).find(row => !row.completed)?.subject === 'expedition-complete';
  if (!tutorialReady || expeditionSession() && !cashoutLesson || document.querySelector('dialog[open]:not(#island-dialog)')) { clearTutorialGuidance(true); return; }
  const status = Progression.tutorialStatus(state), rows = Progression.tutorialRows(state).filter(item => !item.autoSkipped);
  const row = rows.find(item => item.canClaim || item.pendingDecision) || rows.find(item => !item.completed);
  if (['settings','help','ranking','chat','community','charity','reset','premium'].includes(panel?.kind) && row?.route !== panel.kind) { clearTutorialGuidance(true); return; }
  const host = dialog.open ? dialog.querySelector('.dialog-body') : document.body;
  const signature = JSON.stringify([language(), panel?.kind, panel?.id, status,
    rows.map(item => [item.id, item.completed, item.claimed, item.canClaim, item.pendingDecision, item.skipped, item.shared, item.rewardBlocked, item.progressCurrent, item.progressRequired, item.currentSubstep?.id]),
    row?.settlement?.eligible, row?.settlement?.code, row?.settlement?.reason]);
  if (panel?.kind === 'tutorial' && tutorialPanelSignature !== signature) { tutorialPanelSignature = signature; renderPanel(); return; }
  const existing = document.querySelector('[data-active-tutorial-guide]');
  if (signature !== tutorialGuideSignature || !existing?.isConnected) {
    tutorialGuideSignature = signature; existing?.remove();
    if (panel?.kind !== 'tutorial' && (!expeditionSession() || cashoutLesson)) {
      const guide = createTutorialGuide(tutorialOptions());
      if (guide && host) { guide.dataset.activeTutorialGuide = ''; if (!dialog.open) guide.classList.add('tutorial-guide-floating'); dialog.open ? host.prepend(guide) : host.append(guide); }
    }
  }
  updateTutorialPointer(row);
  if (expeditionSession()) return;
  if (status.autoOpenDisabled) return;
  for (const pending of rows.filter(item => item.canClaim)) { const result = act(state, { type: 'claimTutorial', taskId: pending.id }); if (result.ok) save(); }
  if (panel && !dialog.open || tutorialCelebration || taskCelebration?.open || taskAcceptanceDialog?.open || confirmationDialog?.open || document.querySelector('.island-flow-dialog[open]')) return;
  const achievement = Progression.tutorialPendingRewards(state).find(item => item.claimed && !deferredTutorialRewards.has(item.lessonId));
  if (!achievement) return;
  openTutorialReward(achievement, rows);
}
function openTutorialReward(achievement, rows) {
  if (!PRACTICAL_TUTORIAL_ENABLED) return;
  if (expeditionSession()) return;
  act(state, { type: 'seeTutorialReward', taskId: achievement.lessonId }); save();
  tutorialCelebration = showTutorialAchievement({ achievement, row: rows.find(item => item.id === achievement.lessonId), language: language(), animations: effectiveAnimationsEnabled(), sound: state.settings.sound,
    onShare: () => { void openPlayerShare(rows.find(item => item.id === achievement.lessonId)?.title || 'HARBORLIGHT'); return finishTutorialReward(achievement, 'shareTutorialReward'); }, onSkip: () => finishTutorialReward(achievement, 'skipTutorialShare'),
    onClose: () => { deferredTutorialRewards.add(achievement.lessonId); tutorialCelebration = null; renderHUD(); } });
}
function progressionOverview() {
  const loyalty = Progression.loyaltyStatus?.(state), engagement = Progression.engagementStatus?.(state);
  const tutorial = PRACTICAL_TUTORIAL_ENABLED ? Progression.tutorialStatus(state) : null, tutorialTotal = tutorial?.visibleTotal ?? tutorial?.total;
  return card(el('h3', {}, 'Your progress'),
    PRACTICAL_TUTORIAL_ENABLED ? el('div', { class: 'stat-grid' }, stat('Tutorial steps completed', `${tutorial.visibleCompleted ?? tutorial.completed} / ${tutorialTotal}`), stat('Tutorial rewards claimed', `${tutorial.claimed} / ${tutorialTotal}`)) : null,
    engagement?.active ? note(`Active play: production ×2 for ${durationText(engagement.remaining)}. Meaningful activity renews this five-minute bonus.`) : note('Meaningful activity activates a five-minute production ×2 bonus.'),
    loyalty ? el('details', { class: 'island-rules' }, el('summary', {}, 'Introductory loyalty calendar'),
      el('div', { class: 'loyalty-calendar' }, ...Array.from({length:10}, (_,index) => el('span', { class: `loyalty-day${loyalty.claimedDays.includes(index+1) ? ' is-claimed' : ''}${index+1 === loyalty.streak ? ' is-current' : ''}` }, index+1))), note(loyalty.message), loyalty.eligible ? note(costText(loyalty.reward)) : null, button('Claim daily reward', () => perform({ type: 'claimLoyalty' }), { disabled: !loyalty.eligible, 'data-claim-loyalty': '' })) : null,
    rules('Community rewards', note(Progression.socialSummary?.(state)?.message || 'Verified social sharing is not connected yet.'), ...(Progression.referralRows?.(state) || []).map(row => el('p', {}, `${row.activeDayCount} / 3 active days · ${durationText(row.remaining)}`))));
}
async function openPlayerShare(achievementTitle) {
  const prepared = uiCopy(`${islandDisplayName(state, language())}: ${achievementTitle}. Build your island in HARBORLIGHT!`, `${islandDisplayName(state, language())}: ${text(achievementTitle)}. Rozwijaj swoją wyspę w HARBORLIGHT!`);
  try {
    // The clipboard is only a convenience for the player's own post. It is
    // never used as evidence that a Facebook publication actually occurred.
    if (navigator.clipboard?.writeText) void navigator.clipboard.writeText(prepared).catch(() => {});
    await shareAchievement({ title: 'HARBORLIGHT', text: prepared, url: OFFICIAL_GAME_URL });
  } catch (error) { toast(error.message || uiCopy('Sharing could not be opened.', 'Nie udało się otworzyć udostępniania.')); }
}
const mobileDock = el('nav', { class: 'mobile-bottom-dock', 'aria-label': 'Island building and resource dock' });
document.body.append(mobileDock);
new ResizeObserver(() => window.dispatchEvent(new Event('island-dock-layout'))).observe(mobileDock);
function renderMobileDock(force = false) {
  if (!matchMedia('(max-width:900px),(max-height:500px)').matches) return;
  const signature = JSON.stringify([language(), activeDockCategory, leisureDockSignature, BUILDING_DOCK_ORDER.map(id => [state.buildings[id].level, state.buildings[id].workers]), MATERIAL_IDS.map(id => [Math.floor(state.resources[id]), Math.floor(displayedLocalStock(id))]), [...buildingDock.querySelectorAll('[data-dock-workers]')].map(node => node.textContent)]);
  if (!force && signature === mobileDockSignature) return;
  mobileDockSignature = signature;
  const scrolled = mobileDock.querySelector('.mobile-dock-scroll')?.scrollLeft || 0;
  const tabs = el('div', { class: 'mobile-dock-tabs' }, ...dockCategories.map(([id,label]) => button(label, () => setDockCategory(id), { class: `mobile-dock-tab${activeDockCategory===id?' is-selected':''}`, 'data-mobile-category': id, 'aria-pressed': String(activeDockCategory===id) })));
  const cards = el('div', { class: 'mobile-dock-scroll' });
  if (BUILDING_DOCK_GROUPS[activeDockCategory]) {
    for (const source of buildingDock.children) {
      if (source.hidden) continue;
      const id = source.dataset.dockBuilding;
      const control = button('', () => openPanel('building', id), { class: 'building-dock-card', 'data-mobile-building': id, 'aria-label': titleOf(id), title:buildingMenuCopy(id,language(),state) });
      for (const attribute of source.attributes) if (attribute.name.startsWith('data-')) control.setAttribute(attribute.name, attribute.value);
      control.append(...[...source.children].map(node => node.cloneNode(true))); cards.append(control);
    }
  } else if (activeDockCategory === 'resources') {
    for (const source of resourceDock.children) {
      const resource = source.dataset.dockResource;
      const control = button('', () => openPanel('building', resourceProductionBuildings[resource]), { class: 'resource-dock-card', 'data-mobile-resource': resource, 'aria-label': nameOf(resource) });
      for (const attribute of source.attributes) if (attribute.name.startsWith('data-')) control.setAttribute(attribute.name, attribute.value);
      control.append(...[...source.children].map(node => node.cloneNode(true))); cards.append(control);
    }
  } else {
    for (const source of leisureDock.children) {
      const control = button('', () => source.click(), { class: source.className, disabled: source.disabled, 'aria-label': source.getAttribute('aria-label') });
      for (const attribute of source.attributes) if (attribute.name.startsWith('data-')) control.setAttribute(attribute.name, attribute.value);
      control.append(...[...source.children].map(node => node.cloneNode(true))); cards.append(control);
    }
  }
  mobileDock.replaceChildren(tabs,cards); cards.scrollLeft = scrolled; localize(mobileDock);
}

function showRoadSuccess(levelComplete) {
  const banner = el('div', { class: 'road-success', role: 'status' }, el('strong', {}, levelComplete ? 'Path network level complete!' : 'Path section upgraded'), el('span', {}, '✓'));
  if (effectiveAnimationsEnabled()) {
    const burst = el('div', { class: 'celebration-fireworks', 'aria-hidden': 'true' });
    for (let i=0;i<3;i++) { const spray = el('span', { class: 'firework-burst', style: { '--burst-x': `${25+i*25}%`, '--burst-y': '50%', '--burst-delay': `${i*.12}s`, '--burst-color': '#f4d48d' } }); for(let ray=0;ray<12;ray++)spray.append(el('i',{style:{'--ray':ray}})); burst.append(spray); }
    banner.append(burst);
  }
  document.body.append(banner); localize(banner); setTimeout(() => banner.remove(), 2200);
}
function createFlowDialog(id, title, description) {
  const popup = el('dialog', { id, class: 'island-flow-dialog', 'aria-labelledby': `${id}-title` }, el('header', {}, el('h2', { id: `${id}-title` }, title)), el('div', { class: 'flow-body' }, description));
  document.body.append(popup); return popup;
}
/* ADMIN2_TEMPORARY_HEART_BEGIN */
// A temporary personal greeting, separate from the island and its saved state.
const ADMIN2_TEMPORARY_HEART_EXPIRES_AT = Date.parse('2026-12-16T16:44:02Z');
function temporaryAdmin2HeartEligible({ cloud, account, now } = {}) {
  return cloud?.enabled === true && cloud.preprod === true && cloud.projectId === 'harborlight-dev' &&
    cloud.local !== true && account?.uid === 'dev-admin2' && Number.isFinite(now) && now > 0 &&
    now < ADMIN2_TEMPORARY_HEART_EXPIRES_AT;
}
function mountAdmin2TemporaryHeart({ cloud = devCloud, account = devAccount, root = document,
  now = () => Date.now(), schedule = globalThis.setTimeout, cancel = globalThis.clearTimeout } = {}) {
  if (!temporaryAdmin2HeartEligible({ cloud, account, now: now() }) || !root.body) return null;
  const popup = root.createElement('aside');
  popup.id = 'admin2-temporary-heart';
  popup.hidden = true;
  popup.setAttribute('role', 'dialog');
  popup.setAttribute('aria-modal', 'false');
  popup.setAttribute('aria-labelledby', 'admin2-temporary-heart-title');
  popup.setAttribute('data-i18n-ignore', '');
  Object.assign(popup.style, { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
    zIndex: '2147483000', boxSizing: 'border-box', width: 'min(30rem, calc(100vw - 32px))',
    maxHeight: 'calc(100dvh - 32px)', overflowY: 'auto', padding: 'clamp(20px, 5vw, 36px)',
    border: '2px solid #fda4af', borderRadius: '28px', background: '#fff5f7', color: '#9f1239',
    textAlign: 'center', boxShadow: '0 20px 70px #88133766', pointerEvents: 'none' });
  const heart = root.createElementNS('http://www.w3.org/2000/svg', 'svg');
  heart.setAttribute('viewBox', '0 0 24 24');
  heart.setAttribute('aria-hidden', 'true');
  Object.assign(heart.style, { display: 'block', width: '100%', maxHeight: 'min(42vh, 20rem)',
    fill: '#e11d48', filter: 'drop-shadow(0 8px 12px #fb718566)' });
  const path = root.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z');
  heart.append(path);
  const title = root.createElement('h2');
  title.id = 'admin2-temporary-heart-title';
  title.textContent = 'kocham Cię Kasiu';
  Object.assign(title.style, { fontSize: 'clamp(1.7rem, 5vw, 2.7rem)', lineHeight: '1.2', margin: '16px 0 24px' });
  const hint = root.createElement('p');
  hint.textContent = 'Kliknij w grę lub naciśnij Esc, aby zamknąć';
  Object.assign(hint.style, { margin: '0', fontSize: '1rem', lineHeight: '1.5' });
  popup.append(heart, title, hint);
  let closed = false, visibleTimer = null;
  const close = () => {
    if (closed) return;
    closed = true;
    observer.disconnect();
    cancel(expiryTimer);
    if (visibleTimer !== null) cancel(visibleTimer);
    root.removeEventListener('pointerdown', onPointerdown, true);
    root.removeEventListener('keydown', onKeydown, true);
    root.defaultView.removeEventListener('pagehide', close);
    popup.remove();
  };
  const onKeydown = event => {
    if (event.key !== 'Escape' || popup.hidden) return;
    event.preventDefault(); event.stopPropagation(); close();
  };
  const onPointerdown = () => { if (!popup.hidden) close(); };
  const refresh = () => {
    if (closed) return;
    if (!temporaryAdmin2HeartEligible({ cloud, account, now: now() })) { close(); return; }
    // Let onboarding, puzzles and every native game dialog keep their own flow.
    popup.hidden = root.documentElement.dataset.gameStartup !== 'ready' || !!root.querySelector('dialog[open]');
    if (!popup.hidden && visibleTimer === null) visibleTimer = schedule(close, 5 * 60_000);
  };
  const observer = new root.defaultView.MutationObserver(refresh);
  const expiryTimer = schedule(close, ADMIN2_TEMPORARY_HEART_EXPIRES_AT - now());
  root.addEventListener('pointerdown', onPointerdown, { capture: true, passive: true });
  root.addEventListener('keydown', onKeydown, true);
  root.defaultView.addEventListener('pagehide', close, { once: true });
  root.body.append(popup);
  observer.observe(root.documentElement, { subtree: true, childList: true, attributes: true,
    attributeFilter: ['open', 'data-game-startup'] });
  refresh();
  return { element: popup, close };
}
/* ADMIN2_TEMPORARY_HEART_END */
function showWarehouseRecall(beforeIds) {
  const recalledIds = beforeIds.filter(id => { const person = state.residents.find(resident => resident.id === id); return person && (person.pendingRelease || person.workplace !== 'warehouse'); });
  if (!recalledIds.length || state.buildings.townhall.level > 5 || state.carrierRecallNoticeDay === warsawDayKey(Date.now())) return;
  if (!act(state, { type: 'acknowledgeCarrierRecall' }).ok) return;
  void save(true);
  const old = document.getElementById('warehouse-recall'); if (old) { old.close(); old.remove(); }
  const previous = document.activeElement;
  const popup = createFlowDialog('warehouse-recall', 'Warehouse workers recalled', el('div', {},
    note(uiCopy('Carriers are transporting goods. They must finish the delivery already in progress, then return Home. The walk Home takes 2 minutes.', 'Tragarze są w trakcie transportu towarów. Muszą zakończyć dostawę, która już jest rozpoczęta. Następnie wrócą do Domu. Czas powrotu do domu to 2 min.')),
    el('div', { class: 'stat-grid warehouse-recall-stats' }, stat('Warehouse crew', el('span', { 'data-recall-crew': '' })), stat('Finishing deliveries', el('span', { 'data-recall-pending': '' })), stat('Walking Home', el('span', { 'data-recall-walking': '' })), stat('Back at Home', el('span', { 'data-recall-home': '' }))),
    note('Reducing the Warehouse crew recalculates the estimated delivery time for construction.')));
  popup.dataset.carrierRecallDialog = '';
  popup._recalledIds = recalledIds;
  const close = () => { popup.close(); popup.remove(); if (previous?.isConnected) previous.focus({ preventScroll: true }); };
  popup.querySelector('.flow-body').append(button('Understood', close, { 'data-close-carrier-recall': '' }));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); });
  refreshWarehouseRecall(); localize(popup); popup.showModal(); popup.querySelector('[data-close-carrier-recall]').focus();
}
function refreshWarehouseRecall() {
  const popup = document.getElementById('warehouse-recall');
  if (!popup) return;
  const people = popup._recalledIds.map(id => state.residents.find(person => person.id === id)).filter(Boolean);
  popup.querySelector('[data-recall-crew]').textContent = workerCountText('warehouse');
  popup.querySelector('[data-recall-pending]').textContent = count(people.filter(person => person.pendingRelease).length);
  popup.querySelector('[data-recall-walking]').textContent = count(people.filter(person => person.returnRemaining > 0).length);
  popup.querySelector('[data-recall-home]').textContent = count(people.filter(person => !person.workplace && !person.returnRemaining && !person.pendingRelease).length);
}
function confirmChoice(title, description, confirmLabel, action) {
  if (confirmationDialog?.open) return;
  const popup = createFlowDialog('island-confirmation', title, note(description)); confirmationDialog = popup;
  const dispose = () => { popup.close(); popup.remove(); if (confirmationDialog === popup) confirmationDialog = null; };
  popup.querySelector('.flow-body').append(el('div', { class: 'flow-actions' }, button(confirmLabel, () => { dispose(); action(); }, { 'data-confirm-choice': '' }), button('Keep playing', dispose, { class: 'action secondary', 'data-cancel-choice': '' })));
  popup.addEventListener('cancel', event => { event.preventDefault(); dispose(); }); localize(popup); popup.showModal(); popup.querySelector('[data-cancel-choice]').focus();
}
function expeditionSession() { return Activities.activeExpeditionRun?.(state) || Object.values(state.expeditionRuns || {}).find(run => ['active','decision'].includes(run.status)); }
function requestExpeditionExit(after = () => closePanel(true)) {
  const run = expeditionSession(); if (!run) { after(); return; }
  const won = run.status === 'decision';
  confirmChoice(won ? 'Cash out and leave?' : 'Leave this expedition?', won ? `Leaving now pays ${count(run.pot)} coins into your island treasury.` : `Leaving during this round loses the unclaimed pot of ${count(run.pot)} coins.`, won ? 'Cash out and leave' : 'Leave and lose the pot', () => { if (perform({ type: won ? 'expeditionCashout' : 'expeditionLose', expedition: run.expedition, runId: run.id })) { puzzle = null; after(); } });
}
function openTaskAcceptance(task) {
  if (taskAcceptanceDialog?.open) return;
  if (!perform({ type: 'beginTaskAcceptance', task: task.id })) return;
  const status = Activities.taskAcceptanceStatus?.(state); if (!status?.pending) return;
  const popup = createFlowDialog('task-acceptance', 'Confirm Lighthouse task', el('div', {}, el('h3', {}, task.title), note('The reward multiplier was saved when you opened this offer. Confirm within 60 seconds to start the task. Only one task can be active.'), el('p', { class: 'acceptance-countdown', 'data-acceptance-time': '' }), el('p', { class: 'task-reward' }, `Reward ×${status.multiplier}: ${costText(Activities.taskReward?.({ ...task, multiplier: status.multiplier }) || task.reward)}`), resourceList(task.requirements)));
  taskAcceptanceDialog = popup;
  const cancel = () => { act(state, { type: 'cancelTaskAcceptance', task: task.id }); save(); popup.close(); popup.remove(); taskAcceptanceDialog = null; renderHUD(); };
  popup.querySelector('.flow-body').append(el('div', { class: 'flow-actions' }, button('Confirm and start', () => { if (perform({ type: 'confirmTaskAcceptance', task: task.id })) { popup.close(); popup.remove(); taskAcceptanceDialog = null; openPanel('tasks'); } }, { 'data-confirm-task': task.id }), button('Cancel', cancel, { class: 'action secondary' })));
  popup.addEventListener('cancel', event => { event.preventDefault(); cancel(); }); popup.addEventListener('click', event => { if (event.target === popup) cancel(); }); refreshTaskAcceptance(); localize(popup); popup.showModal(); popup.querySelector('[data-confirm-task]').focus();
}
function refreshTaskAcceptance() {
  if (!taskAcceptanceDialog) return;
  const status = Activities.taskAcceptanceStatus?.(state);
  const clock = taskAcceptanceDialog.querySelector('[data-acceptance-time]');
  if (clock) clock.textContent = status?.pending ? `Confirm in ${durationText(status.remaining)}` : 'This confirmation has expired. Open the task again.';
  const confirm = taskAcceptanceDialog.querySelector('[data-confirm-task]'); if (confirm) confirm.disabled = !status?.canConfirm;
}
// The explanation comes before gameplay: its navigation never visits a panel,
// spends resources, assigns a worker, or advances the ordinary tutorial.
function onboardingSteps() {
  const visible = (...selectors) => selectors.map(selector => document.querySelector(selector)).find(node => {
    if (!node?.getClientRects().length) return false;
    const rect = node.getBoundingClientRect();
    return rect.right > 0 && rect.left < innerWidth && rect.bottom > 0 && rect.top < innerHeight;
  });
  const targetHud = id => () => visible(`[data-mobile-control="${id}"]`, `[data-mobile-hud="${id}"]`, `#hit-${id === 'coins' ? 'resource-coins' : id}`);
  const targetMenu = () => visible('[data-mobile-control="menu"]', '.mobile-island-menu', '#hit-menu');
  const currentCopy = id => getTourCopy(id, language(), {
    firstIntroduction: State.onboardingStatus(state).pending, cloudAccount: !!devAccount, state,
    simulatedCharity: LOCAL_PREVIEW || Commerce.runtimeCapabilities().environment === 'preprod' || devCloud.local === true,
    resourceExample: { resource: 'stone', local: Math.floor(state.buildings.quarry.ready || 0), central: Math.floor(state.resources.stone || 0),
      inTransit: Math.floor(resourceInTransit('stone')), hourlyBalance: State.resourceRates(state).stone.net }
  });
  return APPROVED_TOUR_IDS.map(id => {
    let target = targetHud(id), prepare;
    const resetDemo = () => { if (document.body.dataset.tourStorageDemo) { delete document.body.dataset.tourStorageDemo; renderHUD(); } };
    const buildingTarget = building => () => visible(`[data-mobile-building="${building}"]`, `[data-v32-building="${building}"]`, building === 'dock' ? '#tour-port-region' : `#hit-world-${building}`);
    const focusBuilding = building => { resetDemo(); window.dispatchEvent(new CustomEvent('island-tour-focus', { detail: { region: buildingRegionFor(building) } })); };
    prepare = resetDemo;
    if (id.startsWith('building-')) {
      const building = id.slice(9);
      target = () => visible(`[data-mobile-building="${building}"]`,`[data-v32-building="${building}"]`,building === 'dock' ? '#tour-port-region' : `#hit-world-${building}`);
      prepare = () => { resetDemo(); window.dispatchEvent(new CustomEvent('island-tour-focus', { detail: { region: buildingRegionFor(building) } })); };
    } else if (id.startsWith('category-')) {
      const category = id.slice(9);
      target = () => visible(`[data-mobile-category="${category}"]`, `#hit-category-${category}`);
      prepare = () => { resetDemo(); setDockCategory(category, { recordVisit: false }); };
    } else if (id === 'producer-storage') {
      target = () => visible('#hit-world-farm [data-production-penalty="farm"]');
      prepare = () => { document.body.dataset.tourStorageDemo = 'true'; renderHUD(); window.dispatchEvent(new CustomEvent('island-tour-focus', { detail: { region: buildingRegions.farm } })); };
    } else if (id === 'tasks') { target = buildingTarget('lighthouse'); prepare = () => focusBuilding('lighthouse'); }
    else if (id === 'expeditions') target = targetMenu;
    else if (id === 'ship') { target = () => document.getElementById('hit-boat'); prepare = () => window.dispatchEvent(new CustomEvent('island-tour-focus', { detail: { region: [215, 635, 219, 137] } })); }
    else if (['food','transport'].includes(id)) { target = buildingTarget('warehouse'); prepare = () => focusBuilding('warehouse'); }
    else if (id === 'construction') { target = buildingTarget('townhall'); prepare = () => focusBuilding('townhall'); }
    else if (id === 'clothing') { target = buildingTarget('house'); prepare = () => focusBuilding('house'); }
    else if (['education','research'].includes(id)) { target = buildingTarget('academy'); prepare = () => focusBuilding('academy'); }
    else if (id === 'military-officers') { target = buildingTarget('barracks'); prepare = () => focusBuilding('barracks'); }
    else if (id === 'league') target = targetHud('chat');
    else if (id.startsWith('kingdom') || ['archipelago','charity','minigame-rules','menu'].includes(id)) target = targetMenu;
    return { id, title: () => currentCopy(id).title, text: () => currentCopy(id).text, target, prepare };
  });
}
async function beginOnboarding() {
  const status = State.onboardingStatus(state);
  const finishInitialTour = async (next, paused) => {
    delete document.body.dataset.tourStorageDemo;
    if (devSync && !devSync.writable && !await devSync.recover()) return false;
    if (!act(state, { type: 'learningUpdate', patch: { tour: { index: next?.index ?? state.onboarding.index, active: false, paused, completed: !paused }, ...(paused ? { adsNotBeforeActiveSeconds: (state.engagementSchedule?.activeSeconds || 0) + 3600 } : {}) } }).ok) return false;
    if (!act(state, { type: 'onboardingFinish' }).ok) return false;
    if (!await save(true)) return false;
    onboardingFlow?.destroy(); onboardingFlow = null;
    beginWorldExperience(); renderHUD(); return true;
  };
  onboardingFlow = createAdvisorIntroduction({ ...status, islandName: state.islandName, language: language(), getLanguage: language, steps: onboardingSteps(),
    onLanguageChange: async next => {
      if (devSync && !devSync.writable && !await devSync.recover()) return false;
      if (!act(state, { type: 'setting', key: 'language', value: next }).ok) return false;
      try { localStorage.setItem('harborlight-language', next); } catch {}
      renderLeisureDock(true); renderMobileDock(true); renderHUD(); localize();
      return save(true);
    },
    onUpdate: async next => {
      if (devSync && !devSync.writable && !await devSync.recover()) return false;
      const action = { type: 'onboardingUpdate', stage: next.stage, index: next.index };
      if (next.islandName) action.islandName = next.islandName;
      if (!act(state, action).ok) return false;
      renderHUD(); return save(true);
    },
    onAfterPause: detail => showTutorialExitReminder({ language: language(), firstIntroduction: !detail.replay }),
    onPause: next => finishInitialTour(next, true),
    onFinish: next => finishInitialTour(next, false)
  });
  await onboardingFlow.start();
}
function advisorContextKey() {
  const identity = startupIdentity();
  // A save acknowledgement changes revision, not the island being advised.
  return JSON.stringify([identity.uid, identity.generation, identity.activeIslandId,
    state.islandStartedAt ?? state.onboarding?.worldStartedAt ?? null]);
}
function advisorExperienceReady() {
  return worldExperienceReady && !State.onboardingStatus(state).pending &&
    document.documentElement.dataset.gameStartup === 'ready' && !devSigningOut &&
    (!devAccount || !devCloud.sessionIdleExpired) && !expeditionSession() &&
    !replayTour?.active && !document.querySelector('[data-active-tutorial-guide]');
}
function advisorVisibleTarget(...selectors) {
  for (const selector of selectors) for (const node of document.querySelectorAll(selector)) {
    if (node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden') return node;
  }
  return null;
}
function advisorGuidanceValue(step) {
  const spec = normalizeAdvisorGuidance(step);
  if (!spec) return undefined;
  if (spec.action === 'assign-workers') return Number(state.buildings?.[spec.building]?.workers || 0);
  if (spec.action === 'recipe-workers') return Number(state.provisions?.assignments?.[spec.building]?.[spec.recipeId] || 0);
  if (spec.action === 'food-settings') {
    const settings = state.provisions?.foodSettings;
    if (!spec.resourceId) return undefined;
    if (spec.control === 'limit') return settings?.limits?.[spec.resourceId] ?? null;
    if (spec.control === 'priority-up' || spec.control === 'priority-down') return settings?.priorities?.indexOf(spec.resourceId);
    return settings?.enabled?.[spec.resourceId] !== false;
  }
  if (spec.action === 'transport-priority') return (state.warehousePriorities || []).includes(spec.priority);
  if (spec.action === 'house-happiness') return state.houseHappinessPool?.points;
  if (spec.action === 'upgrade') {
    const project = state.constructionProjects?.find(item => item.building === spec.building || item.target === spec.building);
    return `${state.buildings?.[spec.building]?.level || 0}:${project?.order ?? ''}:${project?.stage ?? ''}`;
  }
  if (spec.action === 'minigame') return `${state.activeExpeditionId || ''}:${state.originalPuzzles?.attempts?.[spec.gameId]?.status || ''}:${state.expeditionRuns?.[spec.gameId]?.status || ''}`;
  return undefined;
}
function mountKingdomAdvisor() {
  if (kingdomAdvisor) { void advisorDevelopmentClient?.updateContext().catch(() => {}); kingdomAdvisor.update(); return; }
  advisorDevelopmentClient = createAdvisorDevelopmentClient({ getState:() => state,
    getContextKey:advisorContextKey, getLanguage:language, isReady:advisorExperienceReady });
  advisorGuidance = createAdvisorGuidance({ getPanel:() => panel, getLanguage:language,
    getContextKey:advisorContextKey, isReady:advisorExperienceReady,
    getMapTarget:building => building === 'expeditions'
      ? advisorVisibleTarget('#island-dialog [data-advisor-expeditions-entry]', '.activity-expedition', '.mobile-island-menu', '[data-mobile-control="menu"]', '#hit-menu')
      : document.getElementById('hit-world-' + building),
    revealBuilding:building => window.dispatchEvent(new CustomEvent('island-tour-focus', { detail:{region:buildingRegionFor(building)} })),
    readValue:advisorGuidanceValue,
    isConfirmed:() => !devAccount || devSyncStatus === 'saved',
    onComplete:() => { void advisorDevelopmentClient.request({input:'', options:{language:language()}}).catch(() => {}); }
  });
  kingdomAdvisor = createKingdomAdvisor({ getState:() => state, getLanguage:language,
    getSuggestion:advisorSuggestion, getCachedPlan:() => advisorDevelopmentClient.getCurrentPlan(),
    getPlanningStatus:() => advisorDevelopmentClient.getStatus(),
    subscribePlan:listener => advisorDevelopmentClient.subscribe(listener),
    getPlan:(input, options) => advisorDevelopmentClient.request({input, options}),
    isVisible:() => advisorExperienceReady() && !document.querySelector('dialog[open]'),
    onNavigate:step => advisorGuidance.start(step)
  });
  advisorDevelopmentClient.start();
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    advisorDevelopmentClient?.dispose(); advisorGuidance?.destroy(); kingdomAdvisor?.destroy();
  }, {once:true});
}
function beginWorldExperience() {
  if (worldExperienceReady || State.onboardingStatus(state).pending) return;
  worldExperienceReady = true;
  lastTick = simulationNow(); foregroundAnchor = Date.now();
  if (!startupReplayPrepared) {
    recoverInterruptedStandardAd();
    if (state.theatre?.pendingUpgrade) act(state, { type: 'theatreCancelUpgradeAd', nonce: state.theatre.pendingUpgrade.nonce });
    settleActiveTick();
  }
  startupReplayPrepared=false;
  if (!NEW_PLAYER_PROFILE && !activeDevPreview) State.applyBuildTestStock?.(state);
  recordVisit(state); save();
  const restoredExpedition = expeditionSession();
  if (restoredExpedition?.status === 'active') beginPuzzle(restoredExpedition.expedition);
  else if (restoredExpedition?.status === 'decision') openPanel('expeditions');
  else if (Activities.taskAcceptanceStatus?.(state)?.pending) { const pending = state.lighthouseTasks.find(task => task.id === state.taskAcceptanceDraft.taskId); if (pending) openTaskAcceptance(pending); }
  tutorialReady = true;
  mountKingdomAdvisor();
  if (state.learning?.tour?.active && !expeditionSession()) { void replayIslandTour(false); return; }
  // Keep the saved review cursor, but resume it only through Help. Old review
  // flags must not open a lesson over the island or the Kingdom Advisor at login.
}
const sessionStartedAt = devCloud.lastSessionActivityAt || Date.now();
let foregroundAnchor = Date.now();
let foregroundWasActive = !document.hidden && document.hasFocus();
let idleSignoutStarted = false;
function settleForegroundTime() {
  const now = Date.now(), seconds = Math.max(0, (now - foregroundAnchor) / 1000);
  foregroundAnchor = now;
  if (startupPreparing || startupReplayCancelled) {foregroundWasActive=!document.hidden&&document.hasFocus();return;}
  if (onboardingFlow?.active || State.onboardingStatus(state).pending || devSync && !devSync.writable) {
    foregroundWasActive = !document.hidden && document.hasFocus(); return;
  }
  Engagement.advanceEngagementSchedule(state, seconds, { visible: foregroundWasActive, focused: foregroundWasActive, premium: Commerce.commerceStatus?.(state)?.noAds === true });
  foregroundWasActive = !document.hidden && document.hasFocus();
}
function refreshIdleSession() {
  if (document.documentElement.dataset.gameStartup !== 'ready') return;
  if (PAGES_PREVIEW && !devAccount) return;
  if (idleSignoutStarted) return;
  const realActivityAt = devCloud.lastSessionActivityAt || sessionStartedAt;
  // The account's idle timer follows real human input. Private island activity
  // timestamps can be in the future while admin3 tests an accelerated clock.
  const idleState = devAccount ? { ...state, engagement: { ...state.engagement, lastRealActivityAt: realActivityAt, firstAnchorAt: realActivityAt } } : state;
  const status = Engagement.idleSessionStatus(idleState, Date.now(), { sessionStartedAt: realActivityAt });
  let popup = document.getElementById('session-idle-warning');
  if (status.shouldLogout) {
    idleSignoutStarted = true; popup?.close(); popup?.remove();
    void requestIdleSignout(); return;
  }
  if (!status.warning) { popup?.close(); popup?.remove(); return; }
  if (!popup) {
    const message = State.onboardingStatus(state).pending ?
      uiCopy('No activity for 30 minutes. Confirm within 30 seconds to stay signed in. Your introduction is saved; island time stays paused until you finish it.', 'Brak aktywności od 30 minut. Potwierdź w ciągu 30 sekund, aby pozostać w grze. Wprowadzenie jest zapisane; czas wyspy pozostanie zatrzymany do jego zakończenia.') :
      uiCopy('No activity for 30 minutes. Confirm within 30 seconds to stay signed in. Your island continues after sign-out.', 'Brak aktywności od 30 minut. Potwierdź w ciągu 30 sekund, aby pozostać w grze. Wyspa działa również po wylogowaniu.');
    popup = createFlowDialog('session-idle-warning', 'Are you still playing?', el('div', {}, note(message), el('strong', { 'data-session-idle-countdown': '', 'data-i18n-ignore': '' })));
    popup.querySelector('.flow-body').append(button('I am here', () => { perform({ type: 'userActivity', visible: true, focused: true }); popup.close(); popup.remove(); }, { 'data-session-idle-confirm': '' }));
    popup.addEventListener('cancel', event => event.preventDefault()); localize(popup); popup.showModal();
  }
  popup.querySelector('[data-session-idle-countdown]').textContent = uiCopy(`Sign-out in ${Math.ceil(status.remaining)} s`, `Wylogowanie za ${Math.ceil(status.remaining)} s`);
}
async function requestIdleSignout() {
  // User commands were cloud-confirmed long before this 30-minute timeout.
  // Passive world time is replayable from the last server anchor; a network
  // timeout must not postpone the promised automatic sign-out.
  if (devAccount) finishDevSignout();
  else location.assign('harborlight-auth.html?mode=login&reason=idle');
}
// Story and daily rewards have priority over unsolicited engagement offers.
// Seen markers are saved before display; closing a reminder never grants its reward.
function refreshPlayerOffers() {
  if (tradeMutationBusy || shipMutationPreparing || uncertainShipPurchase) return true;
  // Optional offers must not cover a confirmation, an exit reminder or a
  // conversation the player is already reading.
  if (advisorGuidance?.active || document.querySelector('dialog[open], [data-advisor-conversation]:not([hidden])')) return true;
  if (State.onboardingStatus(state).pending || onboardingFlow?.active || replayTour?.active || expeditionSession() || tutorialCelebration || taskCelebration?.open || taskAcceptanceDialog?.open || confirmationDialog?.open || dialog.open || document.querySelector('.island-flow-dialog[open]')) return false;
  const practicalCourseActive = PRACTICAL_TUTORIAL_ENABLED && practicalGuidanceRequested && !state.tutorial?.autoOpenDisabled;
  if (practicalCourseActive && Progression.tutorialPendingRewards(state).length) return false;
  const intro = Missions.missionStoryIntro?.(state);
  if ((!practicalCourseActive || Progression.tutorialStatus(state).finished) && intro?.available) {
    const result = act(state, { type: 'missionIntroSeen', chapterId: intro.chapterId });
    if (!result.ok) return true;
    save();
    const popup = createFlowDialog('lighthouse-story-intro', language() === 'pl' ? intro.titlePl : intro.title,
      el('div', {}, el('p', { 'data-i18n-ignore': '' }, language() === 'pl' ? intro.descriptionPl : intro.description),
        note(Progression.tutorialStatus(state).finished ? uiCopy('You have finished the practical guide. The island is yours to develop. Your next adventure has eight stages that will help you improve the island and restore the Lighthouse. Review a stage before accepting it: its timer starts only when you accept.', 'Samouczek ukończony! Teraz przejmujesz kontrolę nad wyspą i możesz ją dowolnie rozwijać. Przed Tobą przygoda złożona z ośmiu etapów, które pomogą rozwinąć osadę i Latarnię. Najpierw poznasz wymagania — czas zadania ruszy dopiero po jego przyjęciu.') : uiCopy('Your next adventure has eight stages that will help you develop the island and restore the Lighthouse. Review the requirements before accepting a stage: its timer starts only when you accept.', 'Przed Tobą przygoda złożona z ośmiu etapów, które pomogą rozwinąć osadę i Latarnię. Poznaj wymagania przed przyjęciem etapu — czas zadania ruszy dopiero po jego przyjęciu.'))));
    const close = () => { popup.close(); popup.remove(); };
    popup.querySelector('.flow-body').append(el('div', { class: 'flow-actions' },
      button(uiCopy('Open your first mission', 'Otwórz pierwszą misję'), () => { close(); openPanel('tasks'); }, { 'data-story-task': '' }),
      button(uiCopy('Return to the island', 'Wróć na wyspę'), close, { class: 'action secondary', 'data-story-close': '' })));
    popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal(); return true;
  }
  const offer = Progression.loyaltyOfferStatus(state);
  if (!offer.available) return false;
  const result = act(state, { type: 'seeLoyaltyOffer' });
  if (!result.ok) return true;
  save();
  const popup = createFlowDialog('daily-loyalty-offer', uiCopy('Your daily login reward', 'Twoja nagroda za codzienne logowanie'),
    el('div', {}, note(uiCopy('Welcome back! Your reward for this Warsaw day is ready. Collect it here or later from Notifications. The reward is not granted until you collect it.', 'Dobrze Cię widzieć! Czeka nagroda za logowanie w nowym dniu czasu Warszawy. Odbierz ją tutaj albo później w Powiadomieniach. Nagroda trafi do zasobów dopiero po jej odebraniu.')),
      state.welcomeWorkers && state.welcomeWorkers.claimedDays.includes(warsawDayKey(Date.now())) && state.welcomeWorkers.granted > 0 ? note(uiCopy('Welcome support: log in on each of your first 7 days to receive one extra resident, up to 7 people beyond ordinary population growth. Free Town Hall capacity is required.', 'Powitalne wsparcie osady: logowanie w każdym z pierwszych 7 dni daje dodatkowego mieszkańca — nawet 7 osób ponad zwykły przyrost populacji. Potrzebujesz wolnego miejsca w limicie Ratusza.')) : null,
      el('p', { 'data-loyalty-reward': '' }, costText(offer.reward))));
  const close = () => { popup.close(); popup.remove(); };
  popup.querySelector('.flow-body').append(el('div', { class: 'flow-actions' },
    button(uiCopy('Collect reward', 'Odbierz nagrodę'), () => { const claimed = act(state, { type: 'claimLoyalty' }); if (!claimed.ok) { toast(claimed.message); return; } save(); close(); renderHUD(); }, { 'data-loyalty-claim': '' }),
    button(uiCopy('Later', 'Później'), close, { class: 'action secondary', 'data-loyalty-close': '' })));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal(); return true;
}
document.addEventListener('harborlight:charity-celebration', event => {
  if (event.detail?.simulated !== true || Commerce.runtimeCapabilities().environment === 'production') return;
  const popup = createFlowDialog('charity-celebration', uiCopy('Thank you for helping!', 'Dziękujemy za pomoc!'),
    note(uiCopy('The transfer has been simulated. Your island receives 20 happiness points and an illuminated Harbor for six hours. No real money has been transferred.', 'Przelew został zasymulowany. Twoja wyspa otrzymuje 20 punktów szczęścia i rozświetlenie Portu na sześć godzin. Nie przekazano prawdziwych pieniędzy.')));
  if (effectiveAnimationsEnabled()) {
    const burst = el('div', { class: 'celebration-fireworks', 'aria-hidden': 'true' });
    for (let i = 0; i < 3; i++) { const spray = el('span', { class: 'firework-burst', style: { '--burst-x': `${25+i*25}%`, '--burst-y': '50%', '--burst-delay': `${i*.12}s`, '--burst-color': '#f4d48d' } }); for (let ray = 0; ray < 12; ray++) spray.append(el('i', { style: { '--ray': ray } })); burst.append(spray); }
    popup.querySelector('.flow-body').append(burst);
  }
  const close = () => { popup.close(); popup.remove(); };
  popup.querySelector('.flow-body').append(button(uiCopy('Return to the island', 'Wróć na wyspę'), close));
  popup.addEventListener('cancel', event => { event.preventDefault(); close(); }); localize(popup); popup.showModal();
});
function refreshEngagementExperience() {
  if (tradeMutationBusy || shipMutationPreparing || uncertainShipPurchase) return;
  refreshInitialPremiumBonus();
  const offer = Engagement.engagementOfferStatus(state);
  const pending = state.engagementSchedule?.pending;
  if (offer.pending && offer.started && offer.choice === 'minigame' && pending?.runId) {
    const run = Object.values(state.expeditionRuns || {}).find(item => item.id === pending.runId);
    if (!run || !['active', 'decision'].includes(run.status)) {
      Engagement.completeEngagementOffer(state, { id: offer.id, choice: 'minigame' }); save();
    }
    return;
  }
  if (offer.blocked || !offer.pending || offer.started || expeditionSession() || dialog.open || tutorialCelebration || document.querySelector('.island-flow-dialog[open]') || document.getElementById('engagement-choice')) return;
  const noAds = Commerce.commerceStatus?.(state)?.noAds === true;
  const explanation = offer.kind === 'initial-ad'
    ? uiCopy('Watch an optional ad to receive extra building materials. You can skip it and keep playing. DEV uses a simulation; no real advertisement is shown.', 'Obejrzyj dobrowolną reklamę, aby otrzymać dodatkowe materiały do rozbudowy wyspy. Możesz ją pominąć i grać dalej. Na DEV zobaczysz symulację, bez prawdziwej reklamy.')
    : uiCopy('Choose a minigame to earn coins or collect building materials through a rewarded ad. Your next invitation is timed from completion.', 'Wybierz minigrę, aby zdobyć monety, albo reklamę z nagrodą materiałową do rozbudowy. Następne zaproszenie liczymy od zakończenia wybranej aktywności.');
  const popup = createFlowDialog('engagement-choice', offer.kind === 'initial-ad' ? 'Rewarded ad' : 'Choose an activity', note(explanation));
  const actions = el('div', { class: 'rewarded-ad-actions' }); popup.querySelector('.flow-body').append(actions);
  popup.dataset.engagementOffer = offer.id;
  const close = () => { popup.close(); popup.remove(); };
  if (offer.kind === 'choice') actions.append(button('Choose a minigame', () => { close(); openPanel('expeditions'); }, { 'data-engagement-minigame': '' }));
  actions.append(button(noAds ? 'Collect bonus without an ad' : 'Watch ad', () => {
    if (!noAds && !Commerce.runtimeCapabilities?.().simulatedAds) { showAdUnavailable(); return; }
    close();
    if (!Engagement.startEngagementOffer(state, offer.id, 'ad')) return;
    save();
    beginStandardReward('materials', {
      offerId: offer.id,
      onComplete: () => { Engagement.completeEngagementOffer(state, { id: offer.id, choice: 'ad' }); save(); renderHUD(); },
      onCancel: () => { Engagement.completeEngagementOffer(state, { id: offer.id, choice: 'ad' }); save(); renderHUD(); }
    });
  }, { 'data-engagement-ad': '' }));
  if (offer.kind === 'initial-ad') actions.append(button('Skip', () => { Engagement.completeEngagementOffer(state, { id: offer.id, choice: 'skip' }); save(); close(); }, { 'data-engagement-skip': '', class: 'action secondary' }));
  popup.addEventListener('cancel', event => { event.preventDefault(); if (offer.kind === 'initial-ad') { Engagement.completeEngagementOffer(state, { id: offer.id, choice: 'skip' }); save(); close(); } });
  localize(popup); popup.showModal();
}
function refreshInitialPremiumBonus() {
  const available = Commerce.commerceStatus?.(state)?.noAds === true && Engagement.engagementOfferStatus(state).initialBonusAvailable;
  let banner = document.querySelector('[data-initial-premium-bonus]');
  if (!available) { banner?.remove(); return; }
  if (!banner) {
    banner = button('Collect bonus without an ad', () => beginStandardReward('materials', { offerId: 'initial-premium-bonus', onComplete: () => { save(); renderHUD(); } }), { class: 'action initial-premium-bonus', 'data-initial-premium-bonus': '' });
    document.body.append(banner); localize(banner);
  }
  banner.hidden = Engagement.engagementOfferStatus(state).blocked || !!expeditionSession() || dialog.open || !!document.querySelector('.island-flow-dialog[open]');
}
function bindScheduledExpedition(run) {
  const offer = Engagement.engagementOfferStatus(state);
  if (run && offer.pending && offer.kind === 'choice' && !offer.started && Engagement.startEngagementOffer(state, offer.id, 'minigame')) {
    Engagement.bindEngagementRun(state, offer.id, run.id);
    save();
  }
}
function beginStandardReward(purpose, { offerId = null, onComplete = () => {}, onCancel = () => {} } = {}) {
  const caps = Commerce.runtimeCapabilities?.() || {};
  const noAds = Commerce.commerceStatus?.(state)?.noAds === true;
  if (!noAds && !caps.simulatedAds) { showAdUnavailable(); onCancel(); return; }
  const context = { ...caps, devSimulation: caps.simulatedAds === true };
  const start = act(state, { type: 'beginRewardedAd', purpose, offerId }, Date.now(), context);
  if (!start.ok) { toast(start.message); onCancel(); return; }
  save();
  const complete = receiptId => {
    const result = perform({ type: 'completeRewardedAd', nonce: start.nonce, receiptId }, { ...context, rewardedAdVerified: caps.simulatedAds === true });
    if (result) onComplete(); else onCancel();
  };
  const cancel = () => { act(state, { type: 'cancelRewardedAd', nonce: start.nonce }, Date.now(), context); save(); onCancel(); };
  if (noAds) complete(`premium-${Date.now()}-${start.nonce}`);
  else simulateRewardedAd({ title: purpose === 'blessing' ? uiCopy('Chapel blessing', 'Błogosławieństwo Kaplicy') : uiCopy('Material bonus', 'Premia materiałowa'), onComplete: complete, onCancel: cancel });
}
function recoverInterruptedStandardAd() {
  const interrupted = state.commerce?.ad;
  if (!interrupted) return;
  // A page reload cannot prove that an unfinished film was watched. Release
  // its reservation without a reward so later invitations do not get stuck.
  act(state, { type: 'cancelRewardedAd', nonce: interrupted.nonce }, Date.now(), simulationContext());
  save();
}
window.addEventListener('focus', settleForegroundTime);
window.addEventListener('blur', () => { foregroundInterruptions.clear(); settleForegroundTime(); });
document.addEventListener('visibilitychange', settleForegroundTime);

function refreshExpeditionPresence() {
  if (document.documentElement.dataset.gameStartup !== 'ready') return;
  const run = expeditionSession(); const status = run && Activities.expeditionRoundStatus?.(state, run);
  if (!status?.presenceRequired) { document.getElementById('expedition-presence')?.remove(); return; }
  let popup = document.getElementById('expedition-presence');
  if (!popup) {
    popup = createFlowDialog('expedition-presence', 'Are you still playing?', el('div', {}, note('Confirm your presence to continue. The round clock continues while this prompt is open. Extra seconds can be bought voluntarily before the deadline.'), el('p', { 'data-presence-countdown': '' }), button('I am here', () => { if (perform({ type: 'expeditionPresenceConfirm', runId: run.id })) { popup.close(); popup.remove(); } }, { 'data-presence-confirm': '' })));
    popup.addEventListener('cancel', event => event.preventDefault()); localize(popup); popup.showModal(); popup.querySelector('[data-presence-confirm]').focus();
  }
  popup.querySelector('[data-presence-countdown]').textContent = `Confirm in ${durationText(status.presenceRemaining)}`;
}
function meaningfulInput(event) {
  if (document.documentElement.dataset.gameStartup !== 'ready') return;
  if (document.hidden || !document.hasFocus() || event.type === 'keydown' && ['Shift','Control','Alt','Meta','Tab'].includes(event.key)) return;
  const now = Date.now(); if (now - lastInputAt < 250) return; lastInputAt = now;
  if (devAccount && devCloud.recordSessionActivity?.() === false) { finishDevSignout(); return; }
  settleActiveTick(); const result = act(state, { type: 'userActivity', visible: true, focused: true }); if (result.ok) save();
}
document.addEventListener('pointerdown', meaningfulInput, { capture: true, passive: true });
document.addEventListener('keydown', meaningfulInput, { capture: true });

if(Development.isDevelopment(state)){ developmentUI=createDevelopmentUI({getState:()=>state,onAction:performDevelopment,openPanel:id=>openPanel('building',id),language:language(),context:{...developmentPanelOptions().context,useExistingPanel:true}});layer.append(developmentUI.mapLayer);document.body.append(developmentUI.element);for(const [id,config]of Object.entries(DEVELOPMENT_BUILDINGS)){const marker=developmentUI.mapLayer.querySelector(`[data-v32-building="${id}"]`);marker.id=`hit-world-${id}`;} }
devCloudUiReady = true;
updateDevCloudStatus();
setDockCategory('administration');
mountDevelopmentSpeedControls();
renderHUD();
try {
  await Promise.all(startupVisuals);
  if (startupReplayCancelled) throw new Error('Startup cancelled.');
  if (!await window.harborlightStartup.reveal()) await new Promise(() => {});
} catch (error) {
  console.error(error);
  window.harborlightStartup.fail();
  await new Promise(() => {});
}
// Introductory dialogs use the browser's top layer. Open them only after the
// actual island is ready, so they cannot escape the startup visibility gate.
startupPreparing=false;
if (State.onboardingStatus(state).pending) await beginOnboarding();
else beginWorldExperience();
mountAdmin2TemporaryHeart();
renderHUD();
setInterval(() => {
  settleForegroundTime();
  settleActiveTick();
  renderHUD();
}, 1000);
setInterval(() => { settleActiveTick(); void save(true); }, 30000);
setInterval(() => { if(devCloud.local&&devAccount&&Development.isDevelopment(state)&&!State.onboardingStatus(state).pending&&!document.hidden&&document.hasFocus()&&!tradeMutationBusy)void refreshKingdomFromServer(); }, 60000);
window.addEventListener('pagehide', () => { foregroundInterruptions.clear(); settleActiveTick(); save(); if (devSync) void devSync.flush(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { foregroundInterruptions.clear(); settleActiveTick(); save(); if (devSync) void devSync.flush(); }
  else { refreshIdleSession(); if (devSync) void devSync.recover(); settleActiveTick(); save(); renderHUD(); }
});
window.addEventListener('online', () => { if (devSync) void devSync.recover(); });
window.addEventListener('focus', () => { if (devSync) void devSync.recover(); });
