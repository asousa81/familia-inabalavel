import { useState } from 'react';
import { 
  Home, 
  Ear, 
  HeartHandshake, 
  CloudRain, 
  Mountain, 
  Clock, 
  HandHeart, 
  Gift, 
  MessageCircle, 
  ThumbsUp,
  Eye,
  EyeOff,
  BookOpen,
  CloudLightning,
  Hourglass,
  Sparkles
} from 'lucide-react';

const SermonInfographic = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleState, setVisibleState] = useState('visivel');

  const panels = [
    {
      id: "capa",
      title: "Início",
      subtitle: "Capa do Sermão",
      icon: <Sparkles />,
      bgColor: "bg-stone-900",
      //bgColor: "bg-gradient-to-b from-stone-800 to-stone-950",
      activeBg: "bg-stone-950",
      textColor: "text-stone-400",
      accent: "text-amber-400",
      isDark: true,
      content: (
        <div className="h-full flex flex-col items-center justify-center text-center animate-fadeIn">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-white leading-tight mb-6 tracking-tighter">
            Construindo uma<br/>
            <span className="text-amber-500">Família Inabalável</span>
          </h1>
          <div className="h-2 w-32 bg-amber-500 mx-auto mb-8 rounded-full"></div>
          <p className="text-xl md:text-3xl lg:text-4xl text-stone-300 font-light italic mb-12">
            "Edificando o lar sobre a Rocha Eterna"
          </p>
          <div className="inline-block px-6 py-3 border-2 border-stone-700 rounded-full text-stone-400 text-sm md:text-lg lg:text-xl uppercase tracking-widest font-bold">
            IEQ Templo Gospel - Especial Namorados
          </div>
        </div>
      )
    },
    {
      id: "texto",
      title: "Texto Base",
      subtitle: "Mateus 7:24-27",
      icon: <BookOpen />,
      bgColor: "bg-amber-50",
      //bgColor: "bg-stone-100",
      activeBg: "bg-amber-100",
      textColor: "text-amber-900",
      accent: "text-amber-600",
      content: (
        <div className="h-full flex flex-col justify-center items-center text-center animate-fadeIn max-w-5xl mx-auto pb-16 lg:pb-0">
          <BookOpen className="w-12 h-12 lg:w-16 lg:h-16 text-amber-600 mb-4 lg:mb-8 opacity-80" />
          <h2 className="text-2xl lg:text-4xl font-bold mb-4 lg:mb-8 text-amber-900">A Parábola dos Dois Fundamentos</h2>
          <blockquote className="text-base md:text-xl lg:text-2xl text-amber-800 leading-relaxed font-serif italic bg-white p-6 lg:p-10 rounded-3xl shadow-md border border-amber-200">
            "Quem ouve minhas palavras e as pratica é tão sábio como a pessoa que constrói sua casa sobre uma rocha firme. Quando vierem as chuvas e as inundações, e os ventos castigarem a casa, ela não cairá, pois foi construída sobre rocha firme.<br/><br/>
            Mas quem ouve meu ensino e não o pratica é tão tolo como a pessoa que constrói sua casa sobre a areia. Quando vierem as chuvas e as inundações e os ventos castigarem a casa, ela cairá com grande estrondo."
          </blockquote>
          <p className="mt-4 lg:mt-6 text-sm lg:text-xl font-bold text-amber-700 uppercase tracking-widest">— Mateus 7:24-27 —</p>
        </div>
      )
    },
    {
      id: 0,
      title: "O Fundamento",
      subtitle: "Cavar Fundo",
      icon: <Home />,
      bgColor: "bg-stone-100",
      activeBg: "bg-white",
      textColor: "text-stone-800",
      accent: "text-amber-600",
      content: (
        <div className="h-full flex flex-col justify-start lg:justify-center animate-fadeIn pb-16 lg:pb-0">
          <h2 className="text-3xl lg:text-5xl font-bold mb-2 lg:mb-4 text-stone-800">A Ilusão da Casa Pronta</h2>
          <p className="text-lg lg:text-2xl text-stone-600 mb-6 lg:mb-12 max-w-4xl leading-relaxed">
            Nenhum casamento vem pronto na caixa. A estrutura de um lar se constrói no dia a dia, à custa de esforço invisível. 
            Exteriormente, em dias de sol, as construções parecem idênticas. A diferença real está na profundidade da escavação.
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 w-full max-w-5xl">
            <div className="flex-1 bg-red-50 p-6 lg:p-8 rounded-3xl border border-red-100 shadow-sm">
              <h3 className="text-2xl lg:text-3xl font-bold text-red-700 mb-2 lg:mb-4">O Insensato</h3>
              <p className="text-base lg:text-xl text-red-900 opacity-80 mb-4 lg:mb-6">Constrói sobre a areia (conveniência e ego).</p>
              <ul className="space-y-3 lg:space-y-4 text-base lg:text-lg text-red-800">
                <li className="flex items-start lg:items-center gap-3"><span className="w-2 h-2 mt-2 lg:mt-0 bg-red-500 rounded-full shrink-0"></span> Resposta rasa e emocional.</li>
                <li className="flex items-start lg:items-center gap-3"><span className="w-2 h-2 mt-2 lg:mt-0 bg-red-500 rounded-full shrink-0"></span> Evita o trabalho duro do caráter.</li>
              </ul>
            </div>
            
            <div className="flex-1 bg-emerald-50 p-6 lg:p-8 rounded-3xl border border-emerald-100 shadow-sm">
              <h3 className="text-2xl lg:text-3xl font-bold text-emerald-700 mb-2 lg:mb-4">O Prudente</h3>
              <p className="text-base lg:text-xl text-emerald-900 opacity-80 mb-4 lg:mb-6">Escava até encontrar o leito rochoso.</p>
              <ul className="space-y-3 lg:space-y-4 text-base lg:text-lg text-emerald-800">
                <li className="flex items-start lg:items-center gap-3"><span className="w-2 h-2 mt-2 lg:mt-0 bg-emerald-500 rounded-full shrink-0"></span> Submete vontades ao Senhorio de Cristo.</li>
                <li className="flex items-start lg:items-center gap-3"><span className="w-2 h-2 mt-2 lg:mt-0 bg-emerald-500 rounded-full shrink-0"></span> Compromisso maior que a empolgação.</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 1,
      title: "Alicerce 1",
      subtitle: "Sensibilidade",
      icon: <Ear />,
      bgColor: "bg-blue-50",
      activeBg: "bg-blue-100",
      textColor: "text-blue-900",
      accent: "text-blue-600",
      content: (
        <div className="h-full flex flex-col justify-start lg:justify-center animate-fadeIn pb-16 lg:pb-0">
          <h2 className="text-3xl lg:text-5xl font-bold mb-2 lg:mb-4 text-blue-900">Ouvir com Sensibilidade</h2>
          <p className="text-lg lg:text-2xl text-blue-800 opacity-80 mb-6 lg:mb-10 max-w-4xl leading-relaxed">
            O primeiro passo indispensável para erguer a casa na rocha exige que desenvolvamos a nossa audição em dois níveis fundamentais:
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 w-full max-w-6xl">
            {/* NÍVEL 1: DEUS */}
            <div className="flex-1 bg-white p-6 lg:p-8 rounded-3xl border border-blue-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-3 lg:gap-4 mb-4 lg:mb-6">
                <div className="bg-blue-100 text-blue-600 p-3 lg:p-4 rounded-2xl">
                  <BookOpen className="w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-blue-900">1. Ouvir a Deus</h3>
              </div>
              <p className="text-base lg:text-xl text-blue-800 leading-relaxed opacity-90">
                <strong>Ouvir a Sua Palavra é inegociável.</strong> Sem a orientação divina, qualquer tentativa de construção falhará. É a bússola espiritual que alinha a família com o projeto do Criador.
              </p>
            </div>

            {/* NÍVEL 2: FAMÍLIA */}
            <div className="flex-[2] bg-white p-6 lg:p-8 rounded-3xl border border-blue-200 shadow-sm flex flex-col">
              <div className="flex items-center gap-3 lg:gap-4 mb-4 lg:mb-6">
                <div className="bg-blue-100 text-blue-600 p-3 lg:p-4 rounded-2xl">
                  <Ear className="w-6 h-6 lg:w-8 lg:h-8" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-blue-900">2. Ouvir a Família</h3>
              </div>
              <p className="text-base lg:text-xl text-blue-800 leading-relaxed opacity-90 mb-6">
                Ouvir no lar vai muito além de escutar vibrações sonoras. Significa compreender como o outro se sente amado, utilizando as <strong>5 Portas da Conexão</strong>:
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 mt-auto">
                {[
                  { icon: <Clock className="w-5 h-5 lg:w-6 lg:h-6" />, title: "Tempo", desc: "Sem concorrência" },
                  { icon: <HandHeart className="w-5 h-5 lg:w-6 lg:h-6" />, title: "Toque", desc: "Abraços e carinho" },
                  { icon: <Gift className="w-5 h-5 lg:w-6 lg:h-6" />, title: "Presentes", desc: "Lembranças intencionais" },
                  { icon: <HeartHandshake className="w-5 h-5 lg:w-6 lg:h-6" />, title: "Serviço", desc: "Ajudar nas tarefas" },
                  { icon: <MessageCircle className="w-5 h-5 lg:w-6 lg:h-6" />, title: "Palavras", desc: "Elogios sinceros" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-blue-50 p-3 lg:p-4 rounded-xl flex flex-col items-center text-center border border-blue-100">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-200 text-blue-700 rounded-full flex items-center justify-center mb-2 lg:mb-3">
                      {item.icon}
                    </div>
                    <h4 className="text-sm lg:text-base font-bold text-blue-900 mb-1">{item.title}</h4>
                    <p className="text-xs lg:text-sm text-blue-700 leading-tight">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Alicerce 2",
      subtitle: "Bases Diárias",
      icon: <HeartHandshake />,
      bgColor: "bg-emerald-50",
      activeBg: "bg-emerald-100",
      textColor: "text-emerald-900",
      accent: "text-emerald-600",
      content: (
        <div className="h-full flex flex-col justify-start lg:justify-center animate-fadeIn pb-16 lg:pb-0">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 w-full max-w-7xl">
            <div className="flex-1">
              <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 lg:mb-3 text-emerald-900">Praticar as Bases</h2>
              <p className="text-base lg:text-xl xl:text-2xl text-emerald-800 opacity-80 mb-4 lg:mb-6 leading-relaxed">
                Jesus adverte: ouvir sem praticar é tolice. Para edificar na rocha, precisamos praticar a santidade na rotina.
              </p>
              
              <div className="space-y-4 lg:space-y-6">
                <div className="bg-white p-3 lg:p-4 rounded-2xl shadow-sm border border-emerald-200 flex items-start gap-3">
                  <div className="bg-emerald-100 text-emerald-700 p-2 lg:p-3 rounded-xl"><ThumbsUp className="w-5 h-5 lg:w-6 lg:h-6" /></div>
                  <div>
                    <h4 className="text-lg lg:text-xl font-bold text-emerald-900">Humildade</h4>
                    <p className="text-sm lg:text-base text-emerald-700">Disposição de servir, inclusive quando achamos que o outro não "merece".</p>
                  </div>
                </div>
                <div className="bg-white p-3 lg:p-4 rounded-2xl shadow-sm border border-emerald-200 flex items-start gap-3">
                  <div className="bg-emerald-100 text-emerald-700 p-2 lg:p-3 rounded-xl"><HandHeart className="w-5 h-5 lg:w-6 lg:h-6" /></div>
                  <div>
                    <h4 className="text-lg lg:text-xl font-bold text-emerald-900">Misericórdia</h4>
                    <p className="text-sm lg:text-base text-emerald-700">Pedir e liberar perdão rapidamente para estancar as crises.</p>
                  </div>
                </div>
                <div className="bg-white p-3 lg:p-4 rounded-2xl shadow-sm border border-emerald-200 flex items-start gap-3">
                  <div className="bg-emerald-100 text-emerald-700 p-2 lg:p-3 rounded-xl"><MessageCircle className="w-5 h-5 lg:w-6 lg:h-6" /></div>
                  <div>
                    <h4 className="text-lg lg:text-xl font-bold text-emerald-900">Pacificação</h4>
                    <p className="text-sm lg:text-base text-emerald-700">Você é aquele que joga água ou gasolina nas discussões?</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center mt-6 lg:mt-0">
              <div className="bg-emerald-900 text-white rounded-3xl p-5 lg:p-6 shadow-xl relative overflow-hidden flex flex-col min-h-[260px]">
                <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold mb-3 lg:mb-4">O Pomar: Visível vs Invisível</h3>
                
                <div className="flex flex-wrap gap-2 lg:gap-4 mb-4 lg:mb-8">
                  <button 
                    onClick={() => setVisibleState('visivel')}
                    className={`px-4 py-2 lg:px-6 lg:py-3 rounded-full text-sm lg:text-base font-bold transition-colors flex items-center ${visibleState === 'visivel' ? 'bg-white text-emerald-900' : 'bg-emerald-800 text-emerald-300 hover:bg-emerald-700'}`}
                  >
                    <Eye className="w-4 h-4 lg:w-5 lg:h-5 mr-2" /> O que veem
                  </button>
                  <button 
                    onClick={() => setVisibleState('invisivel')}
                    className={`px-4 py-2 lg:px-6 lg:py-3 rounded-full text-sm lg:text-base font-bold transition-colors flex items-center ${visibleState === 'invisivel' ? 'bg-white text-emerald-900' : 'bg-emerald-800 text-emerald-300 hover:bg-emerald-700'}`}
                  >
                    <EyeOff className="w-4 h-4 lg:w-5 lg:h-5 mr-2" /> Cavar Fundo
                  </button>
                </div>

                <div className="flex-1 flex items-center">
                  {visibleState === 'visivel' ? (
                    <p className="text-base lg:text-xl xl:text-2xl leading-relaxed text-emerald-100 animate-fadeIn">
                      As folhas, as paredes, as fotos de domingo. Quem passa em um dia de sol e bonança, <strong>não percebe diferença</strong> entre a casa na rocha e a casa na areia.
                    </p>
                  ) : (
                    <p className="text-base lg:text-xl xl:text-2xl leading-relaxed text-emerald-100 animate-fadeIn font-semibold">
                      É o trabalho que ninguém vê. Subjugar o ego, renunciar ao direito de ter sempre razão, dominar o próprio temperamento no secreto. Arrancar ervas daninhas.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Alicerce 3",
      subtitle: "Provas do Tempo",
      icon: <CloudRain />,
      bgColor: "bg-slate-800",
      activeBg: "bg-slate-900",
      textColor: "text-slate-400",
      accent: "text-slate-100",
      isDark: true,
      content: (
        <div className="h-full flex flex-col justify-start lg:justify-center animate-fadeIn pb-16 lg:pb-0">
          <h2 className="text-3xl lg:text-5xl font-bold mb-2 lg:mb-4 text-white">As Provas do Tempo</h2>
          <p className="text-lg lg:text-2xl text-slate-300 opacity-90 mb-6 lg:mb-8 max-w-4xl leading-relaxed">
            Ser firmado na Rocha não significa ter um escudo mágico. O tempo testará a fundação do seu lar sob <strong>duas perspectivas</strong>:
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 mb-6 lg:mb-8 max-w-5xl">
            <div className="flex-1 bg-slate-700/50 p-5 lg:p-6 rounded-2xl border border-slate-600/50 hover:bg-slate-700 transition-colors">
              <h4 className="text-xl lg:text-2xl font-bold text-white mb-3 flex items-center gap-2">
                <CloudLightning className="w-6 h-6 text-sky-400" /> Ação Climática
              </h4>
              <p className="text-sm lg:text-base text-slate-300 leading-relaxed">
                As crises e tempestades que ocorrem <strong>repentinamente</strong>, causando grandes transtornos imediatos. São os ventos e as inundações que não mandam aviso.
              </p>
            </div>
            
            <div className="flex-1 bg-slate-700/50 p-5 lg:p-6 rounded-2xl border border-slate-600/50 hover:bg-slate-700 transition-colors">
              <h4 className="text-xl lg:text-2xl font-bold text-white mb-3 flex items-center gap-2">
                <Hourglass className="w-6 h-6 text-amber-400" /> Ação Cronológica
              </h4>
              <p className="text-sm lg:text-base text-slate-300 leading-relaxed">
                O esgotamento gerado a longo prazo. Pequenas atitudes (ou a falta delas) que ao longo de uma vida geram <strong>avarias na construção</strong> se não forem manutenidas adequadamente.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 max-w-5xl">
            <div className="border-l-4 border-slate-500 pl-4 lg:pl-6">
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">A Função da Crise</h3>
              <p className="text-sm lg:text-base text-slate-300 leading-relaxed">
                Atua como catalisador. Quebra padrões velhos e disfuncionais, evoca maturidade e determina novos recomeços. Mede a real profundidade do caráter.
              </p>
            </div>
            <div className="border-l-4 border-slate-500 pl-4 lg:pl-6 mt-2 md:mt-0">
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">Resistência Alegre</h3>
              <p className="text-sm lg:text-base text-slate-300 leading-relaxed">
                Apesar da tempestade e do desgaste do tempo, continuamos construindo. Aceitamos ajuda, fazemos leitura positiva e buscamos conselheiros sábios.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "A Rocha",
      subtitle: "Conclusão",
      icon: <Mountain />,
      bgColor: "bg-orange-50",
      activeBg: "bg-amber-500",
      textColor: "text-amber-900",
      accent: "text-white",
      content: (
        <div className="h-full flex flex-col justify-center items-center text-center animate-fadeIn max-w-5xl mx-auto pb-16 lg:pb-0">
          <div className="bg-white/20 p-4 lg:p-6 rounded-full text-white mb-4 lg:mb-8">
            <Mountain className="w-12 h-12 lg:w-20 lg:h-20" />
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 lg:mb-8 text-white drop-shadow-md">
            A Decisão Intencional
          </h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-amber-50 mb-8 lg:mb-12 leading-relaxed drop-shadow-sm font-medium">
            "Cravar o fundamento na Rocha Eterna é a única garantia de que, após a tempestade, a casa permanecerá de pé."
          </p>
          <div className="bg-white text-amber-900 p-6 md:p-8 lg:p-10 rounded-3xl shadow-2xl w-full text-left">
            <h3 className="text-2xl lg:text-3xl font-bold mb-2 lg:mb-4">A Rocha é uma Pessoa</h3>
            <p className="text-lg lg:text-2xl leading-relaxed opacity-90">
              Nós cavamos fundo na Palavra não para nos salvarmos pelo nosso próprio esforço, mas porque descobrimos que a Rocha não é apenas um sistema de regras, é uma Pessoa. Quando as nossas forças humanas fraquejam, <strong>clamamos a Cristo</strong>. Ele sustenta o alicerce quando o vento sopra forte.
            </p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="h-[100dvh] w-full bg-stone-950 flex flex-col lg:flex-row overflow-hidden font-sans p-1 lg:p-2 select-none">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (min-width: 1024px) {
          .lg-writing-vertical {
            writing-mode: vertical-rl;
            text-orientation: mixed;
            transform: rotate(180deg);
          }
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
      
      {panels.map((panel, index) => {
        const isActive = activeIndex === index;
        
        return (
          <div 
            key={panel.id}
            onClick={() => setActiveIndex(index)}
            className={`
              relative transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] 
              rounded-2xl lg:rounded-3xl m-1 overflow-hidden shrink-0
              ${isActive 
                ? `flex-1 min-w-0 ${panel.activeBg}` 
                : `grow-0 basis-14 lg:basis-20 xl:basis-24 cursor-pointer ${panel.bgColor} hover:brightness-95`
              }
            `}
          >
            {/* INACTIVE STATE (Tabs) */}
            <div 
              className={`
                absolute inset-0 flex flex-row lg:flex-col items-center justify-start lg:justify-start
                px-4 py-0 lg:py-10
                transition-opacity duration-500 delay-100
                ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}
              `}
            >
              <div className={`mr-4 lg:mr-0 lg:mb-8 ${panel.accent} [&>svg]:w-6 [&>svg]:h-6 lg:[&>svg]:w-10 lg:[&>svg]:h-10 shrink-0`}>
                {panel.icon}
              </div>
              <h3 className={`lg-writing-vertical text-lg lg:text-2xl font-bold tracking-wider ${panel.textColor} whitespace-nowrap uppercase text-[10px] md:text-sm`}>
                {panel.title}
              </h3>
            </div>

            {/* ACTIVE STATE (Full Content) */}
            <div 
              className={`
                absolute inset-0 p-4 md:p-6 lg:p-8 xl:p-10 overflow-y-auto hide-scrollbar
                transition-opacity duration-700 delay-300
                ${isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'}
              `}
            >
              <div className="absolute top-4 right-4 lg:top-6 lg:right-6 opacity-10 pointer-events-none [&>svg]:w-20 [&>svg]:h-20 lg:[&>svg]:w-36 lg:[&>svg]:h-36">
                {panel.icon}
              </div>
              
              <div className="relative z-10 min-h-full flex flex-col">
                {panel.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SermonInfographic;
