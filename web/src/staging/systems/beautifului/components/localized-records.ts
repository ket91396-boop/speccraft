import type { RecordRow } from './12_RecordsTable';
const companies = ['青禾生活', '云川科技', '远山教育', '知行零售', '星河制造', '清源食品', '新辰文创', '蓝桥软件', '汇诚物流', '嘉禾健康', '启明咨询', '松间家居', '海棠服饰', '智汇数据', '安和医疗', '星火能源', '数川智能', '云帆传媒', '观澜设计', '和光材料'];
const cities = ['上海', '杭州', '南京'];
const tags = ['B2B', 'B2C', 'Cafe', 'Catering', 'Dairy-free', 'Gelato', 'Imports', 'Local', 'Seasonal', 'Sorbet', 'Vegan', 'Wholesale'];
export const localizedRecords: RecordRow[] = Array.from({ length: 60 }, (_, i) => ({
  id: `crm-${String(i + 1).padStart(3, '0')}`,
  name: `${companies[i % companies.length]} · ${cities[Math.floor(i / 20)]}`,
  tags: [tags[i % tags.length], tags[(i + 3) % tags.length], ...(i % 4 === 0 ? [tags[(i + 7) % tags.length]] : [])],
  last: `${(i * 7) % 28 + 1} 天前`,
  strength: (['strong', 'weak', 'veryweak', 'none'] as const)[i % 4],
  website: i % 5 === 0 ? undefined : `${['qinghe', 'yunchuan', 'yuanshan', 'zhixing', 'xinghe'][i % 5]}-${i + 1}.example.test`,
}));
