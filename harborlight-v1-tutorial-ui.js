import { tutorialLessonText, registerTutorialCopy } from './harborlight-v1-v16-copy.js?v=frontend-v32-25';
import { GOODS_NAMES } from './harborlight-v1-development-copy.js?v=frontend-v32-25';

// Presentation is restored independently of the archived blocking policy.
// Existing lesson history, review positions and rewards remain in the save.
export { PRACTICAL_TUTORIAL_ENABLED } from './harborlight-v1-learning-policy.js?v=frontend-v32-25';

const MATERIALS = ['wood', 'stone', 'grain', 'food', 'planks'];
const MATERIAL_NAMES = { en: ['Wood', 'Stone', 'Grain', 'Food', 'Planks'], pl: ['Drewno', 'Kamień', 'Zboże', 'Żywność', 'Deski'] };
const pick = (language, en, pl) => language === 'pl' ? pl : en;
function node(tag, attributes = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    if (key === 'class') element.className = value;
    else if (key.startsWith('on')) element.addEventListener(key.slice(2), value);
    else if (value !== false && value != null) element.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children.flat()) if (child != null) element.append(child instanceof Node ? child : document.createTextNode(String(child)));
  return element;
}
const action = (label, callback, attributes = {}) => node('button', { type: 'button', class: 'tutorial-action', onclick: callback, ...attributes }, label);
const rowsFor = (options, includeSkipped = false) => {
  const rows = options.progression.tutorialRows(options.state);
  registerTutorialCopy(rows);
  return rows.filter(row => includeSkipped || !row.autoSkipped).map((row, index) => ({ ...row, displayIndex: index + 1 }));
};
const lessonCopy = (row, language) => row?.balanced ? { title: pick(language, row.title, row.titlePl || row.title), description: pick(language, row.description, row.descriptionPl || row.description) } : tutorialLessonText(row, language);
const substepCopy = (step, language) => ({ title: pick(language, step.title, step.titlePl || step.title), description: pick(language, step.description, step.descriptionPl || step.description) });
const substeps = (row, language) => row.substeps?.length ? node('ol', { class: 'tutorial-service-substeps', 'data-tutorial-service-substeps': row.id }, ...row.substeps.map(step => {
  const copy = substepCopy(step, language);
  return node('li', { 'data-tutorial-substep': step.id, 'data-completed': step.done ? 'true' : 'false', ...(row.currentSubstep?.id === step.id ? { 'aria-current': 'step' } : {}) }, `${step.done ? '✓ ' : ''}${copy.title}`);
})) : null;
const nextRow = rows => rows.find(row => row.canClaim || row.pendingDecision) || rows.find(row => !row.completed);
const fraction = (value, total, language) => pick(language, `Step ${value} of ${total}`, `Krok ${value} z ${total}`);
const pendingConstruction = (state, row) => row?.kind === 'condition' && row.route && (state.buildings?.[row.route]?.construction || state.buildings?.[row.route]?.premiumService);

/** Read-only lesson review. Its cursor is independent of earned rewards and
 * the practical course's current action; opening or navigating never acts on
 * the world. The caller persists the cursor after acknowledging onReviewUpdate.
 */
export function createTutorialReview(options) {
  const { language = 'en', onReviewUpdate = () => true, onReviewExit = () => true, onResumePractical, onClose } = options;
  const rows = rowsFor(options, true);
  let index = options.reviewFromStart === true ? 0 : Math.min(Math.max(0, options.reviewIndex || 0), Math.max(0, rows.length - 1));
  let busy = false, error = '';
  const root = node('div', { class: 'tutorial-v16 tutorial-v26-review', 'data-tutorial-panel': '', 'data-tutorial-instructions-review': '', 'data-i18n-ignore': '' });
  async function navigate(next) {
    if (busy || next < 0 || next >= rows.length || next === index) return;
    busy = true; error = ''; render();
    try {
      if (await onReviewUpdate(next) === false) throw new Error('tutorial-review-update-rejected');
      index = next;
    } catch {
      error = pick(language, 'The position could not be saved. Check your connection and try again.', 'Nie udało się zapisać miejsca w samouczku. Sprawdź połączenie i spróbuj ponownie.');
    } finally { busy = false; render(); }
  }
  async function exit() {
    if (busy) return;
    busy = true; error = ''; render();
    try {
      if (await onReviewExit(index) === false) throw new Error('tutorial-review-exit-rejected');
      onClose?.();
    } catch {
      error = pick(language, 'The position could not be saved. Check your connection and try again.', 'Nie udało się zapisać miejsca w samouczku. Sprawdź połączenie i spróbuj ponownie.');
    } finally { busy = false; render(); }
  }
  async function resumePractical() {
    if (busy || typeof onResumePractical !== 'function') return;
    busy = true; error = ''; render();
    try {
      if (await onResumePractical(index) === false) throw new Error('tutorial-practical-resume-rejected');
    } catch {
      error = pick(language, 'Practical lessons could not be resumed. Check your connection and try again.', 'Nie udało się wznowić praktycznych lekcji. Sprawdź połączenie i spróbuj ponownie.');
    } finally { busy = false; render(); }
  }
  function render() {
    const row = rows[index], copy = row ? lessonCopy(row, language) : null;
    root.dataset.tutorialReviewIndex = String(index);
    root.setAttribute('aria-busy', String(busy));
    const children = [
      node('div', { class: 'tutorial-v26-review-heading' }, node('strong', {}, pick(language, 'Practical lesson instructions', 'Instrukcje samouczka')), action('×', () => void exit(), { class: 'tutorial-action secondary tutorial-v26-review-exit', 'data-tutorial-review-exit': '', 'aria-label': pick(language, 'Close the practical lesson review', 'Zamknij przegląd samouczka'), disabled: busy })),
      node('p', { class: 'tutorial-v16-hint' }, pick(language, 'This is a review of the instructions. Your island keeps running; your progress and rewards stay unchanged.', 'Przeglądasz instrukcje. Czas na wyspie biegnie dalej, a postęp i odebrane nagrody pozostają bez zmian.')),
      copy ? node('section', { class: 'tutorial-v16-current', 'data-tutorial-review-lesson': row.id },
        node('span', { class: 'tutorial-v16-eyebrow' }, fraction(index + 1, rows.length, language)),
        node('h3', {}, copy.title), node('p', {}, copy.description),
        node('small', { class: 'tutorial-v16-hint', 'data-tutorial-review-status': '' }, row.autoSkipped ? pick(language, 'Completed independently before this lesson; no extra reward.', 'To zadanie wykonano samodzielnie przed lekcją, bez dodatkowej nagrody.') : row.completed ? pick(language, 'This lesson is already complete.', 'Ta lekcja jest już ukończona.') : pick(language, 'Reading this instruction does not complete the practical task.', 'Przeczytanie instrukcji nie zalicza zadania praktycznego.'))) : node('p', {}, pick(language, 'No lesson instructions are available.', 'Nie ma jeszcze instrukcji do wyświetlenia.')),
      error ? node('p', { class: 'tutorial-v18-storage-warning', role: 'alert', 'data-tutorial-review-error': '' }, error) : null,
      node('div', { class: 'tutorial-v16-footer tutorial-v26-review-navigation' },
        action(pick(language, '← Previous', '← Wstecz'), () => void navigate(index - 1), { class: 'tutorial-action secondary', 'data-tutorial-review-previous': '', disabled: busy || index === 0 }),
        action(index >= rows.length - 1 ? pick(language, 'Back to island', 'Wróć na wyspę') : pick(language, 'Next →', 'Dalej →'), () => void (index >= rows.length - 1 ? exit() : navigate(index + 1)), { 'data-tutorial-review-next': '', disabled: busy })),
      node('div', { class: 'tutorial-v16-footer' },
        action(pick(language, 'From the beginning', 'Od początku'), () => void navigate(0), { class: 'tutorial-action quiet', 'data-tutorial-review-restart': '', disabled: busy || index === 0 }),
        typeof onResumePractical === 'function' ? action(pick(language, 'Return to practical lessons', 'Wróć do praktycznych lekcji'), () => void resumePractical(), { class: 'tutorial-action secondary', 'data-tutorial-review-to-practical': '', disabled: busy }) : null)
    ];
    root.replaceChildren(...children.filter(child => child != null));
  }
  render();
  return root;
}

export function createTutorialPanel(options) {
  if (options.reviewFromStart === true || Number.isInteger(options.reviewIndex)) return createTutorialReview(options);
  const { state, progression, language = 'en', isBuildingRoute, onAction, onVisit, onClose, onPendingConstruction, onReviewFromStart } = options;
  const rows = rowsFor(options), status = progression.tutorialStatus(state), current = nextRow(rows);
  const root = node('div', { class: 'tutorial-v16', 'data-tutorial-panel': '', 'data-i18n-ignore': '' });
  const completed = status.visibleCompleted ?? rows.filter(row => row.completed).length;
  const progress = node('progress', { max: rows.length, value: completed, 'aria-label': pick(language, 'Tutorial progress', 'Postęp samouczka') });
  root.append(node('div', { class: 'tutorial-v16-progress' }, node('strong', {}, pick(language, `${completed} / ${rows.length} completed`, `Ukończono ${completed} / ${rows.length}`)), progress));
  if (rows.some(row => row.rewardBlocked)) root.append(node('p', { class: 'tutorial-v18-storage-warning', 'data-tutorial-storage-blocked': '' }, pick(language,
    'Spend stored materials before opening or doubling another tutorial chest. Building, production and other island actions remain available.',
    'Wydaj zgromadzone materiały, zanim otworzysz lub podwoisz kolejną skrzynię. Rozbudowa, produkcja i zarządzanie wyspą pozostają dostępne.')));
  if (current) {
    const copy = lessonCopy(current, language);
    const controls = node('div', { class: 'tutorial-v16-actions' });
    if (current.id === 'townhall-upgrade' && !status.buildingSuppliesClaimed && !current.completed) controls.append(action(pick(language, 'Collect building supplies', 'Odbierz materiały do budowy'), () => onAction({ type: 'prepareTutorialUpgrade' }), { 'data-tutorial-supplies': '' }));
    if (current.canClaim) controls.append(action(pick(language, current.balanced ? 'Receive reward' : 'Open reward chest', current.balanced ? 'Odbierz nagrodę' : 'Otwórz skrzynię z nagrodą'), () => onAction({ type: 'claimTutorial', taskId: current.id }), { 'data-tutorial-claim': current.id }));
    else if (current.pendingDecision) controls.append(action(pick(language, 'Confirm received reward', 'Potwierdź odebraną nagrodę'), () => onAction({ type: 'seeTutorialReward', taskId: current.id }), { 'data-tutorial-review': current.id }));
    else if (current.subject === 'finish-tutorial') controls.append(action(pick(language, 'Finish and fill the Warehouse', 'Zakończ i uzupełnij Magazyn'), () => onAction({ type: 'finishTutorial' }), { 'data-finish-tutorial': '', disabled: !current.settlement?.eligible }));
    else {
      const waiting = pendingConstruction(state, current) && onPendingConstruction;
      controls.append(action(waiting ? pick(language, 'Check upgrade progress', 'Sprawdź postęp rozbudowy') : isBuildingRoute?.(current.route) ? pick(language, 'Show the building on the map', 'Pokaż budynek na mapie') : pick(language, 'Show the next step', 'Pokaż następny krok'), () => waiting ? onPendingConstruction(current) : onVisit(current.route), { 'data-tutorial-visit': current.id, ...(waiting ? { 'data-tutorial-construction-status': current.route } : {}) }));
    }
    root.append(node('section', { class: 'tutorial-v16-current', 'data-tutorial-current': current.id },
      node('span', { class: 'tutorial-v16-eyebrow' }, fraction(current.displayIndex, rows.length, language)), node('h3', {}, copy.title), node('p', {}, copy.description), substeps(current, language),
      current.currentSubstep ? node('p', { 'data-tutorial-current-substep': current.currentSubstep.id }, substepCopy(current.currentSubstep, language).description) : null,
      node('p', { class: 'tutorial-v25-stage-hint', 'data-tutorial-stage-hint': '', hidden: true }),
      Number.isFinite(current.progressRequired) ? node('p', { class: 'tutorial-v16-reward', 'data-tutorial-assignment-progress': '' }, pick(language, `Assigned carriers: ${current.progressCurrent || 0} / ${current.progressRequired}`, `Przydzieleni tragarze: ${current.progressCurrent || 0} / ${current.progressRequired}`)) : null,
      node('p', { class: 'tutorial-v16-reward' }, current.balanced ? pick(language, current.rewardKind === 'supply' ? 'Reward: missing upgrade materials and a Coin bonus, delivered immediately.' : current.rewardKind === 'final' ? 'Final reward: free ordinary Warehouse capacity is filled, plus 500 Coins.' : current.rewardKind === 'road' ? 'Reward: 200 Coins and the missing Stone for the next path section.' : current.rewardKind === 'coins' ? 'Reward: 200 Coins.' : 'Reward: 100 Coins and up to 25 of each material that fits ordinary storage.', current.rewardKind === 'supply' ? 'Nagroda: brakujące materiały do kolejnej rozbudowy oraz monety, dostępne od razu.' : current.rewardKind === 'final' ? 'Nagroda końcowa: 500 monet i uzupełnienie wolnego miejsca w magazynie.' : current.rewardKind === 'road' ? 'Nagroda: 200 monet i brakujący kamień na następny odcinek ścieżki.' : current.rewardKind === 'coins' ? 'Nagroda: 200 monet.' : 'Nagroda: 100 monet i do 25 sztuk każdego materiału, o ile jest miejsce w magazynie.') : pick(language, 'Reward: a chest with 100–300 of each of the five materials.', 'Nagroda: skrzynia z 100–300 sztuk każdego z pięciu materiałów.')),
      current.settlement && !current.settlement.eligible ? node('p', { class: 'tutorial-v18-storage-warning', 'data-tutorial-settlement-blocked': '' }, pick(language, current.settlement.reason, current.settlement.reasonPl)) : null,
      controls, node('small', { class: 'tutorial-v16-hint' }, pick(language, 'Follow the highlighted control and complete the actual action. Reading alone never grants a reward.', 'Wykonaj wskazane strzałką działanie. Samo przeczytanie instrukcji nie przyznaje nagrody.')),
      current.kind === 'condition' ? node('small', { class: 'tutorial-v16-hint' }, pick(language, 'This step completes after the actual construction, delivery or production event. Your island keeps working.', 'Lekcja zakończy się automatycznie, gdy wskazana budowa, dostawa lub produkcja zostanie ukończona. W tym czasie możesz dalej zajmować się wyspą.')) : null));
  } else root.append(node('section', { class: 'tutorial-v16-current is-finished', 'data-tutorial-finished': '' }, node('span', { class: 'tutorial-v16-finished-mark', 'aria-hidden': 'true' }, '✓'), node('h3', {}, pick(language, 'Practical tutorial complete!', 'Samouczek ukończony!')), node('p', {}, pick(language, 'You know the basics. Now you decide how your island develops: expand the settlement, care for your residents and take on the next Lighthouse missions.', 'Znasz już podstawy. Teraz Ty wyznaczasz kierunek rozwoju wyspy — rozbudowuj osadę, dbaj o mieszkańców i realizuj kolejne misje Latarni.'))));
  const rewards = rows.filter(row => row.claimed && !!state.tutorial?.chests?.[row.id] && !row.shared && !row.skipped);
  if (rewards.length) root.append(node('section', { class: 'tutorial-v16-pending' }, node('h4', {}, pick(language, 'Received rewards to confirm', 'Odebrane nagrody do potwierdzenia')), ...rewards.map(row => action(pick(language, `Review: ${lessonCopy(row, language).title}`, `Sprawdź: ${lessonCopy(row, language).title}`), () => onAction({ type: 'seeTutorialReward', taskId: row.id }), { class: 'tutorial-action secondary', 'data-tutorial-review': row.id }))));
  root.append(node('details', { class: 'tutorial-v16-list' }, node('summary', {}, pick(language, `All ${rows.length} lessons`, `Wszystkie lekcje (${rows.length})`)), node('ol', {}, ...rows.map(row => node('li', { class: row.completed ? 'is-complete' : '', 'data-tutorial-list-item': row.id }, node('span', { 'aria-hidden': 'true' }, row.completed ? '✓' : String(row.displayIndex)), node('span', {}, lessonCopy(row, language).title))))));
  root.append(node('div', { class: 'tutorial-v16-footer' },
    action(pick(language, 'Back to island', 'Wróć na wyspę'), onClose, { class: 'tutorial-action secondary', 'data-tutorial-later': '' }),
    typeof onReviewFromStart === 'function' ? action(pick(language, 'Review from the beginning', 'Przejrzyj od początku'), () => onReviewFromStart(), { class: 'tutorial-action quiet', 'data-tutorial-review-from-start': '' }) : null,
    status.autoOpenDisabled && !status.finished ? action(pick(language, 'Resume automatic tutorial', 'Wznów samouczek przy wejściu'), () => onAction({ type: 'resumeTutorial' }), { class: 'tutorial-action quiet', 'data-tutorial-resume': '' }) : !status.finished ? action(pick(language, 'Stop showing automatically', 'Nie pokazuj automatycznie'), () => { if (onAction({ type: 'dismissTutorial' }) !== false) onClose?.(); }, { class: 'tutorial-action quiet', 'data-tutorial-dismiss': '' }) : null));
  root.append(node('small', { class: 'tutorial-v16-hint' }, pick(language, 'Actions completed independently before their lesson are removed without a reward. Return using ? → Resume practical tutorial.', 'Jeśli wykonasz zadanie przed jego lekcją, pominiemy ten krok samouczka. Nie dostaniesz za niego dodatkowej nagrody. Do pozostałych lekcji wrócisz przez ? → Wznów samouczek.')));
  return root;
}

export function createTutorialGuide(options) {
  const { state, progression, language = 'en', isBuildingRoute, onAction, onVisit, onPendingConstruction, onReviewFromStart } = options;
  const status = progression.tutorialStatus(state);
  const rows = rowsFor(options), storageBlocked = rows.some(row => row.rewardBlocked);
  if (status.autoOpenDisabled || status.finished && !storageBlocked) return null;
  const current = nextRow(rows) || rows.find(row => row.rewardBlocked);
  if (!current) return null;
  const copy = lessonCopy(current, language);
  return node('aside', { class: 'tutorial-v16-guide', 'data-tutorial-guide': current.id, 'data-tutorial-target': current.completed ? '' : current.guideSelector || '', 'data-i18n-ignore': '', 'aria-label': pick(language, 'Current tutorial step', 'Aktualny krok samouczka') },
    node('div', { class: 'tutorial-v16-guide-copy' }, node('small', {}, fraction(current.displayIndex, rows.length, language)), node('strong', {}, current.currentSubstep ? substepCopy(current.currentSubstep, language).title : copy.title),
      current.currentSubstep ? node('small', { 'data-tutorial-current-substep': current.currentSubstep.id }, substepCopy(current.currentSubstep, language).description) : null,
      Number.isFinite(current.progressRequired) ? node('small', { 'data-tutorial-assignment-progress': '' }, pick(language, `Assigned carriers: ${current.progressCurrent || 0} / ${current.progressRequired}`, `Przydzieleni tragarze: ${current.progressCurrent || 0} / ${current.progressRequired}`)) : null, node('p', { class: 'tutorial-v25-stage-hint', 'data-tutorial-stage-hint': '', hidden: true })),
    storageBlocked ? node('small', { class: 'tutorial-v18-storage-warning', 'data-tutorial-storage-blocked': '' }, pick(language, 'Chests are waiting: spend the excess materials. Island actions remain available.', 'Skrzynie czekają: wydaj nadmiar materiałów. Działania wyspy pozostają dostępne.')) : null,
    node('div', { class: 'tutorial-v16-guide-actions' },
      current.id === 'townhall-upgrade' && !status.buildingSuppliesClaimed && !current.completed ? action(pick(language, 'Collect building supplies', 'Odbierz materiały do budowy'), () => onAction({ type: 'prepareTutorialUpgrade' }), { 'data-tutorial-supplies': '' }) : null,
      current.canClaim ? action(pick(language, current.balanced ? 'Receive reward' : 'Open chest', current.balanced ? 'Odbierz nagrodę' : 'Otwórz skrzynię'), () => onAction({ type: 'claimTutorial', taskId: current.id }), { 'data-tutorial-claim': current.id }) : current.pendingDecision ? action(pick(language, 'Confirm reward', 'Potwierdź nagrodę'), () => onAction({ type: 'seeTutorialReward', taskId: current.id }), { 'data-tutorial-review': current.id }) : current.subject === 'finish-tutorial' ? action(pick(language, 'Finish tutorial', 'Zakończ samouczek'), () => onVisit('tutorial'), { 'data-tutorial-go': current.id }) : action(pendingConstruction(state, current) && onPendingConstruction ? pick(language, 'Check upgrade progress', 'Sprawdź postęp rozbudowy') : isBuildingRoute?.(current.route) ? pick(language, 'Find the building', 'Znajdź budynek') : pick(language, 'Show the next step', 'Pokaż następny krok'), () => pendingConstruction(state, current) && onPendingConstruction ? onPendingConstruction(current) : onVisit(current.route), { 'data-tutorial-go': current.id, ...(pendingConstruction(state, current) && onPendingConstruction ? { 'data-tutorial-construction-status': current.route } : {}) }),
      action(pick(language, 'Tutorial', 'Samouczek'), () => onVisit('tutorial'), { class: 'tutorial-action secondary', 'data-tutorial-return': '' }),
      typeof onReviewFromStart === 'function' ? action(pick(language, 'Review from the beginning', 'Przejrzyj od początku'), () => onReviewFromStart(), { class: 'tutorial-action quiet', 'data-tutorial-review-from-start': '' }) : null));
}

function chestPicture() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 160 120'); svg.setAttribute('aria-hidden', 'true'); svg.classList.add('tutorial-chest-picture');
  svg.innerHTML = '<ellipse cx="80" cy="105" rx="58" ry="9" fill="#031923" opacity=".5"/><path d="M26 50Q26 20 80 20T134 50V96H26Z" fill="#94622c" stroke="#efcb83" stroke-width="3"/><path d="M27 51H133V96H27Z" fill="#b1803d"/><path d="M25 50H135V62H25Z" fill="#edc97c"/><path d="M45 27V96M115 27V96" stroke="#dfb86a" stroke-width="10"/><path d="M70 51H90V76H70Z" fill="#f8db94" stroke="#795826" stroke-width="2"/><circle cx="80" cy="61" r="4" fill="#543b22"/><path d="M80 63V70" stroke="#543b22" stroke-width="3"/><path d="M51 7L55 16M80 1V12M109 7L105 16" stroke="#ffe6a0" stroke-width="4" stroke-linecap="round"/>';
  return svg;
}
let fanfareContext = null;
function fanfare(enabled) {
  if (!enabled) return;
  const userGesture = globalThis.navigator?.userActivation?.isActive === true;
  const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Context) return;
  try {
    // Unlock once during a real action. Later automatic milestones, such as
    // an arriving delivery, can use the already running context too.
    if (!fanfareContext || fanfareContext.state === 'closed') {
      if (!userGesture) return;
      fanfareContext = new Context();
    }
    const context = fanfareContext;
    if (context.state === 'suspended') {
      if (!userGesture) return;
      context.resume().catch(() => {});
    }
    for (const [index, frequency] of [523.25, 659.25, 783.99, 1046.5].entries()) {
      const tone = context.createOscillator(), volume = context.createGain(), at = context.currentTime + index * .14;
      tone.type = 'triangle'; tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0, at); volume.gain.linearRampToValueAtTime(.07, at + .015); volume.gain.exponentialRampToValueAtTime(.001, at + .28);
      tone.connect(volume); volume.connect(context.destination); tone.start(at); tone.stop(at + .3);
      tone.onended = () => { tone.disconnect(); volume.disconnect(); };
    }
  } catch { /* Sound remains optional when the browser denies audio. */ }
}

export function showTutorialAchievement({ achievement, row, language = 'en', onShare, onSkip, onClose, animations = true, sound = true }) {
  const id = achievement.lessonId || achievement.id || row?.id;
  const previousFocus = document.activeElement;
  const copy = row ? lessonCopy(row, language) : { title: achievement.title };
  const balanced = row?.balanced === true;
  const finalLesson = row?.subject === 'finish-tutorial';
  const reward = achievement.reward || row?.reward || {};
  const rewardMaterials = ['coins', ...Object.keys(reward).filter(id => id !== 'coins')]
    .filter(id => Number.isFinite(reward[id]) && reward[id] > 0);
  const rewardName = id => id === 'coins' ? pick(language, 'Coins', 'Monety')
    : id === 'food' ? pick(language, 'Food', 'Żywność')
    : language === 'pl' ? GOODS_NAMES[id] || MATERIAL_NAMES.pl[MATERIALS.indexOf(id)] || id
    : id.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, letter => letter.toUpperCase());
  const popup = node('dialog', { class: 'tutorial-v16-celebration', 'data-tutorial-achievement': id, 'data-i18n-ignore': '', 'aria-labelledby': 'tutorial-success-title' });
  const animated = animations && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (animated) {
    const confetti = node('div', { class: 'tutorial-v16-confetti', 'aria-hidden': 'true' });
    for (let index = 0; index < 24; index++) { const ray = node('i'); ray.style.setProperty('--i', index); confetti.append(ray); }
    popup.append(confetti);
  }
  const content = node('div', { class: 'tutorial-v16-celebration-content' },
    node('p', { class: 'tutorial-v16-eyebrow' }, pick(language, 'Lesson complete', 'Lekcja ukończona')), node('h2', { id: 'tutorial-success-title' }, finalLesson ? pick(language, 'Practical tutorial complete!', 'Samouczek ukończony!') : pick(language, 'Well done!', 'Brawo!')), node('p', { class: 'tutorial-success-lesson' }, copy.title), balanced ? node('span', { class: 'tutorial-v16-finished-mark', 'aria-hidden': 'true' }, '✓') : chestPicture(),
    node('strong', { class: 'tutorial-success-received' }, pick(language, 'Your reward is already yours', 'Nagroda jest już Twoja')),
    node('div', { class: 'tutorial-chest-materials' }, ...rewardMaterials.map(material => node('div', { 'data-tutorial-reward-material': material }, node('span', {}, rewardName(material)), node('strong', { 'data-tutorial-reward-quantity': material }, reward[material])))),
    node('p', { class: 'tutorial-double-description' }, balanced ? pick(language, 'The reward has been added to your resources. Select “Continue” to move to the next lesson.', 'Nagroda została dodana do Twoich zasobów. Kliknij „Dalej”, aby przejść do kolejnej lekcji.') : pick(language, 'Share your success to receive exactly the same resources once more.', 'Pochwal się sukcesem i odbierz dokładnie te same zasoby jeszcze raz.')),
    finalLesson ? node('p', { class: 'tutorial-complete-description', 'data-tutorial-completion-message': '' }, pick(language, 'You know the basics. Now you decide how your island develops: expand the settlement, care for your residents and take on the next Lighthouse missions.', 'Znasz już podstawy. Teraz Ty wyznaczasz kierunek rozwoju wyspy — rozbudowuj osadę, dbaj o mieszkańców i realizuj kolejne misje Latarni.')) : null);
  let disposed = false, busy = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    if (popup.open) popup.close(); popup.remove();
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  }
  function finish(callback) {
    if (busy || disposed) return;
    busy = true;
    try { if (callback?.(achievement) !== false) dispose(); }
    finally { busy = false; }
  }
  const share = action(pick(language, 'Share on Facebook · chest ×2', 'Udostępnij na Facebooku · skrzynia ×2'), () => finish(onShare), { 'data-tutorial-share': id, disabled: row?.canShare === false });
  if (balanced) {
    const next = action(pick(language, 'Continue →', 'Dalej →'), () => finish(onSkip), { 'data-tutorial-skip': id });
    content.append(node('div', { class: 'tutorial-v16-actions' }, next));
    popup.append(content); popup.addEventListener('cancel', event => { event.preventDefault(); finish(onSkip); });
    document.body.append(popup); popup.showModal(); next.focus(); fanfare(sound !== false);
    return { element: popup, dispose };
  }
  content.append(node('div', { class: 'tutorial-v16-actions' }, share,
    action(pick(language, 'Skip sharing', 'Pomiń udostępnianie'), () => finish(onSkip), { class: 'tutorial-action secondary', 'data-tutorial-skip': id })),
    node('small', { class: 'tutorial-v16-hint' }, row?.canShare === false ? pick(language, 'Spend stored materials before doubling another chest. Your existing reward remains available.', 'Wydaj zgromadzone materiały przed podwojeniem skrzyni. Odebrana nagroda pozostaje dostępna.') : pick(language, 'You choose and approve sharing yourself. Nothing is published automatically.', 'Samodzielnie wybierasz i zatwierdzasz udostępnienie. Nic nie publikuje się automatycznie.')),
    action(pick(language, 'Decide later', 'Zdecyduję później'), () => { dispose(); onClose?.(achievement); }, { class: 'tutorial-action quiet', 'data-tutorial-reward-later': id }));
  popup.append(content);
  popup.addEventListener('cancel', event => { event.preventDefault(); dispose(); onClose?.(achievement); });
  document.body.append(popup); popup.showModal(); share.focus();
  fanfare(sound !== false);
  if (globalThis.matchMedia?.('(pointer: coarse)').matches && typeof navigator.vibrate === 'function') { try { navigator.vibrate([65, 45, 110]); } catch {} }
  return { element: popup, dispose };
}
