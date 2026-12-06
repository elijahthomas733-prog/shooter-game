import type { Chamber } from '../chamber';
import { categories, rankColors, searchSkills, skillById, type Skill } from './catalog';
import { drawPlaceholder, loadIllustration } from './artwork';
import { selectionProblem, type SkillSelection } from './selection';

type Actions = { back(): void; review(): void; cancel(): void; confirm(ids: string[]): void };

export class LibraryView {
  private readonly root = document.createElement('main');
  private readonly stage: HTMLElement;
  private readonly narrow = matchMedia('(max-width: 700px)');
  private page = 0;
  private active?: Skill;
  private list: Skill[] = [];
  private visible: Skill[] = [];
  private pointer?: { x: number; y: number; id: number; moved: boolean };
  private reviewing = false;
  private closed = false;

  constructor(container: HTMLElement, private readonly chamber: Chamber, private readonly selection: SkillSelection,
    private readonly actions: Actions) {
    this.root.className = 'library screen';
    this.root.innerHTML = `
      <header class="library-head">
        <div><p class="eyebrow">Aeloria · Divine Gifts</p><h1 tabindex="-1">The Library of Souls</h1>
        <p>Choose one Divine blessing or up to three other gifts.</p></div>
        <button type="button" class="quiet" data-library="back">Reincarnation mode</button>
      </header>
      <div class="library-filters">
        <div class="library-categories" role="group" aria-label="Gift categories">
          ${categories.map(category => `<button type="button" data-category="${category}" aria-pressed="${category === 'All Skills'}">${category}</button>`).join('')}
        </div>
        <label class="sr-only" for="skill-search">Search gifts by name</label>
        <input type="search" id="skill-search" placeholder="Search the library…">
      </div>
      <div class="library-legend" aria-label="Rank colors">
        ${Object.entries(rankColors).map(([rank, color]) => `<span style="--rank:${color}">${rank}</span>`).join('')}
      </div>
      <div class="library-grid">
        <div class="library-browse">
          <div class="library-stage" tabindex="0" aria-label="Three-dimensional gift wall. Use arrow keys to inspect a gift or Page Up and Page Down to turn pages.">
            <p data-empty hidden>No gifts match your search.</p>
          </div>
          <div class="library-pages">
            <button type="button" data-library="previous" aria-label="Previous page">‹</button>
            <span data-pages aria-live="polite"></span>
            <button type="button" data-library="next" aria-label="Next page">›</button>
            <details class="library-access"><summary>Text list</summary><div data-access aria-label="Gifts on this page"></div></details>
          </div>
        </div>
        <aside class="library-inspect" aria-label="Gift inspection">
          <p class="eyebrow">Gift inspection</p>
          <div data-inspection></div>
          <button type="button" class="primary" data-library="acquire" disabled>Acquire Gift</button>
          <p data-message role="status"></p>
        </aside>
      </div>
      <footer class="library-footer">
        <div><p class="eyebrow">Selected gifts <span data-count></span></p><div data-gifts></div></div>
        <button type="button" class="primary" data-library="review" disabled>Review Gifts</button>
      </footer>
      <section class="library-review" role="dialog" aria-modal="true" aria-labelledby="review-gifts-title" hidden>
        <div class="creation-panel">
          <h2 id="review-gifts-title" tabindex="-1">Confirm your gifts</h2><div data-review></div>
          <p data-review-error role="alert"></p>
          <div class="actions"><button type="button" class="quiet" data-library="cancel">Return to Library</button>
          <button type="button" class="primary" data-library="confirm">Confirm Gifts</button></div>
        </div>
      </section>`;
    container.replaceChildren(this.root);
    this.stage = this.element('.library-stage');
    this.root.addEventListener('click', this.handle);
    this.root.addEventListener('input', event => {
      if ((event.target as HTMLElement).id === 'skill-search') this.filter();
    });
    this.stage.addEventListener('pointerdown', event => {
      if (event.button !== 0 || this.pointer) return;
      this.stage.setPointerCapture(event.pointerId);
      this.pointer = { x: event.clientX, y: event.clientY, id: event.pointerId, moved: false };
    });
    this.stage.addEventListener('pointermove', event => {
      const pointer = this.pointer;
      if (pointer) {
        pointer.moved ||= Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 8;
        if (pointer.moved) this.stage.classList.add('dragging');
      } else {
        this.chamber.hoverGift(this.chamber.pickGift(event.clientX, event.clientY));
      }
    });
    this.stage.addEventListener('pointerleave', () => this.chamber.hoverGift(undefined));
    this.stage.addEventListener('pointerup', event => {
      const pointer = this.pointer;
      if (!pointer || event.pointerId !== pointer.id) return;
      const dx = event.clientX - pointer.x;
      if (pointer.moved || Math.hypot(dx, event.clientY - pointer.y) > 8) {
        if (Math.abs(dx) > 35) this.turn(dx < 0 ? 1 : -1);
      } else {
        const id = this.chamber.pickGift(event.clientX, event.clientY);
        if (id) this.inspect(skillById.get(id));
      }
      this.cancelPointer();
    });
    this.stage.addEventListener('pointercancel', () => this.cancelPointer());
    this.stage.addEventListener('lostpointercapture', () => this.cancelPointer());
    this.root.addEventListener('keydown', event => {
      if (this.reviewing) {
        if (event.key === 'Escape') {
          event.preventDefault();
          this.actions.cancel();
        } else if (event.key === 'Tab') {
          const [first, last] = this.root.querySelectorAll<HTMLButtonElement>('.library-review button');
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && (document.activeElement === last || document.activeElement === this.element('#review-gifts-title'))) {
            event.preventDefault(); first.focus();
          }
        }
        return;
      }
      if (event.target !== this.stage) return;
      const index = this.visible.findIndex(skill => skill.id === this.active?.id);
      if (event.key === 'PageDown' || event.key === 'PageUp') {
        event.preventDefault();
        this.turn(event.key === 'PageDown' ? 1 : -1);
      } else if (event.key.startsWith('Arrow')) {
        event.preventDefault();
        const offset = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: this.columns, ArrowUp: -this.columns }[event.key] ?? 0;
        this.inspect(this.visible[Math.max(0, Math.min(this.visible.length - 1, index < 0 ? 0 : index + offset))]);
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (this.active) this.toggle();
        else this.inspect(this.visible[0]);
      }
    });
    this.narrow.addEventListener('change', this.reflow);
    window.addEventListener('scroll', this.scroll, {passive: true});
    this.filter();
    this.element('h1').focus();
  }

  private element<T extends HTMLElement = HTMLElement>(selector: string) { return this.root.querySelector<T>(selector)!; }
  private get columns() { return this.narrow.matches ? 4 : 6; }
  private get pageSize() { return this.columns * 3; }
  private get pages() { return Math.max(1, Math.ceil(this.list.length / this.pageSize)); }

  private reflow = () => {
    this.page = Math.min(this.page, this.pages - 1);
    this.renderPage();
  };

  private scroll = () => this.chamber.hoverGift(undefined);

  private cancelPointer() {
    this.pointer = undefined;
    this.stage.classList.remove('dragging');
  }

  private handle = (event: MouseEvent) => {
    if (!(event.target instanceof Element) || event.detail > 1) return;
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button.dataset.category) {
      for (const category of this.root.querySelectorAll<HTMLButtonElement>('[data-category]')) {
        category.setAttribute('aria-pressed', String(category === button));
      }
      this.filter();
      return;
    }
    if (button.dataset.inspect) {
      this.inspect(skillById.get(button.dataset.inspect));
      this.element<HTMLDetailsElement>('.library-access').open = false;
      this.element('[data-library="acquire"]').focus({ preventScroll: true });
      return;
    }
    if (button.dataset.release) {
      this.selection.release(button.dataset.release);
      this.updateSelection();
      this.element('[data-library="acquire"]').focus();
      return;
    }
    switch (button.dataset.library) {
      case 'back': this.actions.back(); break;
      case 'previous': this.turn(-1); break;
      case 'next': this.turn(1); break;
      case 'acquire': this.toggle(); break;
      case 'review': this.actions.review(); break;
      case 'cancel': this.actions.cancel(); break;
      case 'confirm': {
        const ids = this.selection.ids;
        const problem = selectionProblem(ids);
        if (problem) this.element('[data-review-error]').textContent = problem;
        else this.actions.confirm(ids);
        break;
      }
    }
  };

  private filter() {
    const category = this.element<HTMLButtonElement>('[data-category][aria-pressed="true"]').dataset.category!;
    this.list = searchSkills(this.element<HTMLInputElement>('#skill-search').value, category);
    this.page = 0;
    this.renderPage();
  }

  private turn(offset: number) {
    const next = Math.max(0, Math.min(this.pages - 1, this.page + offset));
    if (next === this.page) return;
    this.page = next;
    this.renderPage();
  }

  private renderPage() {
    this.visible = this.list.slice(this.page * this.pageSize, (this.page + 1) * this.pageSize);
    this.element('[data-pages]').textContent = `${this.page + 1} / ${this.pages} · ${this.list.length} ${this.list.length === 1 ? 'gift' : 'gifts'}`;
    this.element<HTMLButtonElement>('[data-library="previous"]').disabled = this.page === 0;
    this.element<HTMLButtonElement>('[data-library="next"]').disabled = this.page + 1 === this.pages;
    this.element('[data-empty]').hidden = this.visible.length > 0;
    this.element('[data-access]').innerHTML = this.visible.map(skill =>
      `<button type="button" data-inspect="${skill.id}">${skill.name} · ${skill.baseRank}</button>`).join('');
    this.chamber.showGifts(this.stage, this.visible, this.columns);
    this.inspect(this.active && this.visible.includes(this.active) ? this.active : undefined);
  }

  private inspect(skill: Skill | undefined) {
    this.active = skill;
    const detail = this.element('[data-inspection]');
    this.element('[data-message]').textContent = '';
    if (!skill) {
      detail.innerHTML = '<h2>Select a gift</h2><p>Inspect a card to discover its current ability.</p>';
    } else {
      detail.innerHTML = `<canvas width="220" height="220" aria-hidden="true"></canvas>
        <h2>${skill.name}</h2><p class="library-rank" style="--rank:${rankColors[skill.baseRank]}">${skill.baseRank} · ${skill.category}</p>
        <p>${skill.description}</p>`;
      const art = detail.querySelector('canvas')!;
      const context = art.getContext('2d')!;
      drawPlaceholder(context, skill, 0, 0, 220);
      loadIllustration(skill, image => {
        context.clearRect(0, 0, 220, 220);
        context.drawImage(image, 0, 0, 220, 220);
      });
    }
    this.updateSelection();
  }

  private toggle() {
    const skill = this.active;
    if (!skill || this.closed || this.reviewing) return;
    const message = this.element('[data-message]');
    if (this.selection.has(skill.id)) {
      this.selection.release(skill.id);
      message.textContent = `${skill.name} released.`;
    } else {
      const problem = this.selection.acquire(skill.id);
      if (problem) {
        message.textContent = problem;
        return;
      }
      this.chamber.acquireGift(skill.id);
      message.textContent = `${skill.name} acquired.`;
    }
    this.updateSelection();
  }

  private updateSelection() {
    const ids = this.selection.ids;
    const chosen = this.active && this.selection.has(this.active.id);
    const acquire = this.element<HTMLButtonElement>('[data-library="acquire"]');
    acquire.disabled = !this.active;
    acquire.textContent = chosen ? 'Release Gift' : 'Acquire Gift';
    this.element('[data-count]').textContent = String(ids.length);
    this.element('[data-gifts]').innerHTML = ids.length ? ids.map(id =>
      `<button type="button" data-release="${id}" aria-label="Release ${skillById.get(id)!.name}">${skillById.get(id)!.name} <span aria-hidden="true">×</span></button>`).join('') : '<span>No gifts chosen yet.</span>';
    this.element<HTMLButtonElement>('[data-library="review"]').disabled = ids.length === 0;
    this.chamber.decorateGifts(this.active?.id, ids);
  }

  review(show: boolean) {
    this.reviewing = show;
    const sheet = this.element('.library-review');
    sheet.hidden = !show;
    for (const child of this.root.children) {
      if (child !== sheet && child instanceof HTMLElement) child.inert = show;
    }
    if (show) {
      this.element('[data-review]').innerHTML = `<ul>${this.selection.ids.map(id => {
        const skill = skillById.get(id)!;
        return `<li><strong>${skill.name}</strong> · ${skill.baseRank}<p>${skill.description}</p></li>`;
      }).join('')}</ul>`;
      this.element('[data-review-error]').textContent = '';
      this.element('#review-gifts-title').focus();
    } else this.element('[data-library="review"]').focus();
  }

  error(message: string) { this.element('[data-review-error]').textContent = message; }

  close(dissolve: boolean, next: () => void) {
    this.closed = true;
    this.narrow.removeEventListener('change', this.reflow);
    window.removeEventListener('scroll', this.scroll);
    this.root.inert = true;
    this.root.style.visibility = 'hidden';
    if (!dissolve || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.chamber.clearGifts();
      next();
      return;
    }
    this.chamber.dissolveGifts();
    window.setTimeout(() => {
      this.chamber.clearGifts();
      next();
    }, 465);
  }
}
