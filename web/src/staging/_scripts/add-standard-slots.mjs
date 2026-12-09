import fs from 'node:fs/promises';
const base='/Users/kt/Desktop/UIWEB/web/src/staging/systems';
const details={
 antd:{form:['水平/垂直/行内三种 Form.Item 布局，红色必填标记与字段帮助区分层。','提交滚动聚焦首个错误，字段校验与数据重置分开管理。'],date:['两个相邻月份联动、左侧 120px 预设栏与悬停选区预览。','默认选择结束立即提交，可切换 needConfirm 显式确认；支持日期格方向键。']},
 material3:{form:['Filled 底线容器与 Outlined 描边容器有不同浮动标签位置。','支持文字、字符计数、尾部密码可见控制和错误色同时参与字段布局。'],date:['28px Tonal 日历容器，圆形选中日和区间色带。','头部铅笔在日历与键盘输入之间切换，年份网格和底部取消/确定独立。']},
 tdesign:{form:['标签左/右/顶部对齐，校验反馈图标内嵌于输入尾部。','支持清除校验但保留值，以及初始值/清空两类重置行为；客户类型联动区域字段。'],date:['左侧快捷选择与年/月下拉组成桌面日期面板，周一为首日。','时间按钮展开独立时/分/秒滚动列，最后必须点击底部确定提交。']},
};
for(const [id,data] of Object.entries(details)){
 const path=`${base}/${id}/registry.ts`;let text=await fs.readFile(path,'utf8');
 text="import Form from './components/Form';\nimport DatePicker from './components/DatePicker';\n"+text;
 const url=id==='antd'?'https://ant.design/components/':id==='tdesign'?'https://tdesign.tencent.com/react/components/':'https://m3.material.io/components/';
 text=text.replace('export const SYSTEM_REGISTRY: StagedComponentEntry[] = [',`export const SYSTEM_REGISTRY: StagedComponentEntry[] = [\n  {componentKey:'form',title:'${id} Form',category:'表单录入',officialUrl:'${url}${id==='material3'?'text-fields/overview':'form'}',anatomyDiff:${JSON.stringify(data.form)},Component:Form},\n  {componentKey:'date-picker',title:'${id} DatePicker',category:'表单录入',officialUrl:'${url}${id==='material3'?'date-pickers/overview':'date-picker'}',anatomyDiff:${JSON.stringify(data.date)},Component:DatePicker},`);
 await fs.writeFile(path,text);
}
console.log('Registered independently structured form and date-picker slots for AntD, M3 and TDesign.');
