"use client";

import { useState, useEffect } from "react";
import { Check, Flame, Brain, Target, ShieldCheck, Zap, Star } from "lucide-react";
import Image from "next/image";

function CtaButton({ text, subtext, className = "", href = "https://pay.kiwify.com.br/phkvmdm" }: { text: string, subtext?: string, className?: string, href?: string }) {
  return (
    <a
      href={href}
      className={`group relative flex flex-col items-center justify-center w-full px-6 py-5 bg-[#dc2626] hover:bg-[#b91c1c] text-white font-heading font-bold text-xl md:text-2xl uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_40px_rgba(220,38,38,0.6)] active:scale-95 border-b-4 border-[#991b1b] active:border-b-0 active:mt-1 ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2 text-center leading-tight">
        {text}
      </span>
      {subtext && (
        <span className="relative z-10 text-xs md:text-sm lowercase tracking-normal font-sans font-medium opacity-90 mt-1">
          {subtext}
        </span>
      )}
      <span className="absolute inset-0 rounded-sm animate-pulse bg-white/5 opacity-0 group-hover:opacity-100 pointer-events-none"></span>
    </a>
  );
}

function TestimonialCard({ stars, text, author }: { stars: number, text: string, author: string }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 flex flex-col gap-4">
      <div className="flex text-[#ea580c]">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`w-5 h-5 ${i < stars ? "fill-current" : "text-zinc-700"}`} />
        ))}
      </div>
      <p className="text-zinc-300 text-lg line-clamp-4 leading-relaxed">"{text}"</p>
      <p className="text-zinc-500 font-medium font-heading tracking-wide uppercase mt-auto">— {author}</p>
    </div>
  );
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(15 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex gap-2 text-center text-4xl font-heading font-black text-white px-6 py-3 bg-black shadow-[inset_0_0_15px_rgba(220,38,38,0.2)] border border-[#dc2626]/30">
      <div className="flex flex-col">
        <span className="text-[#dc2626]">{minutes.toString().padStart(2, '0')}</span>
        <span className="text-[10px] uppercase text-zinc-500 tracking-widest mt-1">Min</span>
      </div>
      <span className="text-zinc-700 animate-pulse">:</span>
      <div className="flex flex-col">
        <span className="text-[#dc2626]">{seconds.toString().padStart(2, '0')}</span>
        <span className="text-[10px] uppercase text-zinc-500 tracking-widest mt-1">Seg</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col font-sans bg-[#050505] text-white selection:bg-[#dc2626]/40 overflow-x-hidden">
      
      {/* HEADER ESCASSEZ */}
      <div className="bg-[#dc2626] text-white text-center py-2 px-4 text-xs md:text-sm font-bold tracking-widest uppercase">
        ⚡ ALERTA: Esta página pode ser retirada do ar a qualquer momento.
      </div>

      {/* HERO SECTION */}
      <section className="relative px-6 py-12 md:py-20 lg:py-32 border-b border-zinc-900 bg-black overflow-hidden">
        {/* Fundo abstrato - Direita */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#dc2626]/20 blur-[130px] rounded-full pointer-events-none -translate-y-1/3 translate-x-1/4"></div>
        {/* Fundo abstrato - Esquerda Inferior (Longe do livro) */}
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#ea580c]/10 blur-[120px] rounded-full pointer-events-none translate-y-1/2 -translate-x-1/3 z-0"></div>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start pt-10 gap-12 relative z-10 w-full">
          
          {/* Mockup (Left on Desktop, Top on Mobile) */}
          <div className="flex-1 w-full max-w-[350px] md:max-w-md lg:max-w-none flex justify-center order-1 lg:order-1 relative lg:mt-8 perspective-1000">
            <div className="relative w-full flex justify-center items-center">
              <Image
                src="/mockup.webp"
                alt="Mockup do Protocolo de Guerra"
                width={800}
                height={1000}
                className="w-full max-w-[450px] h-auto object-contain relative z-10 mx-auto drop-shadow-2xl animate-float transition-all duration-[1000ms] ease-out hover:scale-[1.03] hover:-rotate-2 hover:drop-shadow-[0_20px_50px_rgba(220,38,38,0.3)]"
                priority
              />
            </div>
          </div>

          {/* Copy - Text */}
          <div className="flex-1 flex flex-col items-start space-y-8 w-full order-2 lg:order-2">
            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-bold uppercase leading-[0.85] text-white tracking-tighter">
              Protocolo de Guerra <span className="text-[#dc2626] block mt-4 drop-shadow-[0_0_20px_rgba(220,38,38,0.5)]">Contra o Vício Digital</span>
            </h1>
            
            <h2 className="text-xl sm:text-2xl font-medium text-zinc-300 leading-snug border-l-4 border-[#ea580c] pl-4">
              Reconquiste o controle da sua mente e da sua vida em apenas 21 dias.
            </h2>
            
            <div className="text-zinc-400 space-y-4 text-base md:text-lg bg-zinc-900/40 p-6 md:p-8 border border-zinc-800 shadow-[20px_20px_0px_#111]">
              <p><strong className="text-white">Seu cérebro foi sequestrado por estímulos baratos.</strong></p>
              <p>Mas isso pode ser revertido.</p>
              <p>Existe um método direto, brutalmente honesto e cientificamente baseado para recuperar sua motivação, foco e disciplina. <br/><strong className="text-white mt-1 block">E ele começa hoje.</strong></p>
            </div>
            
            <ul className="space-y-4 w-full mt-4">
              {[
                "Recupere sua motivação natural",
                "Elimine estímulos que drenam sua energia",
                "Reprograme sua dopamina",
                "Construa disciplina real",
                "Pare de ser espectador da própria vida"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <Check className="w-6 h-6 text-[#dc2626] flex-shrink-0 mt-0.5" />
                  <span className="text-lg md:text-xl font-medium text-zinc-200">{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="w-full bg-[#111] border border-zinc-800 p-8 text-center mt-6 lg:mt-8 relative overflow-hidden">
               <div className="absolute -right-10 -top-10 w-24 h-24 bg-[#ea580c]/20 blur-[30px] rounded-full"></div>
              <p className="line-through text-zinc-500 text-xl md:text-2xl font-heading mb-1 uppercase tracking-widest">De R$ 49,90</p>
              <p className="text-3xl font-black text-white font-heading uppercase tracking-wide mb-8">
                Hoje por <span className="text-[#ea580c] text-5xl md:text-6xl ml-2 drop-shadow-md">R$ 17,90</span>
              </p>
              
              <CtaButton 
                text="Quero Retomar o Controle Agora" 
                subtext="Acesso imediato • Ebook digital"
                className="animate-[pulse_2.5s_ease-in-out_infinite]"
              />
            </div>
          </div>
          
        </div>
      </section>

      {/* IDENTIFICAÇÃO DO PROBLEMA */}
      <section className="px-6 py-24 md:py-32 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-white leading-tight">
            Seu cérebro está sendo <span className="text-zinc-600 line-through decoration-[#dc2626] decoration-[6px]">hackeado</span> <span className="text-[#ea580c]">drenado.</span>
          </h2>
          
          <div className="space-y-10 text-zinc-300 text-xl md:text-2xl leading-relaxed">
            <p>O excesso de estímulos digitais cria um ciclo devastador em sua mente:</p>
            
            <ul className="space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "falta de motivação",
                "procrastinação",
                "ansiedade",
                "falta de energia",
                "sensação de vazio"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 bg-[#111] p-6 border-l-4 border-zinc-800 hover:border-[#ea580c] transition-colors">
                  <div className="w-2 h-2 rounded-full bg-[#ea580c] shadow-[0_0_10px_#ea580c]" />
                  <span className="font-bold text-white uppercase tracking-widest">{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="bg-black border border-zinc-800 p-10 md:p-16 mt-12 text-center shadow-[15px_15px_0px_#dc2626]">
              <p className="text-4xl md:text-5xl font-heading text-zinc-400 font-bold uppercase tracking-wide">
                Você tenta parar.
              </p>
              <p className="text-4xl md:text-5xl font-heading text-white font-black uppercase tracking-wide mt-4">
                Mas sempre volta.
              </p>
              <p className="mt-8 text-[#ea580c] font-bold tracking-widest text-lg md:text-xl uppercase border-t border-zinc-900 pt-8">
                Isso acontece porque seu cérebro foi condicionado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REVELAÇÃO DO MECANISMO */}
      <section className="px-6 py-32 bg-[#111] border-b border-zinc-900 relative">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#dc2626]/5 blur-[120px] pointer-events-none -translate-y-1/2 -translate-x-1/4"></div>
        <div className="max-w-5xl mx-auto text-center space-y-16 relative z-10">
          <h2 className="font-heading text-5xl md:text-7xl font-black uppercase text-white tracking-tighter">
            Existe um jeito de <br className="hidden md:block"/> <span className="text-[#dc2626]">quebrar o ciclo.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed border-l-4 border-zinc-800 pl-6 text-left">
            O Protocolo 21 é um sistema simples e <strong className="text-white">brutalmente eficaz.</strong> 
            <br/><br/>
            Ele foi desenvolvido com princípios de:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-16">
            {[
              { icon: Brain, label: "Neurociência" },
              { icon: Zap, label: "Dopamina" },
              { icon: Target, label: "Psicologia Comportamental" },
              { icon: Flame, label: "Reconstrução de Hábitos" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center p-4 md:p-8 border border-zinc-800 bg-[#050505] hover:bg-zinc-900 hover:border-[#ea580c] hover:-translate-y-1 transition-all duration-300 gap-4 md:gap-6 text-center h-full">
                <item.icon className="w-12 h-12 md:w-16 md:h-16 text-[#dc2626]" strokeWidth={1.5} />
                <span className="font-heading font-black text-xs sm:text-sm lg:text-lg uppercase tracking-widest text-zinc-200 leading-tight md:leading-snug break-words hyphens-auto">{item.label}</span>
              </div>
            ))}
          </div>
          
          <div className="inline-block px-8 py-4 bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold uppercase tracking-widest text-lg md:text-xl mt-8">
            Tudo condensado em um protocolo direto.
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS CLAROS */}
      <section className="px-6 py-24 md:py-32 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-5xl md:text-7xl font-black uppercase text-center mb-20 text-white tracking-tighter">
            O que você <span className="text-[#ea580c]">vai aprender</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {[
              "Como destruir gatilhos mentais",
              "Como restaurar sua dopamina",
              "Como recuperar foco extremo",
              "Como construir disciplina mental",
              "Como eliminar recaídas"
            ].map((beneficio, idx) => (
              <div key={idx} className="flex gap-6 items-center bg-[#111] p-6 md:p-8 border border-zinc-900 hover:border-[#dc2626]/50 transition-colors">
                <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-[#dc2626]/10 text-[#dc2626] font-heading font-black text-3xl">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wider text-zinc-100">{beneficio}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-20 w-full max-w-xl mx-auto">
             <CtaButton 
                text="Quero Aprender Isso Agora" 
                className="py-6 text-2xl shadow-[0_0_30px_rgba(220,38,38,0.2)]" 
             />
          </div>
        </div>
      </section>

      {/* TRANSFORMAÇÃO */}
      <section className="px-6 py-32 bg-[#dc2626] border-y-8 border-black shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
        
        <div className="max-w-4xl mx-auto text-center space-y-16 relative z-10">
          <h2 className="font-heading text-6xl md:text-[6rem] font-black uppercase text-white drop-shadow-[5px_5px_0_#000] tracking-tighter leading-[0.85]">
            Imagine sua <br/>vida assim:
          </h2>
          
          <div className="text-3xl md:text-5xl font-heading font-black uppercase text-black space-y-8 flex flex-col items-center">
            <span className="block border-b-8 border-black/20 pb-4">Acordar com energia.</span>
            <span className="block border-b-8 border-black/20 pb-4 text-white drop-shadow-[2px_2px_0_#000]">Ter foco.</span>
            <span className="block border-b-8 border-black/20 pb-4">Sentir motivação real novamente.</span>
            <span className="block border-b-8 border-black/20 pb-4 text-white drop-shadow-[2px_2px_0_#000]">Parar de desperdiçar horas da sua vida.</span>
          </div>

          <div className="mt-16 bg-black text-white font-black text-3xl md:text-5xl uppercase tracking-widest inline-block px-12 py-8 rotate-1 shadow-[15px_15px_0_rgba(255,255,255,0.2)]">
            Esse é o objetivo do Protocolo 21.
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section className="px-6 py-32 bg-[#050505] border-b border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-6">
             <h2 className="font-heading text-5xl md:text-7xl font-black uppercase text-white tracking-tighter">
               Resultados <span className="text-zinc-600 block text-3xl md:text-5xl mt-2">de quem aplicou</span>
             </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard 
              stars={5} 
              text="Eu não esperava que um ebook fosse tão direto. Em 10 dias eu já sentia minha cabeça mais clara." 
              author="Rafael M." 
            />
            <TestimonialCard 
              stars={5} 
              text="O protocolo dos 21 dias foi a primeira coisa que realmente funcionou pra mim." 
              author="Lucas T." 
            />
            <TestimonialCard 
              stars={4} 
              text="O capítulo sobre dopamina abriu minha mente completamente." 
              author="Felipe A." 
            />
            <TestimonialCard 
              stars={5} 
              text="Minha produtividade no trabalho praticamente dobrou depois que comecei." 
              author="Diego S." 
            />
            <TestimonialCard 
              stars={5} 
              text="Eu estava preso nesse ciclo há anos. Esse livro foi o empurrão que eu precisava." 
              author="André P." 
            />
            <TestimonialCard 
              stars={4} 
              text="Simples, direto e brutalmente honesto." 
              author="Gustavo R." 
            />
          </div>
          
          <div className="mt-20 w-full max-w-xl mx-auto">
             <CtaButton 
                text="Quero Ver Isso Funcionar Para Mim" 
             />
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <section className="px-6 py-32 bg-[#111] text-center border-b border-zinc-900 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/30 to-[#111] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto flex flex-col items-center space-y-12 relative z-10 w-full">
          <h2 className="font-heading text-5xl md:text-6xl font-black uppercase text-white tracking-wide border-2 border-white px-8 py-4 inline-block">
            Oferta Especial <br/><span className="text-[#ea580c]">de Lançamento</span>
          </h2>
          
          <div className="bg-black border-4 border-zinc-800 p-10 md:p-16 shadow-[0_0_100px_rgba(234,88,12,0.15)] w-full max-w-2xl">
            <div className="mb-8 p-4 bg-zinc-900 border border-zinc-800 inline-block">
              <p className="text-2xl text-zinc-500 line-through font-heading uppercase">Preço original: R$ 49,90</p>
            </div>
            
            <p className="text-zinc-400 font-bold uppercase tracking-widest text-lg md:text-xl mb-6">Preço atual:</p>
            
            <div className="text-[5rem] md:text-[7rem] font-heading font-black text-[#dc2626] leading-none mb-12 drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]">
              R$ 17,90
            </div>
            
            <div className="w-full">
              <CtaButton text="Começar Agora" className="py-8 text-3xl" />
            </div>
            
            <div className="mt-10 flex justify-center items-center gap-3 text-zinc-400 text-lg font-medium font-heading uppercase tracking-widest">
              <ShieldCheck className="w-6 h-6 text-green-500" /> Compra 100% Segura e Garantida
            </div>
          </div>
        </div>
      </section>

      {/* CUPOM SECRETO */}
      <section className="px-6 py-24 bg-[#ea580c] border-y-8 border-black shadow-[0_0_50px_rgba(234,88,12,0.3)] relative overflow-hidden">
        {/* Striped overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#000_10px,#000_20px)] pointer-events-none"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-left space-y-8">
            <div className="bg-black text-white px-6 py-3 inline-block font-heading font-black text-3xl md:text-4xl uppercase tracking-widest -rotate-2 shadow-[8px_8px_0_#fff]">
              Liberei Um Cupom Nunca Visto
            </div>
            
            <p className="text-black text-2xl md:text-3xl font-black uppercase leading-snug border-l-8 border-black pl-6">
              Se você chegou até aqui, eu realmente quero que você saia desse ciclo agora. <br/><br/>
              <span className="text-white drop-shadow-[2px_2px_0_#000]">Por isso liberei um cupom secreto por tempo limitado.</span>
            </p>
          </div>

          <div className="flex-1 w-full flex flex-col items-center">
            <div className="bg-white text-black w-full p-8 md:p-12 border-8 border-black border-dashed flex flex-col items-center">
              <div className="uppercase font-black text-zinc-500 text-xl md:text-2xl mb-4 tracking-widest">45% OFF</div>
              <div className="font-mono text-5xl md:text-6xl font-black tracking-widest mb-6 text-[#dc2626]">
                PROTOCOLO21
              </div>
              <div className="text-2xl md:text-3xl font-bold uppercase border-t-4 border-black pt-6 w-full text-center">
                Preço Final: <span className="font-black text-4xl md:text-5xl ml-2 block mt-2 text-[#000]">R$ 9,85</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 w-full mt-10">
              <Countdown />
              <p className="text-black font-black uppercase tracking-widest text-sm md:text-base text-center">
                Esse cupom pode sair do ar a qualquer momento.
              </p>
              <CtaButton 
                text="Usar Cupom Agora" 
                className="mt-4 bg-black hover:bg-zinc-900 border-b-zinc-800 text-white shadow-[0_15px_40px_rgba(0,0,0,0.6)] !border-0 py-6 text-2xl" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* URGÊNCIA & CTA FINAL */}
      <section className="px-6 py-32 md:py-48 bg-[#050505] border-b border-zinc-950">
        <div className="max-w-5xl mx-auto text-center space-y-16">
          <h2 className="font-heading text-6xl md:text-7xl lg:text-[6rem] font-black uppercase text-white tracking-tighter leading-[0.9]">
            Cada dia <span className="text-zinc-600 block mt-2 mb-2">nesse ciclo</span> <span className="text-[#dc2626]">custa sua energia.</span>
          </h2>
          
          <p className="text-3xl md:text-4xl font-heading text-zinc-400 font-bold uppercase tracking-wide max-w-3xl mx-auto border-t border-b border-zinc-800 py-8">
            Você pode continuar preso. <br/>
            <span className="text-white mt-4 block">Ou pode recuperar o controle hoje.</span>
          </p>

          <div className="bg-[#111] border border-zinc-800 p-10 md:p-16 mt-16 space-y-12 w-full max-w-4xl mx-auto shadow-[0_40px_80px_rgba(220,38,38,0.1)]">
            <h3 className="font-heading text-5xl md:text-6xl font-black uppercase text-white tracking-tighter">
              Retome o controle <span className="text-[#ea580c] block mt-2">da sua vida.</span>
            </h3>
            
            <div className="max-w-xl mx-auto w-full">
              <CtaButton 
                href="https://pay.kiwify.com.br/phkvmdm"
                text="Quero Começar o Protocolo Agora" 
                className="py-8 text-2xl md:text-3xl animate-[pulse_3s_ease-in-out_infinite]"
              />
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 md:gap-10 opacity-40 grayscale mt-10">
              <span className="text-base md:text-lg font-bold tracking-widest uppercase text-white">Cartão</span>
              <span className="text-base md:text-lg font-bold tracking-widest uppercase text-white">Pix</span>
              <span className="text-base md:text-lg font-bold tracking-widest uppercase text-white">Boleto</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-16 bg-black text-center text-zinc-500 space-y-6">
        <Image 
           src="/book.png" 
           alt="Mockup do Protocolo de Guerra" 
           width={100} 
           height={150} 
           className="w-24 h-auto object-contain mx-auto grayscale opacity-20"
        />
        <div className="space-y-4">
          <p className="text-xs md:text-sm uppercase tracking-widest font-black text-zinc-400">Protocolo 21 © 2026. Todos os direitos reservados.</p>
          <p className="text-xs uppercase tracking-widest font-bold">Produto digital • Acesso imediato após pagamento no email cadastrado.</p>
        </div>
        <p className="text-[10px] max-w-3xl mx-auto text-zinc-700 mt-12 leading-relaxed tracking-wider">
          Este site não é afiliado ao Facebook ou a qualquer entidade corporativa da Meta Inc. 
          Uma vez que você sai do Facebook, a responsabilidade não é deles e sim do nosso site.
          Os resultados variam de pessoa para pessoa, assim como a aplicação do método.
        </p>
      </footer>

    </main>
  );
}
