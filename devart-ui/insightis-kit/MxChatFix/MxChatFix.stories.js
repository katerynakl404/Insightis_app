(function () {
  var IK = window.InsightisKit, h = IK.h;
  var M = { name: 'Monthly Recurring Revenue', alias: 'mrr', value: '$48.2K' };
  function noop() {}
  function Box(p) { return h('div', { className: 'max-w-2xl' }, p.children); }
  IK.story('MxChatFix', { title: 'Cards — four things to give', render: function () { return h(Box, null, h(IK.MxChatFix, { concept: 'cards', metric: M, onPick: noop })); } });
  IK.story('MxChatFix', { title: 'Compare — what it reads vs what you expect', render: function () { return h(Box, null, h(IK.MxChatFix, { concept: 'compare', metric: M, onPick: noop })); } });
  IK.story('MxChatFix', { title: 'Text — the list under the composer', render: function () { return h(Box, null, h(IK.MxChatFixNote)); } });
  IK.story('MxChatFix', { title: 'The chat’s suggestion — Verify Metric', description: 'IK.MxChatVerifyCard: the updated metric, its old value struck, what changed; GlowEdge until it is verified.', render: function () {
    return h(Box, null, h(IK.MxChatVerifyCard, { metric: M, before: '$47.9K', after: '$48.2K', change: 'Now leaves out refunds and one-off charges, as your finance report does', onOpen: noop })); } });
})();
