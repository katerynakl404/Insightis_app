/* ChatRow — one conversation in a list (the Chats library; original kit .chat-row, built in
   pages/concept/chats-landing.html). Composition only: DevartUI SelectableListCard layout="row" is
   the row — Card variant="row" (rest / hover / press), the checkbox that shows while the list is
   selecting, the selected paint (State/Pressed + Brand/Primary border), the keyboard (Tab to it,
   Enter / Space act) and the ⋮ (RowMenuButton: revealed on hover, focus and while open; always
   shown below 768px and on touch; its clicks never open the row). This component adds what a
   chat row carries:

     [☐] Name [pin] …………… time [⋮]
     name  Body/14, Text/Body, one line, truncated; Text/Highlight while the chat is open in a
           side preview (preview)
     pin   DevartUI PinToggle on every row — pinned: pressed, the filled Brand/Primary pin turned 30°,
           always shown, "Unpin" on hover; not pinned: the outline pin, revealed on the row's hover and
           focus (always on touch and below 768px), "Pin". It is set and taken back with the star's own
           motion — .ik-togglepop (user, 2026-12-21: «тут була маленька іконка, подібна до фейворіта з
           тою ж анімацією… і така сама мала бути анімація, коли ти хочеш розпінити»)
     time  Body/12, Text/Secondary, tabular
     ⋮     Pin / Unpin · — · Select / Deselect · Rename · Delete (danger)
   Rename is INLINE: DevartUI InlineRename takes the name's place (Enter or blur commits, Esc /
   empty / unchanged cancel).

   A click on the row (not on a control) opens the chat — or, while the list is selecting, toggles
   the row's selection.

   h(IK.ChatRow, {
     title: 'Q1 revenue commentary', time: '2h ago',
     pinned: false, selected: false, selecting: false, preview: false,
     onOpen: function () {},              // the row was clicked (not selecting)
     onToggleSelect: function () {},      // checkbox, menu Select / Deselect, row click while selecting
     onTogglePin: function () {},         // pin and menu Pin / Unpin
     onRename: function (title) {},       // inline rename committed (trimmed, changed)
     onDelete: function () {},            // menu Delete (the page confirms if it wants to)
     menu: true,                          // false hides the ⋮
     defaultRenaming                      // stories
   })

   IK.ChatRowSkeleton   the loading row: the same Card `row` with the name, the time and the ⋮
     as ghosts (the product's chats list shows ten of them while the conversations load).

   IK.ChatRowList { 'aria-label', selecting, className }   role=list, rows 6px apart (.chat-list
     gap .375rem); `selecting` is what shows every row's checkbox (SelectableListCard answers its
     list's group/list + data-has-selection).                                                   */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* Verbatim from chats-landing.html (#mi-select / #mi-deselect there are the square check /
     empty square — not the list glyphs of the shared menu dictionary in ik-core). */
  IK.defineIcons({
    'cr-select': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
    'cr-deselect': '<rect width="18" height="18" x="3" y="3" rx="2"/>'
  });

  function call(fn, a) { if (fn) fn(a); }

  IK.ChatRow = function ChatRow(p) {
    var rn = R.useState(!!p.defaultRenaming), renaming = rn[0], setRenaming = rn[1];
    /* the pop plays on a click only, never on mount: the class goes on with the click and off with the
       animation's end */
    var pa = R.useState(null), pinAnim = pa[0], setPinAnim = pa[1];

    var name = renaming
      ? h(D.InlineRename, {
          defaultValue: p.title || '', 'aria-label': 'Chat name',
          onCommit: function (t) { setRenaming(false); call(p.onRename, t); },
          onCancel: function () { setRenaming(false); }
        })
      /* the card title the metrics and datasets cards carry too (user, 2026-12-17: «всі картки однакові») */
      : h(IK.ItemTitle, { className: 'ik-chatrow-name' }, p.title);

    var menu = p.menu === false ? undefined : [
      h(D.DropdownMenuItem, { key: 'pin', onSelect: function () { call(p.onTogglePin); } },
        h(IK.Icon, { name: p.pinned ? 'unpin' : 'pin', size: 16 }), p.pinned ? 'Unpin' : 'Pin'),
      h(D.DropdownMenuSeparator, { key: 'sep' }),
      h(D.DropdownMenuItem, { key: 'sel', onSelect: function () { call(p.onToggleSelect); } },
        h(IK.Icon, { name: p.selected ? 'cr-deselect' : 'cr-select', size: 16 }), p.selected ? 'Deselect' : 'Select'),
      h(D.DropdownMenuItem, { key: 'ren', onSelect: function () { setRenaming(true); } },
        h(IK.Icon, { name: 'rename', size: 16 }), 'Rename'),
      h(D.DropdownMenuItem, { key: 'del', variant: 'danger', onSelect: function () { call(p.onDelete); } },
        h(IK.Icon, { name: 'delete', size: 16 }), 'Delete')
    ];

    /* SelectableListCard renders the Card itself, so the list semantics sit on a wrapper. */
    return h('div', { role: 'listitem' },
      h(D.SelectableListCard, {
        layout: 'row',
        isSelected: !!p.selected,
        checkboxAriaLabel: 'Select ' + p.title,
        onCheckboxToggle: function () { call(p.onToggleSelect); },
        onCardClick: function () {
          if (renaming) return;
          if (p.selecting) call(p.onToggleSelect); else call(p.onOpen);
        },
        cardClassName: IK.cx('ik-chatrow', p.preview && 'is-preview', p.className),
        cardContent: h('span', { className: 'ik-chatrow-main' },
          name,
          /* one text line tall, as the ⋮ is: the 24px toggle gives 4px back, so the row stays 44px */
          renaming ? null : h(D.PinToggle, {
            pressed: !!p.pinned,
            className: IK.cx('ik-togglepop -my-0.5', pinAnim && 'is-' + pinAnim, !p.pinned && !pinAnim && IK.REVEAL),
            /* taken back on a revealed row: nothing is left focused under a pointer that has moved on (the
               star learned this on 2026-12-09) */
            onClick: function (e) { if (p.pinned) e.currentTarget.blur(); },
            onPressedChange: function () { setPinAnim(p.pinned ? 'unset' : 'set'); call(p.onTogglePin); },
            onAnimationEnd: function () { setPinAnim(null); }
          })),
        rightSlot: p.time ? h('span', { className: 'ik-chatrow-time' }, p.time) : null,
        menu: menu,
        menuLabel: 'More actions'
      }));
  };

  /* The loading row (product: chats/components/ChatsList/ChatCardSkeleton.tsx — a Card `row`
     carrying the name, the time and the ⋮ as ghosts). It is the REAL row's own Card, so the
     ghosts land on the row's own lines (44px, 16px inset, 12px gap — the product's skeleton
     narrows its inset to 12, the row it stands for does not). Hover and clicks are off. */
  IK.ChatRowSkeleton = function ChatRowSkeleton() {
    return h('div', { role: 'listitem', 'aria-hidden': 'true' },
      h(D.Card, { variant: 'row', className: 'pointer-events-none' },
        /* h-5: the name's own line box, so the row keeps its 46px whatever the ghost's thickness */
        h('span', { className: 'flex h-5 min-w-0 flex-1 items-center' },
          h(D.Skeleton, { className: 'h-4 w-52' })),
        h('span', { className: 'ik-chatrow-time flex items-center' }, h(D.Skeleton, { className: 'h-4 w-14' })),
        h(D.Skeleton, { rounded: 'sm', className: 'size-4' })));
  };

  /* A list of rows: role=list + the original's 6px stack rhythm; `selecting` shows the checkboxes. */
  IK.ChatRowList = function ChatRowList(p) {
    return h('div', {
      role: 'list', 'aria-label': p['aria-label'],
      'data-has-selection': p.selecting ? '' : undefined,
      className: IK.cx('group/list ik-chatrow-list', p.className)
    }, p.children);
  };
})();
