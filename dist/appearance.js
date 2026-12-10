// Independent palette and font preferences; the existing theme control stays authoritative.
(() => {
  const FONT_KEY = 'dayledger-font';
  const fonts = [
    ['wenkai','霞鹜文楷','霞鹜文楷 GB 屏幕版 · Albert Sans','温厚的楷书笔画，日常阅读更舒适'],
    ['serifsc','思源宋体','Noto Serif SC · Albert Sans','横细竖厚的宋体，清晰的书刊层次'],
    ['xiaowei','小薇书宋','站酷小薇 · Fraunces','灵动的宋体骨架，像一本生活杂志'],
    ['huangyou','黄油方糖','站酷庆科黄油 · Space Grotesk','紧凑方圆的中文，轻盈而有秩序'],
    ['kuaile','快乐手账','站酷快乐标题 · 思源黑体正文','饱满俏皮的标题，正文保持清楚'],
    ['brush','墨迹题签','马善政毛笔标题 · 霞鹜文楷正文','标题有落笔力度，正文温润耐读'],
    ['ledger','账本经典','思源黑体 · Albert Sans','清晰的中文与利落数字'],
    ['noto','思源黑体','Noto Sans SC','中英文统一，笔画扎实'],
    ['yahei','微软雅黑','Microsoft YaHei · Segoe UI','熟悉的 Windows 阅读体验'],
    ['deng','等线','DengXian · Segoe UI','舒展、简洁的线条'],
    ['editorial','书页宋体','SimSun · Georgia','衬线字形，纸质账簿感'],
    ['space','太空几何','思源黑体 · Space Grotesk','方圆之间，几何数字有棱角'],
    ['book','复古书刊','宋体 · Fraunces','柔软的衬线数字，像一本旧杂志'],
    ['terminal','终端账簿','思源黑体 · JetBrains Mono','等宽数字，整齐而有机械感'],
    ['round','汽水圆体','幼圆 · Albert Sans','圆润中文与轻快数字'],
    ['ink','手写札记','楷体 · Fraunces','手写中文搭配温润的衬线数字']
  ];
  const chineseFonts = new Set(['wenkai','serifsc','xiaowei','huangyou','kuaile','brush']);
  const fontCard = ([value,label,family,description]) => `<button type="button" class="font-option" data-font-option="${value}" aria-pressed="false"><span class="font-option-title">${label}<span class="appearance-check" aria-hidden="true">✓</span></span><span class="font-preview" data-font="${value}"${chineseFonts.has(value)?` data-font-preview="${value}"`:''}><span class="font-specimen-title">日迹 · 记下每一天</span><span class="font-specimen-body">早餐与通勤，都是生活的足迹</span><b>1,280.50 <em>月度结余</em></b></span><small>${description}</small><small class="font-family-name">${family}</small></button>`;
  const select = $('theme');
  const collection = window.EX_COLLECTION || [];
  const extra = [['ocean','海盐青'],['violet','鸢尾紫'],['amber','琥珀金'],['rose','雾玫瑰'],['soda','薄荷汽水'],['cobalt','钴蓝橙'],['cherry','樱桃奶油'],['orchid','兰花酸橙'],['lagoon','潟湖珊瑚'],['espresso','浓缩可可'],['paper','纸白松绿'],['graphite','石墨灰'],['carbon','炭黑珊瑚'],['inkgreen','墨绿'],['slateblue','蓝灰']];
  for (const [value,label] of extra) select.add(new Option(label,value));
  for (const item of collection) select.add(new Option('EX'+item.number+' · '+item.name,item.id));
  select.value = document.documentElement.dataset.theme;
  const featured = [
    {id:'default',name:'默认方案',theme:'original',font:'ledger',tag:'默认 · 首推',description:'原版黑白与鲜绿，清晰的经典账本',bg:'#F6F7F9',ink:'#262626',accent:'#9CF448'},
    {id:'linear',name:'石墨灰',theme:'graphite',font:'ledger',tag:'参考 Linear · 深色',description:'中性石墨底，少量灰紫强调',bg:'#111113',ink:'#EEEEF0',accent:'#B5ADF2'},
    {id:'raycast',name:'炭黑珊瑚',theme:'carbon',font:'noto',tag:'参考 Raycast · 深色',description:'炭黑层次，珊瑚红用于关键数据',bg:'#151515',ink:'#F2F2F2',accent:'#FF6363'},
    {id:'lunch',name:'纸白松绿',theme:'paper',font:'ledger',tag:'参考 Lunch Money · 浅色',description:'纸白底与松绿，清楚的账本层次',bg:'#F7F8F6',ink:'#2A3431',accent:'#357F76'}
  ];
  const paletteCard = option => `<button type="button" class="palette-option" data-palette="${option.value}" aria-pressed="false"><span class="palette-swatches" aria-hidden="true">${(DARK_THEMES.has(option.value)?[palettes[option.value][0],palettes[option.value][1],palettes[option.value][2]]:[palettes[option.value][0],palettes[option.value][1],palettes[option.value][4]]).map(color=>`<i style="background:${color}"></i>`).join('')}</span><span>${option.textContent}</span><span class="appearance-check" aria-hidden="true">✓</span></button>`;
  const dialog = document.createElement('dialog');
  dialog.id = 'settings-dialog';
  dialog.setAttribute('aria-labelledby','settings-title');
  dialog.innerHTML = `<div class="dialog-heading"><h2 id="settings-title">设置</h2><button type="button" class="icon-button" aria-label="关闭设置">×</button></div>
    <div class="settings-tabs" role="tablist" aria-label="设置分类"><button type="button" role="tab" id="settings-tab-0" aria-controls="settings-page-0" aria-selected="true" tabindex="0" data-settings-tab="0">记账</button><button type="button" role="tab" id="settings-tab-1" aria-controls="settings-page-1" aria-selected="false" tabindex="-1" data-settings-tab="1">外观</button><button type="button" role="tab" id="settings-tab-2" aria-controls="settings-page-2" aria-selected="false" tabindex="-1" data-settings-tab="2">备份</button></div>
    <div id="settings-page-0" role="tabpanel" aria-labelledby="settings-tab-0"><h3>记账偏好</h3><div class="settings-row"><div><label for="default-currency">默认记账币种</label><p id="currency-help">新建收支记录和预设时使用，可逐笔调整。</p></div><select id="default-currency" aria-label="默认记账币种" aria-describedby="currency-help" data-enhanced="true"><option value="USD">USD · 美元</option><option value="CNY">CNY · 人民币</option></select></div><p class="appearance-note">选择后自动保存。已有记录和预设保留原币种。</p></div>
    <div id="settings-page-1" role="tabpanel" aria-labelledby="settings-tab-1" hidden><section aria-labelledby="featured-title"><h3 id="featured-title">主打方案 <span class="section-hint">配色与字体，一起搭好</span></h3><div class="featured-grid">${featured.map(item=>`<button type="button" class="featured-option" data-featured="${item.id}" aria-pressed="false"><span class="featured-preview" style="--preview-bg:${item.bg};--preview-ink:${item.ink};--preview-accent:${item.accent}" aria-hidden="true"><span class="featured-mini-title">日迹<span>月度结余</span></span><span class="featured-mini-value">1,280.50<i></i></span><span class="featured-mini-bars"><i></i><i></i><i></i><i></i><i></i></span></span><span class="featured-name">${item.name}<span class="appearance-check" aria-hidden="true">✓</span></span><small class="featured-tag">${item.tag}</small><small>${item.description}</small></button>`).join('')}</div><p class="appearance-note">主打方案会同时切换配色和字体；下方仍可分别搭配。</p></section>
    <section aria-labelledby="palette-title"><h3 id="palette-title">配色</h3><h4 class="font-group-title">深色配色 <span>4 套低饱和底色</span></h4><div class="palette-grid dark-palette-grid">${Array.from(select.options).filter(option=>!option.value.startsWith('ex-')&&DARK_THEMES.has(option.value)).map(paletteCard).join('')}</div><details class="daylight-palettes"><summary>浅色配色 <span>15 套 · 含默认配色</span></summary><div class="palette-grid">${Array.from(select.options).filter(option=>!option.value.startsWith('ex-')&&!DARK_THEMES.has(option.value)).map(paletteCard).join('')}</div></details></section>
    <section aria-labelledby="font-title"><h3 id="font-title">字体</h3><p class="font-section-intro">从中文笔画开始，找到你的账本气质。</p><h4 class="font-group-title">中文精选 <span>6 套内置字库</span></h4><div class="font-grid chinese-font-grid">${fonts.filter(font=>chineseFonts.has(font[0])).map(fontCard).join('')}</div><details class="legacy-fonts"><summary>原有方案 <span>10 套 · 经典与中西混排</span></summary><div class="font-grid">${fonts.filter(font=>!chineseFonts.has(font[0])).map(fontCard).join('')}</div></details><p class="appearance-note">选择后立即生效并自动保存。中文精选已内置，首次选择时加载完整字库；原有系统字体在其他设备上可能使用替代字体。</p></section></div>`;
  dialog.insertAdjacentHTML('beforeend', '<div id="settings-page-2" role="tabpanel" aria-labelledby="settings-tab-2" hidden><h3>数据备份</h3><p class="settings-intro">将账本保存为 JSON 文件，或从备份中合并记录与预设。</p><div class="settings-backup-actions"></div><p class="appearance-note">导入时保留现有数据，并跳过重复记录。账本仅保存在当前浏览器，建议定期导出备份。</p></div>');
  document.body.append(dialog);
  const appearancePage = $('settings-page-1');
  const classicPage = document.createElement('div');
  classicPage.id = 'appearance-classic';
  classicPage.setAttribute('role','tabpanel');
  classicPage.setAttribute('aria-labelledby','collection-classic-tab');
  while (appearancePage.firstChild) classicPage.append(appearancePage.firstChild);
  const collectionTabs = document.createElement('div');
  collectionTabs.className = 'collection-tabs';
  collectionTabs.setAttribute('role','tablist');
  collectionTabs.setAttribute('aria-label','外观系列');
  collectionTabs.innerHTML = '<button type="button" role="tab" id="collection-classic-tab" aria-controls="appearance-classic" data-collection-tab="classic" aria-selected="true">经典与主打</button><button type="button" role="tab" id="collection-ex-tab" aria-controls="appearance-ex" data-collection-tab="ex" aria-selected="false" tabindex="-1">EXCollection <span>30</span></button>';
  const exPage = document.createElement('div');
  exPage.id = 'appearance-ex';
  exPage.hidden = true;
  exPage.setAttribute('role','tabpanel');
  exPage.setAttribute('aria-labelledby','collection-ex-tab');
  exPage.innerHTML = `<div class="ex-heading"><div><span class="ex-eyebrow">EXPERIMENTAL COLLECTION</span><h3>EXCollection<span>30</span></h3><p>熟悉的灵感，不一样的账本。</p></div><button type="button" class="ex-surprise">惊喜一下 ↝</button></div><div class="ex-filters" role="group" aria-label="筛选 EXCollection">${[['all','全部',collection.length],['light','浅色',collection.filter(e=>e.mode==='light').length],['dark','深色',collection.filter(e=>e.mode==='dark').length],['multi','多色',collection.filter(e=>e.multi).length]].map(([key,label,count])=>`<button type="button" data-ex-filter="${key}" aria-pressed="${key==='all'}">${label}<span>${count}</span></button>`).join('')}</div><p id="ex-status" class="ex-status" role="status"></p><div class="ex-grid">${collection.map(item=>`<button type="button" class="ex-option" data-ex-theme="${item.id}" data-ex-mode="${item.mode}" data-ex-multi="${item.multi}" aria-pressed="false"><span class="ex-preview" style="--card-bg:${item.bg};--card-panel:${item.panel};--card-alt:${item.alt};--card-raised:${item.raised};--card-ink:${item.ink};--card-hero:${item.hero};--card-hero-ink:${item.heroInk};--card-ring:${item.heroAccent}" aria-hidden="true"><span class="ex-preview-head">日迹 <b>EX${item.number}</b></span><span class="ex-preview-panels"><span class="ex-preview-hero"><small>月度结余</small><strong>1,280.50</strong><i style="background:${item.heroAccent}"></i></span><span class="ex-preview-side"><i></i><span></span><span></span></span></span><span class="ex-preview-chart">${item.colors.map((color,i)=>`<i style="background:${color};height:${[38,75,53,100,68,45,90,60][i]}%"></i>`).join('')}</span></span><span class="ex-card-name">${item.name}<span class="appearance-check" aria-hidden="true">✓</span></span><small class="ex-card-detail">参考 ${item.reference} · ${item.mode==='dark'?'深色':'浅色'}${item.multi?' · 多色':''}</small></button>`).join('')}</div><p class="appearance-note">点击同时切换配色和推荐字体。字体仍可在「经典与主打」中自由调整。</p><button type="button" class="ex-reset">回到默认方案</button>`;
  appearancePage.append(collectionTabs,classicPage,exPage);
  let exFilter = 'all';
  function selectCollection(name,focus=false) {
    classicPage.hidden = name!=='classic';exPage.hidden = name!=='ex';
    collectionTabs.querySelectorAll('[data-collection-tab]').forEach(button=>{const active=button.dataset.collectionTab===name;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;if(active&&focus)button.focus();});
    dialog.scrollTop=0;
  }
  collectionTabs.querySelectorAll('[data-collection-tab]').forEach(button=>{
    button.onclick=()=>selectCollection(button.dataset.collectionTab);
    button.onkeydown=event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();selectCollection(event.key==='Home'?'classic':event.key==='End'?'ex':button.dataset.collectionTab==='ex'?'classic':'ex',true);};
  });
  function filterEx() {
    exPage.querySelectorAll('[data-ex-theme]').forEach(button=>{button.hidden=!(exFilter==='all'||button.dataset.exMode===exFilter||(exFilter==='multi'&&button.dataset.exMulti==='true'));});
    const current=collection.find(item=>item.id===document.documentElement.dataset.theme);
    const count=Array.from(exPage.querySelectorAll('[data-ex-theme]')).filter(button=>!button.hidden).length;
    $('ex-status').textContent=`${count} 套可选${current?' · 正在使用 '+current.name:''}`;
  }
  function applyEx(item) {
    applyFont(item.font,true);select.value=item.id;select.dispatchEvent(new Event('change',{bubbles:true}));sync();
  }
  exPage.addEventListener('click',event=>{
    const option=event.target.closest('[data-ex-theme]');
    if(option)applyEx(collection.find(item=>item.id===option.dataset.exTheme));
    const filter=event.target.closest('[data-ex-filter]');
    if(filter){exFilter=filter.dataset.exFilter;exPage.querySelectorAll('[data-ex-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button===filter)));filterEx();}
  });
  exPage.querySelector('.ex-surprise').onclick=()=>{
    const choices=collection.filter(item=>item.id!==document.documentElement.dataset.theme&&(exFilter==='all'||item.mode===exFilter||(exFilter==='multi'&&item.multi)));
    if(choices.length)applyEx(choices[Math.floor(Math.random()*choices.length)]);
  };
  exPage.querySelector('.ex-reset').onclick=()=>{applyFont('ledger',true);select.value='original';select.dispatchEvent(new Event('change',{bubbles:true}));selectCollection('classic');sync();};
  selectCollection(document.documentElement.dataset.collection==='ex'?'ex':'classic');
  const backupActions = dialog.querySelector('.settings-backup-actions');
  for (const [id,label] of [['export-btn','导出备份'],['import-btn','导入备份']]) {
    const button = $(id);button.className = 'settings-backup-button';button.append(document.createTextNode(label));backupActions.append(button);
  }
  dialog.querySelector('#settings-page-2').append($('import-file'));
  const defaultCurrency = $('default-currency');
  defaultCurrency.onchange = () => {
    const code = defaultCurrency.value;
    if (!CURRENCIES.includes(code) || !persist(records,presets,code)) { defaultCurrency.value=currency;return; }
    currency=code;render();toast('默认记账币种已保存');
  };
  const tabs = Array.from(dialog.querySelectorAll('[data-settings-tab]'));
  function selectTab(index,focus=false) {
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;$('settings-page-'+i).hidden=i!==index;});
    dialog.scrollTop=0;if(focus)tabs[index].focus();
  }
  tabs.forEach((tab,index)=>{
    tab.onclick=()=>selectTab(index);
    tab.onkeydown=event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();selectTab(event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:tabs.length-1))%tabs.length,true);};
  });
  // Keep an existing selection visible without downloading every old preview.
  if (!chineseFonts.has(document.documentElement.dataset.font || 'ledger')) dialog.querySelector('.legacy-fonts').open = true;
  function sync() {
    defaultCurrency.value=currency;
    dialog.querySelectorAll('[data-featured]').forEach(button=>{const item=featured.find(item=>item.id===button.dataset.featured);button.setAttribute('aria-pressed',String(item.theme===document.documentElement.dataset.theme&&item.font===(document.documentElement.dataset.font||'ledger')));});
    dialog.querySelectorAll('[data-palette]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.palette===document.documentElement.dataset.theme)));
    dialog.querySelectorAll('[data-font-option]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.fontOption===(document.documentElement.dataset.font||'ledger'))));
    exPage.querySelectorAll('[data-ex-theme]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.exTheme===document.documentElement.dataset.theme)));
    filterEx();
  }
  function applyFont(value,save=false) {
    const font=fonts.some(item=>item[0]===value)?value:'ledger';
    document.documentElement.dataset.font=font;
    if(save) try { localStorage.setItem(FONT_KEY,font); } catch { toast('字体已切换，但无法保存偏好。'); }
    sync();
  }
  $('settings-button').onclick=()=>{sync();dialog.showModal();};
  dialog.querySelector('[aria-label="关闭设置"]').onclick=()=>dialog.close();
  dialog.addEventListener('click',event=>{
    const feature=event.target.closest('[data-featured]');
    if(feature){const item=featured.find(item=>item.id===feature.dataset.featured);applyFont(item.font,true);select.value=item.theme;select.dispatchEvent(new Event('change',{bubbles:true}));sync();}
    const palette=event.target.closest('[data-palette]');
    if(palette){select.value=palette.dataset.palette;select.dispatchEvent(new Event('change',{bubbles:true}));sync();}
    const font=event.target.closest('[data-font-option]');
    if(font)applyFont(font.dataset.fontOption,true);
    if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();}
  });
  dialog.addEventListener('close',()=>$('settings-button').focus());
  select.addEventListener('change',sync);
  window.addEventListener('storage',event=>{
    if(event.key===KEY)sync();
    if(event.key===FONT_KEY)applyFont(event.newValue);
    if(event.key===THEME_KEY||event.key===null){if(event.key===null)applyFont('ledger');sync();}
  });
  const baseRender = render;
  render = function() { baseRender();defaultCurrency.value=currency; };
  applyFont(document.documentElement.dataset.font);
})();
