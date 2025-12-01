import { CheckCircle2, Bot, LifeBuoy } from "lucide-react";

export function EvaCaptain() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="grid gap-8 md:grid-cols-2">
          
          {/* Column 1 - EVA */}
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#050816] to-[#1a1d2d] p-8 md:p-12 text-white shadow-2xl group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF1CF7] opacity-10 blur-[80px] rounded-full group-hover:opacity-20 transition-opacity duration-700" />
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 backdrop-blur-md">
                <Bot className="h-6 w-6 text-[#FF1CF7]" />
              </div>
              
              <h2 className="text-3xl font-bold mb-6 leading-tight">
                EVA: sua superinteligência de atendimento e vendas
              </h2>
              
              <ul className="space-y-6 text-gray-300 mt-auto">
                <li className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#FF1CF7] flex-shrink-0" />
                  <span className="text-lg">Atende em múltiplos canais (WhatsApp, Instagram, site).</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#FF1CF7] flex-shrink-0" />
                  <span className="text-lg">Segmenta leads, qualifica oportunidades e dispara rotinas automáticas.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#FF1CF7] flex-shrink-0" />
                  <span className="text-lg">Entrega uma experiência de alto padrão para seus clientes — mesmo com equipe enxuta.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2 - Captain */}
          <div className="relative overflow-hidden rounded-[32px] bg-white border border-gray-100 p-8 md:p-12 shadow-xl group hover:shadow-2xl transition-all duration-500">
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FF8A3C] opacity-5 blur-[80px] rounded-full" />
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="h-12 w-12 rounded-2xl bg-[#FFF4E5] flex items-center justify-center mb-6">
                <LifeBuoy className="h-6 w-6 text-[#FF8A3C]" />
              </div>
              
              <div className="mb-6">
                <span className="inline-block py-1 px-3 rounded-full bg-[#FF8A3C]/10 text-[#FF8A3C] text-xs font-bold uppercase tracking-wider mb-3">
                  Suporte de Elite
                </span>
                <h2 className="text-3xl font-bold text-[#050816] leading-tight">
                  Captain: a IA que apoia você e sua equipe
                </h2>
              </div>

              <ul className="space-y-6 text-[#3B3B4F] mt-auto">
                <li className="flex gap-3 items-start">
                  <div className="h-6 w-6 rounded-full bg-[#FFF4E5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#FF8A3C] font-bold text-sm">1</span>
                  </div>
                  <span className="text-lg">Central de ajuda inteligente para sua operação.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="h-6 w-6 rounded-full bg-[#FFF4E5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#FF8A3C] font-bold text-sm">2</span>
                  </div>
                  <span className="text-lg">Responde dúvidas sobre configurações, fluxos e integrações da Eva.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="h-6 w-6 rounded-full bg-[#FFF4E5] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#FF8A3C] font-bold text-sm">3</span>
                  </div>
                  <span className="text-lg">Garante ordem, documentação viva e onboarding contínuo.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
