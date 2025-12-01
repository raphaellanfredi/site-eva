import { Linkedin, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md bg-gradient-to-br from-[#FF1CF7] to-[#FF8A3C]" />
              <span className="text-lg font-bold tracking-tight text-[#050816]">Eva Inteligência</span>
            </div>
            <div className="flex gap-4 text-[#6E6E80]">
              <a href="#" className="hover:text-[#FF1CF7] transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="hover:text-[#FF1CF7] transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-[#FF1CF7] transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#050816]">Produtos</h4>
            <ul className="space-y-2 text-sm text-[#6E6E80]">
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Eva</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Captain</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Eva Club</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Prospecção Infinita</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#050816]">Recursos</h4>
            <ul className="space-y-2 text-sm text-[#6E6E80]">
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Base de Conhecimento</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#050816]">Empresa</h4>
            <ul className="space-y-2 text-sm text-[#6E6E80]">
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Sobre</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-[#FF1CF7] transition-colors">Termos de Uso</a></li>
            </ul>
          </div>

        </div>
        
        <div className="mt-16 border-t border-gray-100 pt-8 text-center text-sm text-[#6E6E80]">
          © 2024 Eva Inteligência. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
