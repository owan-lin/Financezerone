const THEME_KEY = 'dayledger-theme';
const palettes = {
  original: ['#9cf448','#262626','#747970','#a8b59c','#c6d9b4','#555f4e','#d1d1ca','#92968d'],
  muelsyse: ['#87946E','#C6B44A','#B8C2AE','#151D20','#E8EADF','#707C6A','#3E5648','#A08E52'],
  surtr: ['#B9393C','#E4ACA6','#A66C66','#3C2020','#F9E3CF','#F9E3CF','#601B1C','#E56D79'],
  logos: ['#477DC0','#6ACEE6','#253665','#14151B','#F2E9E8','#F2E9E8','#6A6D78','#AEACB5'],
  ocean: ['#237E91','#77D8D0','#305568','#162E3B','#E6F2F4','#6D8B96','#376775','#A2CDD0'],
  violet: ['#7960AD','#CBB2F0','#9A87BA','#30243F','#F0EBF6','#83718E','#594077','#B5A1CB'],
  amber: ['#AD7628','#F0CB76','#B3976F','#382D20','#F7F0E2','#91816D','#74512C','#C5AE87'],
  rose: ['#B2657C','#EFC0C9','#BA93A0','#402B34','#F7EDEF','#987B87','#814C63','#D1ADB9'],
  soda: ['#167966','#F4B84B','#78AD9C','#163D35','#E5F5EB','#567C70','#256550','#A9D9C0'],
  cobalt: ['#3157D5','#FFB15C','#8C9BC6','#18285D','#EEF1FE','#65769F','#2442A4','#B2C0F3'],
  cherry: ['#B32F53','#F6CEA0','#C88994','#521D30','#FBEDEA','#926571','#8C2444','#E8ADB7'],
  orchid: ['#7941A5','#D9EB79','#A98AC2','#382348','#F3EDF8','#856E96','#623580','#CCB4DF'],
  lagoon: ['#19778A','#FFAD94','#73AAB2','#173F4A','#E8F4F3','#5C7F85','#205C68','#ADD4D3'],
  espresso: ['#76503D','#E7B7D2','#B1927C','#36251E','#F4EEE6','#8B7668','#684331','#D4B99B'],
  paper: ['#357F76','#E6B84D','#789A91','#2A3431','#EFF4F0','#6F8078','#456B61','#A1B8AB'],
  graphite: ['#B5ADF2','#8BA7D9','#93C5AA','#E1B7A2','#C7C2B6','#A7BAC0','#C09BAF','#B8C69B'],
  carbon: ['#FF6363','#FFB8A8','#9BC6A8','#B8B4D9','#D5C497','#8EB8C8','#CBADC0','#ADB5BF'],
  inkgreen: ['#78C59D','#BDCEB5','#E5B6A4','#91B2C8','#C5B8D7','#D7C48C','#A5C7C6','#C7ACA0'],
  slateblue: ['#9ABBEA','#C5B8A1','#A6D0C1','#E2BAB5','#B5ACE0','#B3C5D5','#C5C593','#D1B5C5']
};
const exDefinitions = window.EX_COLLECTION || [];
for (const item of exDefinitions) palettes[item.id] = item.colors;
const DARK_THEMES = new Set(['graphite','carbon','inkgreen','slateblue',...exDefinitions.filter(item=>item.mode==='dark').map(item=>item.id)]);
const LEGACY_DARK_THEMES = {neoncyan:'slateblue',neonviolet:'graphite',neonlime:'inkgreen',neonrose:'carbon'};
function applyTheme(theme, save = false) {
  theme = LEGACY_DARK_THEMES[theme] || theme;
  const selectedTheme = Object.hasOwn(palettes, theme) ? theme : 'original';
  document.documentElement.dataset.theme = selectedTheme;
  document.documentElement.dataset.mode = DARK_THEMES.has(selectedTheme) ? 'dark' : 'light';
  document.documentElement.dataset.collection = selectedTheme.startsWith('ex-') ? 'ex' : 'classic';
  $('theme').value = selectedTheme;
  colors = palettes[selectedTheme];
  renderInsights();
  if (save) {
    try { localStorage.setItem(THEME_KEY, selectedTheme); }
    catch { toast('配色已切换，但无法保存偏好。'); }
  }
}
$('theme').onchange = () => applyTheme($('theme').value, true);
window.addEventListener('storage', event => {
  if (event.key === THEME_KEY || event.key === null) applyTheme(event.newValue);
});
applyTheme(document.documentElement.dataset.theme);
