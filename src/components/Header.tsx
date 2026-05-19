import { BookOpen, Map, Download, BrainCircuit } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-[#F2F4F4] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-[#1A252F]">المعلم الآلي</h1>
          <img 
            src="/src/assets/images/teacher_app_logo_1779185717795.png" 
            alt="Logo" 
            className="h-11 w-11 object-contain rounded-xl"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-[#5D6D7E] font-medium">
          <a href="#" className="hover:text-[#48C9B0] transition-colors">عن التطبيق</a>
          <a href="#" className="hover:text-[#48C9B0] transition-colors">المستويات</a>
          <a href="#" className="hover:text-[#48C9B0] transition-colors">الموارد</a>
        </nav>

        <button className="bg-[#1A252F] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#2C3E50] transition-colors">
          دخول المعلم
        </button>
      </div>
    </header>
  );
}
