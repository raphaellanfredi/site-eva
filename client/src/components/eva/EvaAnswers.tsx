import { Send, Sparkles } from "lucide-react";

export function EvaAnswers() {
  const suggestions = [
    "Quantos leads qualificados a Eva gerou esta semana?",
    "Quais atendentes estão perdendo mais oportunidades?",
    "Como está a taxa de resposta do meu WhatsApp?",
    "Quais mensagens mais convertem em agendamento?",
    "O que posso ajustar hoje para vender mais?"
  ];

  return (
    <section className="py-24 bg-[#F7F7FB]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-[#050816] sm:text-4xl mb-4">
            Você tem demandas complexas. A Eva responde com precisão.
          </h2>
        </div>

        {/* Chat UI Card */}
        <div className="mx-auto max-w-4xl rounded-[24px] bg-white p-6 md:p-10 shadow-xl shadow-black/5 border border-gray-100 relative overflow-hidden">
          
          {/* Decorative Glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-[#FF1CF7]/10 to-[#FF8A3C]/10 blur-3xl rounded-full pointer-events-none" />

          <div className="flex flex-col h-[500px]">
            
            {/* Header inside card */}
            <div className="text-center mb-10 mt-4">
              <h3 className="text-xl font-semibold text-[#3B3B4F]">
                Pergunte qualquer coisa sobre suas conversas, leads e funil de vendas.
              </h3>
            </div>

            {/* Suggestions Area (Main visual focus) */}
            <div className="flex-1 flex flex-col justify-center items-center gap-3 mb-8">
              {suggestions.map((text, i) => (
                <button 
                  key={i}
                  className="group relative px-5 py-3 rounded-full bg-white border border-gray-200 text-[#6E6E80] text-sm md:text-base shadow-sm hover:shadow-md hover:border-[#FF1CF7]/30 transition-all duration-300 hover:-translate-y-[2px] hover:scale-[1.01]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FF1CF7] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {text}
                  </span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF1CF7]/5 to-[#FF8A3C]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="relative mt-auto">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  placeholder="Pergunte à Eva..." 
                  className="w-full h-14 rounded-2xl bg-[#F7F7FB] border border-gray-200 pl-6 pr-14 text-[#050816] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF1CF7]/20 focus:border-[#FF1CF7]/50 transition-all shadow-inner"
                  readOnly
                />
                <button className="absolute right-3 p-2 rounded-xl bg-[#050816] text-white hover:bg-[#3B3B4F] transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
