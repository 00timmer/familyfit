// FamilyFit 的 AI 运动助手（共用组件见 ai.js）
(function () {
  function ctx() {
    try {
      var who = M.find(function (m) { return m.id === cm; }) || M[0];
      var s = JSON.parse(localStorage.getItem('ff_d') || '{}');
      var hist = (s.hist || []).filter(function (h) { return h.m === who.id; }).slice(-10)
        .map(function (h) { return h.d + ' ' + (h.t || '') + ' ' + Math.round((h.dur || 0) / 60) + '分钟 ' + (h.ex || 0) + '个动作'; });
      var moves = Object.keys(E).map(function (k) { return E[k].nm + '(' + E[k].bd + ',' + E[k].eq + ')'; });
      return '家庭成员：' + M.map(function (m) { return m.name + '（' + m.goal + '）'; }).join('；') +
        '\n现在选的是：' + who.name + '，目标 ' + who.goal + '，模式 ' + who.modes.join('/') +
        '\n最近训练：' + (hist.join('；') || '还没有记录') +
        '\n家里有的动作和器械：' + moves.slice(0, 120).join('、');
    } catch (e) { return ''; }
  }
  window.AI_APP = {
    app: 'familyfit', title: '家庭运动助手', bottom: 76,
    placeholder: '比如：今天只有 20 分钟，给爸爸排一个练背的',
    chips: [
      { label: '今天练什么', q: '根据现在选的成员和最近训练，今天练什么最合适？给一个 20–30 分钟的安排，只用家里有的动作。' },
      { label: '全家一起玩', q: '设计一个 15 分钟、全家四个人一起做的游戏化运动，Luca 也能参与。' },
      { label: '这周练得怎么样', q: '看看最近的训练记录，频率和强度合适吗？下周怎么调？' }
    ],
    context: ctx
  };
})();
