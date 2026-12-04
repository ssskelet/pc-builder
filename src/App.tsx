import { useState } from 'react';
import { cpus } from './data/cpus';
import { motherboards } from './data/motherboards';
import { gpus } from './data/gpus';
import { rams } from './data/ram';
import { psus } from './data/psus';
import { storage as allStorage } from './data/storage';
import type { Build, Motherboard, CPU, GPU, RAM, PSU, Storage, Socket } from './types';
import * as c from './lib/compatibility';

const SOCKETS: Socket[] = ['AM4', 'AM5', 'LGA1700', 'LGA1200', 'LGA2011'];
const STEPS = ['socket', 'motherboard', 'cpu', 'gpu', 'ram', 'psu', 'storage', 'summary'] as const;
type Step = (typeof STEPS)[number];

const LABEL: Record<Step, string> = {
  socket: 'Сокет', motherboard: 'Плата', cpu: 'Процессор', gpu: 'Видеокарта',
  ram: 'Память', psu: 'БП', storage: 'Накопители', summary: 'Итог',
};

export default function App() {
  const [step, setStep] = useState<Step>('socket');
  const [build, setBuild] = useState<Build>({ storage: [] });
  
  // Форматирование цены в белорусские рубли
  const fmt = (n: number) => n.toLocaleString('ru-BY') + ' Br';

  // --- Логика выбора ---
  const pickSocket = (socket: Socket) => { setBuild({ socket, storage: [] }); setStep('motherboard'); };
  const pickBoard = (motherboard: Motherboard) => { setBuild(b => ({ ...b, motherboard, ram: undefined, storage: [] })); setStep('cpu'); };
  const pickCPU = (cpu: CPU) => { setBuild(b => ({ ...b, cpu, psu: undefined })); setStep('gpu'); };
  const pickGPU = (gpu: GPU) => { setBuild(b => ({ ...b, gpu, psu: undefined })); setStep('ram'); };
  const pickRAM = (ram: RAM) => { setBuild(b => ({ ...b, ram })); setStep('psu'); };
  const pickPSU = (psu: PSU) => { setBuild(b => ({ ...b, psu })); setStep('storage'); };
  
  // Исправленный баг с удалением накопителей (добавляем уникальный ID через Date.now())
  const addStorage = (s: Storage) => setBuild(b => ({ ...b, storage: [...b.storage, { ...s, id: `${s.id}-${Date.now()}` }] }));
  const removeStorage = (id: string) => setBuild(b => ({ ...b, storage: b.storage.filter(x => x.id !== id) }));

  // --- Навигация (Стрелочки) ---
  const currentIndex = STEPS.indexOf(step);

  const handlePrev = () => {
    if (currentIndex > 0) setStep(STEPS[currentIndex - 1]);
  };

  const canGoNext = () => {
    switch (step) {
      case 'socket': return !!build.socket;
      case 'motherboard': return !!build.motherboard;
      case 'cpu': return !!build.cpu;
      case 'gpu': return !!build.gpu;
      case 'ram': return !!build.ram;
      case 'psu': return !!build.psu;
      case 'storage': return build.storage.length > 0;
      case 'summary': return false;
      default: return false;
    }
  };

  const handleNext = () => {
    if (currentIndex < STEPS.length - 1 && canGoNext()) {
      setStep(STEPS[currentIndex + 1]);
    }
  };

  const total = c.totalPrice(build);
  const power = c.powerDraw(build);
  const recGPU = c.recommendedGPUs(gpus, build.cpu);

  // Вспомогательный компонент для заголовка шага со стрелочками
  const StepHeader = ({ title }: { title: string }) => (
    <div className="flex items-center justify-between gap-4 mb-6">
      <button
        onClick={handlePrev}
        disabled={currentIndex === 0}
        className="px-4 py-2 rounded-lg bg-card border border-line text-lime font-bold hover:border-lime disabled:opacity-30 disabled:hover:border-line disabled:cursor-not-allowed transition-colors"
        title="Назад"
      >
        ←
      </button>
      <h2 className="text-xl font-semibold flex-1 text-center">{title}</h2>
      <button
        onClick={handleNext}
        disabled={!canGoNext()}
        className="px-4 py-2 rounded-lg bg-card border border-line text-lime font-bold hover:border-lime disabled:opacity-30 disabled:hover:border-line disabled:cursor-not-allowed transition-colors"
        title="Вперед"
      >
        →
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-base text-neutral-100 font-sans">
      <header className="border-b border-line px-6 py-4 flex justify-between sticky top-0 bg-base/90 backdrop-blur z-10">
        <h1 className="text-xl font-bold"><span className="text-lime">PC</span> Builder</h1>
        <div className="text-sm text-neutral-400">Итого: <span className="text-lime font-bold">{fmt(total)}</span></div>
      </header>

      {/* Бегущая строка */}
      <div className="bg-lime text-black py-1.5 overflow-hidden whitespace-nowrap text-sm font-semibold flex">
        <div className="animate-[marquee_25s_linear_infinite] inline-block">
          🔥 Новости: Видеокарты подорожали из-за ИИ-бума! &nbsp; • &nbsp; 
          RTX 5080 уже в каталогах Беларуси &nbsp; • &nbsp; 
          DDR5 подорожала втрое за год &nbsp; • &nbsp; 
          Сборки на базе Xeon набирают популярность &nbsp; • &nbsp;
          Скоро обзор новинок от AMD! &nbsp; • &nbsp;
          ИИ послепенно заменяет программистов и их работу обесценивают!
        </div>
      </div>

      <nav className="px-6 py-3 flex gap-2 overflow-x-auto border-b border-line text-sm">
        {STEPS.map((s, i) => {
          const done = i < STEPS.indexOf(step), active = s === step;
          return (
            <button key={s} onClick={() => (done || active) && setStep(s)}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                active ? 'bg-lime text-black font-semibold'
                : done ? 'bg-card text-lime border border-lime/30'
                : 'bg-card text-neutral-500'}`}>
              {i + 1}. {LABEL[s]}
            </button>
          );
        })}
      </nav>

      <main className="grid lg:grid-cols-[1fr_320px] gap-6 p-6 max-w-7xl mx-auto">
        
        {/* Красивая картинка с заголовком */}
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden mb-2 border border-line h-[250px] md:h-[300px] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 text-center px-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">Конструктор вашей <span className="text-lime">сборки мечты!</span></h2>
            <p className="text-neutral-300 text-base md:text-lg drop-shadow">Подберите идеальные комплектующие с умной проверкой совместимости</p>
          </div>
        </div>

        <section className="space-y-3">
          {step === 'socket' && (<>
            <StepHeader title="Выбери сокет" />
            <div className="grid sm:grid-cols-2 gap-3">
              {SOCKETS.map(s => <Card key={s} title={s} subtitle="Определяет совместимость платы и процессора" onClick={() => pickSocket(s)} selected={build.socket === s} />)}
            </div>
          </>)}

          {step === 'motherboard' && (<>
            <StepHeader title={`Материнская плата (${build.socket})`} />
            {c.motherboardsFor(motherboards, build.socket).map(m => (
              <Card key={m.id} title={m.name} subtitle={`${m.formFactor} · ${m.ramType} · M.2 слотов: ${m.m2Slots}`} price={m.price} selected={build.motherboard?.id === m.id} onClick={() => pickBoard(m)} />
            ))}
          </>)}

          {step === 'cpu' && (<>
            <StepHeader title={`Процессор (${build.socket})`} />
            {c.cpusFor(cpus, build.socket).map(x => (
              <Card key={x.id} title={x.name} subtitle={`${x.cores} ядер / ${x.threads} потоков · ${x.frequency} GHz · TDP ${x.tdp} W`} price={x.price} selected={build.cpu?.id === x.id} onClick={() => pickCPU(x)} />
            ))}
          </>)}

          {step === 'gpu' && (<>
            <StepHeader title="Видеокарта" />
            {[...gpus].sort((a, b) => Number(recGPU.has(b.id)) - Number(recGPU.has(a.id))).map(g => (
              <Card key={g.id} title={g.name} subtitle={`${g.vram} GB · TDP ${g.tdp} W`} price={g.price} recommended={recGPU.has(g.id)} selected={build.gpu?.id === g.id} onClick={() => pickGPU(g)} />
            ))}
          </>)}

          {step === 'ram' && build.motherboard && (<>
            <StepHeader title={`Оперативная память (${build.motherboard.ramType})`} />
            {c.ramsFor(rams, build.motherboard).map(r => (
              <Card key={r.id} title={r.name} subtitle={`${r.capacity} GB · ${r.sticks} планки · ${r.frequency} MHz`} price={r.price} recommended={c.isRecommendedRAM(r)} selected={build.ram?.id === r.id} onClick={() => pickRAM(r)} />
            ))}
          </>)}

          {step === 'psu' && (<>
            <StepHeader title="Блок питания" />
            <p className="text-sm text-neutral-400 mb-4">Примерное потребление: <span className="text-neutral-200">{power.total} W</span> · Рекомендуемая мощность: <span className="text-lime">{power.recommendedPsu} W</span></p>
            {c.psusFor(psus, power.minPsu).map(p => (
              <Card key={p.id} title={p.name} subtitle={`${p.wattage} W · ${p.efficiency}${p.modular ? ' · модульный' : ''}`} price={p.price} recommended={p.wattage >= power.recommendedPsu} selected={build.psu?.id === p.id} onClick={() => pickPSU(p)} />
            ))}
          </>)}

          {step === 'storage' && (<>
            <StepHeader title="Накопители" />
            {build.storage.length > 0 && (
              <div className="mb-4 space-y-2">
                <div className="text-sm text-neutral-400 mb-1">Выбрано:</div>
                {build.storage.map((s) => (
                  <div key={s.id} className="flex justify-between items-center bg-card border border-lime/30 rounded-xl px-4 py-3">
                    <span>{s.name}</span>
                    <button onClick={() => removeStorage(s.id)} className="text-red-400 text-sm hover:text-red-300">Удалить</button>
                  </div>
                ))}
              </div>
            )}
            <div className="text-sm text-neutral-400 mb-2 mt-6">Доступно для добавления:</div>
            {c.storageFor(allStorage, build.motherboard).map(s => (
              <Card key={s.id} title={s.name} subtitle={`${s.capacity} GB · ${s.interface}`} price={s.price} disabled={!c.canAddStorage(build, s)} onClick={() => addStorage(s)} />
            ))}
          </>)}

          {step === 'summary' && (
            <div className="space-y-4">
              <StepHeader title="Ваша сборка готова!" />
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-card border border-line rounded-xl p-5">
                  <div className="text-neutral-400 text-sm mb-1">Итоговая стоимость</div>
                  <div className="text-lime text-3xl font-bold">{fmt(total)}</div>
                </div>
                <div className="bg-card border border-line rounded-xl p-5">
                  <div className="text-neutral-400 text-sm mb-1">Потребление</div>
                  <div className="text-lime text-3xl font-bold">{power.total} W</div>
                </div>
              </div>
              <button onClick={() => { setBuild({ storage: [] }); setStep('socket'); }} className="mt-4 px-6 py-2.5 rounded-lg border border-line hover:border-lime text-sm transition-colors">
                Собрать заново
              </button>
            </div>
          )}
        </section>

        <aside className="bg-card border border-line rounded-xl p-5 h-fit sticky top-24 text-sm shadow-lg">
          <h3 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
            Текущая сборка
          </h3>
          <ul className="space-y-3">
            <Row label="Сокет" value={build.socket} />
            <Row label="Плата" value={build.motherboard?.name} />
            <Row label="Процессор" value={build.cpu?.name} />
            <Row label="Видеокарта" value={build.gpu?.name} />
            <Row label="Память" value={build.ram?.name} />
            <Row label="БП" value={build.psu?.name} />
            <Row label="Накопители" value={build.storage.length ? `${build.storage.length} шт.` : undefined} />
          </ul>
          <div className="border-t border-line mt-5 pt-4 flex justify-between items-center">
            <span className="text-neutral-400">Итого</span>
            <span className="text-lime text-xl font-bold">{fmt(total)}</span>
          </div>
        </aside>
      </main>

      {/* Лента новостей */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <span className="w-1.5 h-6 bg-lime rounded-full"></span>
          Новости технологий и ИИ
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <a href="https://tech.onliner.by/" target="_blank" rel="noreferrer" className="bg-card p-5 rounded-xl border border-line hover:border-lime transition-colors group">
            <span className="text-xs font-bold text-lime bg-lime/10 px-2 py-1 rounded">Onliner</span>
            <h3 className="font-semibold text-lg mt-3 group-hover:text-lime transition-colors">Какой ПК собрать в 2026 году</h3>
            <p className="text-sm text-neutral-400 mt-2 line-clamp-2">Актуальные конфигурации и цены на комплектующие в Беларуси.</p>
          </a>
          <a href="https://myfin.by/" target="_blank" rel="noreferrer" className="bg-card p-5 rounded-xl border border-line hover:border-lime transition-colors group">
            <span className="text-xs font-bold text-lime bg-lime/10 px-2 py-1 rounded">Myfin</span>
            <h3 className="font-semibold text-lg mt-3 group-hover:text-lime transition-colors">ИИ-бум и цены на память</h3>
            <p className="text-sm text-neutral-400 mt-2 line-clamp-2">DDR5 подорожала более чем втрое. Как это влияет на рынок?</p>
          </a>
          <a href="#" className="bg-card p-5 rounded-xl border border-line hover:border-lime transition-colors group">
            <span className="text-xs font-bold text-lime bg-lime/10 px-2 py-1 rounded">AI</span>
            <h3 className="font-semibold text-lg mt-3 group-hover:text-lime transition-colors">Искусственный интеллект в сборках ПК</h3>
            <p className="text-sm text-neutral-400 mt-2 line-clamp-2">Как нейросети помогают подбирать совместимые комплектующие.</p>
          </a>
        </div>
      </section>

      {/* Подвал */}
      <footer className="text-center py-8 text-sm text-neutral-500 border-t border-line mt-4 space-y-2">
        <p className="font-semibold text-neutral-400">Made by <span className="text-lime">ssskelet</span></p>
        <p>Сайт был создан с целью демонстрации работы при помощи искусственного интеллекта</p>
      </footer>
    </div>
  );
}

function Card({ title, subtitle, price = 0, onClick, recommended, selected, disabled }: {
  title: string; subtitle?: string; price?: number; onClick?: () => void;
  recommended?: boolean; selected?: boolean; disabled?: boolean;
}) {
  return (
    <button onClick={onClick} disabled={disabled}
      className={`w-full text-left p-4 rounded-xl bg-card border transition-all duration-200
        ${selected ? 'border-lime ring-1 ring-lime' : 'border-line hover:border-lime/50 hover:bg-[#1a1a1a]'}
        disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-line disabled:hover:bg-card`}>
      <div className="flex justify-between items-start gap-3">
        <div>
          <div className="font-semibold text-neutral-100">{title}</div>
          {subtitle && <div className="text-sm text-neutral-400 mt-1">{subtitle}</div>}
        </div>
        <div className="text-right shrink-0">
          {price > 0 && <div className="text-lime font-bold">{price.toLocaleString('ru-BY')} Br</div>}
          {recommended && <div className="text-[11px] bg-lime/10 text-lime px-2 py-0.5 rounded-full mt-2 inline-block">Рекомендуем</div>}
        </div>
      </div>
    </button>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <li className="flex justify-between gap-3 items-start">
      <span className="text-neutral-500 whitespace-nowrap">{label}</span>
      <span className="text-right text-neutral-300 font-medium truncate">{value ?? '—'}</span>
    </li>
  );
}