import './foundation.css';
import { useEffect, useRef, useState } from 'react';
import './TourGuide.css';
const steps = [{ title: '创建你的第一个项目', text: '点击新建，为团队配置客户增长项目。' }, { title: '查看业务指标', text: '这里汇总项目覆盖客户数和预算使用情况。' }, { title: '邀请团队协作', text: '为分析师和项目负责人分配协作权限。' }];
export default function TourGuide() {
    const [step, setStep] = useState(-1), [message, setMessage] = useState(''), [box, setBox] = useState({ top: 0, left: 0, width: 0, height: 0 });
    const root = useRef<HTMLDivElement>(null), targets = useRef<(HTMLElement | null)[]>([]), back = useRef<HTMLButtonElement>(null), dialog = useRef<HTMLDivElement>(null);
    useEffect(() => { if (step < 0)
        return; const update = () => { const a = root.current?.getBoundingClientRect(), b = targets.current[step]?.getBoundingClientRect(); if (a && b)
        setBox({ top: b.top - a.top - 6, left: b.left - a.left - 6, width: b.width + 12, height: b.height + 12 }); }; update(); const observer = new ResizeObserver(update); if (root.current)
        observer.observe(root.current); window.addEventListener('resize', update); return () => { observer.disconnect(); window.removeEventListener('resize', update); }; }, [step]);
    useEffect(() => { if (step >= 0)
        dialog.current?.querySelector<HTMLButtonElement>('button')?.focus(); }, [step]);
    const close = (text: string) => { setStep(-1); setMessage(text); back.current?.focus(); };
    return <section className="stg-antd stg-antd-tour"><header><h3>团队工作台</h3><button ref={back} onClick={() => setStep(0)}>开始引导</button></header><div className="stg-antd-tour-stage" ref={root}><button ref={e => { targets.current[0] = e; }} className="stg-antd-primary" onClick={() => setMessage('已创建项目「客户增长试点」')}>＋ 新建项目</button><div ref={e => { targets.current[1] = e; }} className="stg-antd-tour-metrics"><small>本月客户触达</small><strong>2,840</strong><span>预算使用 ¥ 86,000</span></div><button ref={e => { targets.current[2] = e; }} onClick={() => setMessage('已生成本地团队邀请：分析师 / 项目负责人')}>邀请协作成员</button>{step >= 0 && <><div className="stg-antd-tour-hole" style={box}/><div ref={dialog} className="stg-antd-tour-dialog" role="dialog" aria-modal="true" aria-label={steps[step].title} style={{ top: Math.min(box.top + box.height + 16, 250), left: Math.min(box.left, 120) }} onKeyDown={e => { if (e.key === 'Escape')
        close('已跳过引导'); if (e.key === 'Tab') {
        const buttons = Array.from(e.currentTarget.querySelectorAll('button'));
        const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault();
        buttons[(i + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
    } }}><strong>{steps[step].title}</strong><p>{steps[step].text}</p><footer><span>{step + 1} / 3</span><button onClick={() => close('已跳过引导')}>跳过</button><button disabled={step === 0} onClick={() => setStep(step - 1)}>上一步</button><button onClick={() => step === 2 ? close('已完成全部引导') : setStep(step + 1)}>{step === 2 ? '完成' : '下一步'}</button></footer></div></>}</div><p role="status">{message}</p></section>;
}
