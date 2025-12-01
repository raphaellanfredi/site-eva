import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#FF1CF7] to-[#FF8A3C]" />
          <span className="text-xl font-bold tracking-tight text-[#050816]">Eva Inteligência</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#3B3B4F]">
          <a href="#" className="hover:text-[#FF1CF7] transition-colors">Produto</a>
          <a href="#" className="hover:text-[#FF1CF7] transition-colors">Soluções</a>
          <a href="#" className="hover:text-[#FF1CF7] transition-colors">Preços</a>
          <a href="#" className="hover:text-[#FF1CF7] transition-colors">Sobre nós</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:block text-sm font-medium text-[#3B3B4F] hover:text-[#FF1CF7] transition-colors">
            Login
          </a>
          <Button className="hidden md:flex bg-[#050816] text-white hover:bg-[#3B3B4F] rounded-full px-6">
            Agendar Demo
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
