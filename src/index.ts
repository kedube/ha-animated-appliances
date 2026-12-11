import './shared/controls';
import { defineEditor } from './shared/editor';
import { CARDS } from './registry';
import { pageLanguage, setLanguage, t } from './i18n';

declare const __VERSION__: string;

for (const card of CARDS) {
  // Elements the card draws with go first, so the card finds them when it renders.
  for (const [tag, ctor] of Object.entries(card.elements ?? {})) {
    if (!customElements.get(tag)) customElements.define(tag, ctor);
  }
  const existing = customElements.get(card.type);
  if (!existing) customElements.define(card.type, card.ctor);
  else if (existing !== card.ctor) {
    // Another dashboard resource got there first: most likely the card's old standalone release
    // (Door Lock Card, Standing Desk Card), which is used until it's removed.
    console.warn(
      `[animated-appliances] custom:${card.type} is already defined by another dashboard resource, so that one is used. Remove it to use the card from Animated Appliances.`,
    );
  }
  // An older name (a card that moved here under a new one). A name is defined only once, and
  // by one class, so each alias gets its own subclass; if something else has it, that stays.
  for (const alias of card.aliases ?? []) {
    if (!customElements.get(alias)) customElements.define(alias, class extends (card.ctor as typeof HTMLElement) {});
  }
  const editorTag = `${card.type}-editor`;
  if (typeof card.editor === 'function') {
    if (!customElements.get(editorTag)) customElements.define(editorTag, card.editor);
  } else {
    defineEditor(editorTag, card.editor);
  }
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === card.type)) {
    // The card picker reads the name and description when it opens: in Home Assistant's language then.
    const said = (text: string) => {
      setLanguage(pageLanguage());
      return t(text);
    };
    const entry = { type: card.type, preview: true, documentationURL: 'https://github.com/kedube/ha-animated-appliances' };
    window.customCards.push(
      Object.defineProperties(entry, {
        name: { enumerable: true, get: () => said(card.name) },
        description: { enumerable: true, get: () => said(card.description) },
      }) as typeof entry & { name: string; description: string },
    );
  }
}

console.info(
  `%c ANIMATED APPLIANCES %c ${__VERSION__} `,
  'color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px',
  'color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px',
);
