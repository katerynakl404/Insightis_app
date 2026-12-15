/* ChatHero — the new-chat landing column: a centred greeting over the composer and the suggestion
   pills (chat-landing.html ".cl-main:has(> .cl-hero)" / ".cl-hero" / ".cl-title" / ".cl-suggest").

     the column   fills the main area and centres the hero both ways; 20/24px padding
                  (12/16/48 below 640px)
     the hero     max 680px, 28px between title, composer and pills (20px below 640px); the pills
                  pull 4px closer to the composer (24px) on wide screens
     the title    Heading 30 (36 from 768px, 24 below 640px), wraps at 20.75rem; keywords in
                  Text/Highlight at 600

   h(IK.ChatHero, { title }, composer, suggestions)
     title        nodes; default the product's greeting, "What insight / are you looking for?"
   h(IK.ChatSuggestions, { items, onPick })
     items        [{ icon, label }] — default IK.CHAT_SUGGESTIONS (the three prompts)
     onPick(label)  the page puts the label into the prompt and focuses it
   IK.ChatKeyword  { children } — a highlighted keyword inside a custom title */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;

  IK.defineIcons({
    /* the product's three (lucide BellRing · ChartLine · FileText), verbatim */
    'sg-attention': '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/>',
    'sg-trends': '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
    'sg-summary': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
  });

  /* the product's own three prompts, in its order (features/chat/constants/suggested-actions.ts) */
  IK.CHAT_SUGGESTIONS = [
    { icon: 'sg-attention', label: 'What needs my attention?' },
    { icon: 'sg-trends', label: 'Show key trends' },
    { icon: 'sg-summary', label: 'Summarize my data' }
  ];

  IK.ChatKeyword = function ChatKeyword(p) { return h('span', { className: 'ik-hero-kw' }, p.children); };

  IK.ChatHero = function ChatHero(p) {
    var title = p.title != null ? p.title : ['What ', h(IK.ChatKeyword, { key: 'a' }, 'insight'), h('br', { key: 'b' }), 'are you ', h(IK.ChatKeyword, { key: 'c' }, 'looking for'), '?'];
    return h('div', { className: IK.cx('ik-hero-col', p.className) },
      h('section', { className: 'ik-hero' },
        /* above the title, at the composer's width — e.g. a workspace invitation (IK.WsNotice) */
        p.notice || null,
        h('h1', { className: 'ik-hero-title' }, title),
        p.children));
  };

  IK.ChatSuggestions = function ChatSuggestions(p) {
    var items = p.items || IK.CHAT_SUGGESTIONS;
    return h('div', { className: 'ik-suggest' },
      items.map(function (s) {
        return h(D.Button, {
          key: s.label, variant: 'secondary', size: 'sm', rounded: 'full', type: 'button',
          leftSlot: h(IK.Icon, { name: s.icon, className: 'text-ink-secondary' }),
          onClick: function () { if (p.onPick) p.onPick(s.label); }
        }, s.label);
      }));
  };
})();
