import type { ComponentType } from 'react';

export interface StagedComponentEntry {
  componentKey: string;
  exclusive?: boolean;
  title: string;
  category: '通用基础' | '导航与布局' | '表单录入' | '数据展示' | '反馈与可视化' | 'AI 原生';
  officialUrl: string;
  anatomyDiff: string[];
  Component: ComponentType;
}
export interface StagedSystemMeta {
  systemId: string;
  name: string;
  officialHome: string;
  isDarkDefault: boolean;
}
