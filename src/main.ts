import { Chamber } from './chamber';
import { defaults, difficulties, modes, races, readSave, saveCharacter, skillName, clearGiftDraft, readGiftDraft, writeGiftDraft } from './character';
import type { Creation } from './character';
import { OpeningSequence } from './opening';
import { Conversation, reactionForGifts } from './dialogue/conversation';
import type { OpeningState } from './opening';
import { LibraryView } from './skills/library-view';
import { SkillSelection } from './skills/selection';
import './style.css';

const ui = document.querySelector<HTMLDivElement>('#interface')!;
const canvas = document.querySelector<HTMLCanvasElement>('#world')!;
const opening = new OpeningSequence();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const sigil = '<span class="sigil" aria-hidden="true"><span>✦</span></span>';
const arrow = '<span class="arrow" aria-hidden="true"></span>';
let character: Creation = { ...defaults };
let saved = readSave();
let draft = readGiftDraft();
let library: LibraryView | undefined;
let selection = new SkillSelection();
let confirmingGifts = false;
let chamber: Chamber;
let openingAssets: Promise<boolean>;
let conversation: Conversation | undefined;
let finishReveal: (() => void) | undefined;

function button(action: string, label: string, type = 'secondary') {
  return `<button type="button" class="${type}" data-action="${action}">${label}</button>`;
}

function badge(label: string) {
  return `<div class="badge">${sigil}<span>${label}</span></div>`;
}

function focusHeading() {
  ui.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
}

function title() {
  chamber.setView('title');
  ui.innerHTML = `
    <main class="title-screen screen">
      <header class="topline">${badge('Aeloria’s Celestial Sanctuary')}<span class="edition">CHAPTER I <i></i> THE AFTERLIFE</span></header>
      <div class="title-content">
        <div class="title-crest" aria-hidden="true"><span>✧</span><b>✦</b><span>✧</span></div>
        <h1 tabindex="-1">Astral <em>Vow</em></h1>
        <div class="eyebrow title-kicker">A Life Beyond Earth</div>
        <p>When your life on Earth ends, Aeloria, the Goddess of Love and Rebirth, offers you a choice. Who will you become in your next life?</p>
        <div class="title-actions">
          ${draft ? button('resume-gifts', 'Continue Character Creation ' + arrow, 'primary') : ''}
          ${saved ? button('continue', 'Continue ' + arrow, 'primary') + button('new', 'New Journey', 'quiet') : button('new', 'Begin Reincarnation ' + arrow, 'primary')}
        </div>
      </div>
      <footer class="title-footer"><span>✧ &nbsp; PHASE ONE</span><span>REINCARNATION CHAMBER &nbsp; / &nbsp; UPDATE 1.4.2</span></footer>
    </main>`;
  focusHeading();
}

function death(error = false) {
  chamber.setView('black');
  ui.innerHTML = `<main class="death screen">
    <div class="death-content">
      <h1 tabindex="-1">You Died</h1>
      <button type="button" class="death-start" data-action="awaken" ${error ? '' : 'hidden'}>Start Your New Life</button>
      ${error ? '<p role="alert">The opening assets could not load. Select Start Your New Life to try again.</p>' : ''}
    </div>
  </main>`;
  const start = ui.querySelector<HTMLButtonElement>('.death-start')!;
  if (!error) window.setTimeout(() => { if (start.isConnected) start.hidden = false; }, 2000);
  focusHeading();
}

function loadOpeningAssets() {
  return chamber.loadOpeningAssets().then(() => true, error => {
    console.error('Could not load the opening assets', error);
    return false;
  });
}

async function awaken() {
  if (!opening.advance('transition')) return;
  ui.querySelector('main')?.classList.add('departing');
  ui.querySelector<HTMLButtonElement>('.death-start')!.disabled = true;
  const [loaded] = await Promise.all([
    openingAssets,
    new Promise(resolve => window.setTimeout(resolve, reducedMotion.matches ? 0 : 700)),
  ]);
  if (!loaded) {
    opening.advance('death');
    openingAssets = loadOpeningAssets();
    death(true);
    return;
  }
  opening.advance('awakening');
  chamber.setView('awakening');
  ui.innerHTML = '<main class="soul-awakening screen" aria-label="Soul awakening"></main>';
  window.setTimeout(() => go('introduction'), reducedMotion.matches ? 100 : 1150);
}

function dialogue() {
  if (!conversation) return;
  const { line, node, last } = conversation;
  const inBody = opening.state === 'farewell';
  const responses = last ? node.choices : undefined;
  const text = line.text;
  chamber.setView(inBody ? 'farewell' : 'soul');
  chamber.speak(line, node.scene);
  ui.innerHTML = `
    <main class="dialogue soul-dialogue screen" data-scene="${node.scene}">
      ${inBody ? '' : '<div class="soul-controls"><span><kbd>DRAG</kbd> Orbit</span><span><kbd>SCROLL</kbd> Zoom</span></div>'}
      <section class="dialogue-box" aria-label="Conversation">
        <header class="dialogue-heading">
          <h1 class="speaker" tabindex="-1">Aeloria</h1>
          ${inBody ? '' : button('skip-dialogue', 'Skip Dialogue', 'quiet')}
        </header>
        <p class="spoken-line"><span class="sr-only">${text}</span><span data-reveal aria-hidden="true"></span></p>
        <div class="actions">
          ${button('line', 'Reveal line', 'quiet')}
          ${responses ? `<div class="response" hidden>
            ${responses.length > 1 ? '<span class="eyebrow">Your response</span>' : ''}
            <div class="response-choices">${responses.map((choice, index) =>
              button(`response-${index}`, choice.label, responses.length > 1 ? 'secondary' : 'primary')).join('')}</div>
          </div>` : ''}
        </div>
      </section>
    </main>`;
  const spoken = ui.querySelector<HTMLElement>('[data-reveal]')!;
  const advance = ui.querySelector<HTMLButtonElement>('button[data-action="line"]')!;
  let frame = 0;
  finishReveal = () => {
    cancelAnimationFrame(frame);
    finishReveal = undefined;
    spoken.textContent = text;
    if (responses) {
      const active = document.activeElement === advance;
      advance.hidden = true;
      const response = ui.querySelector<HTMLElement>('.response')!;
      response.hidden = false;
      if (active) response.querySelector('button')?.focus();
    } else {
      advance.textContent = 'Continue';
    }
  };
  if (reducedMotion.matches) finishReveal();
  else {
    const start = performance.now();
    const reveal = (now: number) => {
      const count = Math.floor((now - start) / 17);
      if (count >= text.length) finishReveal?.();
      else {
        spoken.textContent = text.slice(0, count);
        frame = requestAnimationFrame(reveal);
      }
    };
    frame = requestAnimationFrame(reveal);
  }
  focusHeading();
}

type Option = { id: string; icon: string; name: string; description: string };
function choices(field: keyof Creation, label: string, options: readonly Option[]) {
  return `<fieldset class="choices" aria-label="${label}">${options.map(option => `
    <label class="choice">
      <input type="radio" name="${field}" value="${option.id}" ${character[field] === option.id ? 'checked' : ''}>
      <span class="choice-icon" aria-hidden="true">${option.icon}</span>
      <span><strong>${option.name}</strong><small>${option.description}</small></span>
      <span class="choice-mark" aria-hidden="true"></span>
    </label>`).join('')}</fieldset>`;
}

const abilitySteps = ['mode'] as const;
const bodySteps = ['identity', 'race', 'difficulty', 'character-confirmation'] as const;
const panels = {
  mode: { tab: 'Origin', title: 'Choose your reincarnation', description: 'Decide what you remember when you wake in your next life.' },
  identity: { tab: 'Identity', title: 'Who will you be?', description: 'Give your new self a name and choose a teenage starting age.' },
  race: { tab: 'Race', title: 'Choose your race', description: 'Choose the form you will take in your next life.' },
  difficulty: { tab: 'Difficulty', title: 'Choose a death difficulty', description: 'Set the intended consequences of death for your future journey.' },
  'character-confirmation': { tab: 'Confirm', title: 'Confirm your appearance', description: 'Review your choices before saving your character.' },
} as const;

type PanelState = keyof typeof panels;
function isPanel(state: OpeningState): state is PanelState { return Object.hasOwn(panels, state); }
function isAbility(state: PanelState) { return abilitySteps.some(step => step === state); }

const nameOf = (options: readonly Option[], id: string) => options.find(option => option.id === id)?.name ?? '';

function summary() {
  const values = [
    ['Name', '', 'character-name'], ['Starting age', String(character.age)], ['Reincarnation', nameOf(modes, character.mode)],
    ['Race', nameOf(races, character.race)], ['Starting gifts', character.skillIds.map(skillName).join(', ')], ['Death difficulty', nameOf(difficulties, character.difficulty)],
  ];
  return `<dl class="summary">${values.map(([label, value, id]) => `<div><dt>${label}</dt><dd ${id ? 'data-character-name' : ''}>${value}</dd></div>`).join('')}</dl>`;
}

function content(state: PanelState) {
  switch (state) {
    case 'mode': return choices('mode', 'Reincarnation mode', modes);
    case 'identity': return `<div class="identity">
      <label>Character name<input name="name" autocomplete="off" maxlength="32" required placeholder="Enter a name"></label>
      <label>Starting age<select name="age">${Array.from({ length: 7 }, (_, index) => {
        const age = index + 13;
        return `<option ${character.age === age ? 'selected' : ''}>${age}</option>`;
      }).join('')}</select></label>
    </div>`;
    case 'race': return choices('race', 'Race', races);
    case 'difficulty': return choices('difficulty', 'Death difficulty', difficulties);
    case 'character-confirmation': return summary();
  }
}

function fillSummaryName() {
  const name = ui.querySelector<HTMLElement>('[data-character-name]');
  if (name) name.textContent = character.name;
}

function form(state: PanelState) {
  const ability = isAbility(state);
  if (ability) chamber.setView('selection');
  else chamber.preview(character.race);
  const steps: readonly PanelState[] = ability ? abilitySteps : bodySteps;
  const index = steps.indexOf(state);
  const panel = panels[state];
  const submit = state === 'character-confirmation' ? 'Confirm Appearance & Save' : 'Continue';

  ui.innerHTML = `
    <main class="creation screen ${ability ? 'ability-selection' : 'body-creation'}">
      <section class="creation-panel">
        ${badge(ability ? 'Reincarnation Gifts' : 'Character Creation')}
        <ol class="steps" aria-label="${ability ? 'Ability selection progress' : 'Character creation progress'}">${steps.map((item, i) =>
          `<li ${i === index ? 'aria-current="step"' : ''} class="${i < index ? 'done' : ''}"><span>${i + 1}</span>${panels[item].tab}</li>`).join('')}</ol>
        <form>
          <h1 tabindex="-1">${panel.title}</h1>
          <p>${panel.description}${state === 'character-confirmation' && saved ? ' Saving will replace your current character.' : ''}</p>
          ${content(state)}
          <div role="alert" class="error"></div>
          <div class="actions">${index > 0 ? button('back', '← Back', 'quiet') : ''}<button type="submit" class="primary">${submit} ${arrow}</button></div>
        </form>
      </section>
      ${ability ? '' : `<div class="preview-controls" aria-label="Character preview">
        ${button('rotate-left', 'Rotate left', 'quiet')}${button('rotate-right', 'Rotate right', 'quiet')}
      </div>`}
    </main>`;
  const input = ui.querySelector<HTMLInputElement>('input[name="name"]');
  if (input) input.value = character.name;
  fillSummaryName();
  focusHeading();
}

function complete() {
  chamber.preview(character.race);
  ui.innerHTML = `
    <main class="creation body-creation screen">
      <section class="creation-panel complete">
        ${badge('Aeloria’s Celestial Sanctuary')}
        <div class="eyebrow">✧ &nbsp; PHASE ONE COMPLETE</div>
        <h1 tabindex="-1">Reincarnation is ready.</h1>
        <p>Your character is saved in this browser.</p>
        ${summary()}
        <div class="actions">${button('title', 'Return to Title', 'primary')}</div>
      </section>
    </main>`;
  fillSummaryName();
  focusHeading();
}

function go(next: OpeningState) {
  if (!opening.advance(next)) return;
  finishReveal?.();
  conversation = undefined;
  if (next === 'skills') {
    chamber.setView('selection');
    if (library) library.review(false);
    else library = new LibraryView(ui, chamber, selection, {
      back: () => {
        library?.close(false, () => {
          library = undefined;
          go('mode');
        });
      },
      review: () => go('skill-confirmation'),
      cancel: () => go('skills'),
      confirm: ids => {
        if (confirmingGifts || opening.state !== 'skill-confirmation') return;
        try {
          writeGiftDraft(character.mode, ids);
        } catch {
          library?.error('Could not save your gifts. Check whether browser storage is available.');
          return;
        }
        character.skillIds = ids;
        draft = { mode: character.mode, skillIds: ids };
        confirmingGifts = true;
        library?.close(true, () => {
          library = undefined;
          confirmingGifts = false;
          go('appearance-dialogue');
        });
      },
    });
  } else if (next === 'skill-confirmation') library?.review(true);
  else if (isPanel(next)) form(next);
  else if (next === 'introduction' || next === 'appearance-dialogue' || next === 'farewell') {
    const node = next === 'introduction' ? 'awakening' : next === 'farewell' ? 'new-form' : 'review';
    conversation = new Conversation(node, reactionForGifts(character.skillIds));
    dialogue();
  } else if (next === 'manifestation') {
    ui.innerHTML = '<main class="manifesting screen" aria-label="Your new form is appearing"></main>';
    chamber.manifest(character.race, () => go('identity'));
  } else if (next === 'reincarnating') {
    chamber.setView('reincarnating');
    ui.innerHTML = '<main class="reincarnating screen" aria-label="Crossing the reincarnation portal"></main>';
    window.setTimeout(() => go('ready'), reducedMotion.matches ? 0 : 1150);
  } else if (next === 'death') death();
  else if (next === 'ready') complete();
  else if (next === 'title') title();
}

function continueDialogue(choice?: number) {
  if (!conversation || finishReveal) return;
  const finish = conversation.advance(choice);
  if (finish === 'skills') go('mode');
  else if (finish === 'appearance') go('manifestation');
  else if (finish === 'reincarnation') go('reincarnating');
  else dialogue();
}

const back: Partial<Record<PanelState, PanelState>> = {
  race: 'identity', difficulty: 'race', 'character-confirmation': 'difficulty',
};
const forward: Partial<Record<PanelState, OpeningState>> = {
  mode: 'skills',
  identity: 'race', race: 'difficulty', difficulty: 'character-confirmation',
};

function launch() {
  ui.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const control = event.target.closest<HTMLButtonElement>('button');
    if (control && event.detail > 1) { event.preventDefault(); return; }
    const action = control?.dataset.action;
    if (!action) return;
    if (action.startsWith('response-')) {
      continueDialogue(Number(action.slice('response-'.length)));
      return;
    }
    const state = opening.state;
    switch (action) {
      case 'title': go('title'); break;
      case 'new':
        if (state === 'title') {
          clearGiftDraft();
          draft = undefined;
          character = { ...defaults };
          selection = new SkillSelection();
          go('death');
        }
        break;
      case 'continue':
        if (state === 'title' && saved) { character = { ...saved.character }; go('ready'); }
        break;
      case 'resume-gifts':
        if (state === 'title' && draft) {
          const checkpoint = draft;
          void openingAssets.then(loaded => {
            if (!loaded || opening.state !== 'title') return;
            character = { ...defaults, ...checkpoint };
            go('appearance-dialogue');
          });
        }
        break;
      case 'awaken': void awaken(); break;
      case 'skip-dialogue':
        if (state === 'introduction') go('mode');
        else if (state === 'appearance-dialogue') go('manifestation');
        break;
      case 'line':
        if (finishReveal) finishReveal();
        else continueDialogue();
        break;
      case 'back': {
        const prior = isPanel(state) && back[state];
        if (prior) go(prior);
        break;
      }
      case 'rotate-left': chamber.rotatePreview(-Math.PI / 6); break;
      case 'rotate-right': chamber.rotatePreview(Math.PI / 6); break;
    }
  });
  ui.addEventListener('input', event => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.name === 'name') {
      character.name = target.value;
      target.setCustomValidity('');
    }
  });
  ui.addEventListener('change', event => {
    const target = event.target;
    if (target instanceof HTMLSelectElement && target.name === 'age') character.age = Number(target.value);
    if (!(target instanceof HTMLInputElement) || target.type !== 'radio' || !target.checked) return;
    switch (target.name) {
      case 'mode': character.mode = target.value as Creation['mode']; break;
      case 'race':
        character.race = target.value as Creation['race'];
        chamber.preview(character.race);
        break;
      case 'difficulty': character.difficulty = target.value as Creation['difficulty']; break;
    }
  });
  ui.addEventListener('submit', event => {
    event.preventDefault();
    const state = opening.state;
    if (!isPanel(state) || event.target !== ui.querySelector('form')) return;
    if (state === 'identity') {
      const input = ui.querySelector<HTMLInputElement>('input[name="name"]')!;
      character.name = input.value.trim();
      if (!character.name) {
        input.setCustomValidity('Enter a character name.');
        input.reportValidity();
        return;
      }
    }
    const next = forward[state];
    if (next) { go(next); return; }
    if (state !== 'character-confirmation') return;
    try {
      saved = saveCharacter(character);
      draft = undefined;
      go('farewell');
    } catch {
      ui.querySelector('.error')!.textContent = 'The character could not be saved. Check that this browser allows site storage and try again.';
    }
  });
  title();
}

try {
  chamber = new Chamber(canvas);
  openingAssets = loadOpeningAssets();
  launch();
} catch (error) {
  console.error(error);
  ui.innerHTML = '<main class="intro screen"><div class="intro-copy"><h1>Could not open the chamber</h1><p>Try a browser with WebGL 2 and graphics acceleration enabled.</p></div></main>';
}
