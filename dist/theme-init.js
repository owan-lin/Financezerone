// Apply the saved palette before the page is painted.
try {
  const saved = localStorage.getItem('dayledger-theme') || 'original';
  const theme = ({neoncyan:'slateblue',neonviolet:'graphite',neonlime:'inkgreen',neonrose:'carbon'})[saved] || saved;
  document.documentElement.dataset.theme = ['original','muelsyse','surtr','logos','ocean','violet','amber','rose','soda','cobalt','cherry','orchid','lagoon','espresso','paper','graphite','carbon','inkgreen','slateblue',...(window.EX_COLLECTION||[]).map(item=>item.id)].includes(theme) ? theme : 'original';
} catch { document.documentElement.dataset.theme = 'original'; }
document.documentElement.dataset.mode = ['graphite','carbon','inkgreen','slateblue',...(window.EX_COLLECTION||[]).filter(item=>item.mode==='dark').map(item=>item.id)].includes(document.documentElement.dataset.theme) ? 'dark' : 'light';
document.documentElement.dataset.collection = document.documentElement.dataset.theme.startsWith('ex-') ? 'ex' : 'classic';
try {
  const font = localStorage.getItem('dayledger-font') || 'ledger';
  document.documentElement.dataset.font = ['ledger','noto','yahei','deng','editorial','space','book','terminal','round','ink','wenkai','serifsc','xiaowei','huangyou','kuaile','brush'].includes(font) ? font : 'ledger';
} catch { document.documentElement.dataset.font = 'ledger'; }
