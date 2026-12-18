import { u } from '../lib/url';

// 全站共用資訊。標 TODO 的都是佔位內容，素材到齊後改這裡即可。
export const site = {
  name: 'OO設計', // TODO 正式中文名稱
  nameEn: 'OO Design', // TODO 正式英文名稱
  tagline: '為生活留白，讓光與材質說話。', // TODO 品牌標語
  description: 'OO設計是位於台北的室內設計工作室，專注住宅室內設計、老屋翻新與商業空間，從理解屋主的生活開始。', // TODO
  phone: '02-XXXX-XXXX', // TODO
  phoneHref: 'tel:+886200000000', // TODO
  email: 'hello@example.com', // TODO
  lineId: '@oodesign', // TODO LINE 官方帳號
  lineUrl: 'https://line.me/R/ti/p/@oodesign', // TODO
  address: '台北市○○區○○路○○號（採預約制）', // TODO
  hours: '週一至週五 10:00–18:00',
  instagram: 'https://www.instagram.com/', // TODO
  facebook: 'https://www.facebook.com/', // TODO
  mapEmbed: '', // TODO 有實體工作室時，貼上 Google 地圖嵌入網址（iframe 的 src）
  // TODO Web3Forms access key（https://web3forms.com 免費申請，填公司信箱即可取得）
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  founded: 2020, // TODO
  projects: '80+', // TODO 完成案件數
  areas: '雙北、桃園', // TODO 服務區域
  showPress: false, // 有媒體報導後改成 true，導覽列會出現 Press
};

export const nav = [
  { href: u('/'), label: 'Home' },
  { href: u('/work/'), label: 'Work' },
  { href: u('/about/'), label: 'About' },
  { href: u('/service/'), label: 'Service' },
  ...(site.showPress ? [{ href: u('/press/'), label: 'Press' }] : []),
  { href: u('/contact/'), label: 'Contact' },
];
