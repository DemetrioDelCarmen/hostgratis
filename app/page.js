import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-[#781D45] selection:text-white">

      {/* Navegación */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-gray-100">
        <div className="flex items-center gap-3">
          {/* Aquí puedes colocar la etiqueta <Image /> con el logo real */}
          <div className="w-10 h-10 bg-[#781D45] rounded-xl flex items-center justify-center text-white font-serif italic text-xl shadow-md">
            Ds
          </div>
          <span className="text-2xl font-bold tracking-tight text-black">
            Desarrollalab
          </span>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500">
          <a href="#" className="hover:text-[#781D45] transition-colors">Inicios</a>
          <a href="#" className="hover:text-[#781D45] transition-colors">Servicios</a>
          <a href="#" className="hover:text-[#781D45] transition-colors">Nosotros</a>
        </div>

        <button className="bg-[#781D45] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#5a1533] transition-all shadow-sm hover:shadow-md">
          Contacto
        </button>
      </nav>

      {/* Sección Hero */}
      <main className="flex flex-col items-center justify-center text-center px-4 pt-32 pb-24 max-w-5xl mx-auto">

        {/* Etiqueta superior */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50/50 text-[#781D45] text-sm font-semibold mb-8 border border-pink-100">
          <span className="flex h-2 w-2 rounded-full bg-[#781D45] animate-pulse"></span>
          Soluciones Tecnológicas
        </div>

        {/* Título Principal */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-black mb-8 leading-tight">
          Desarrollo digital llevado al <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#781D45] to-[#b32b67]">siguiente nivel</span>
        </h1>

        {/* Subtítulo */}
        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mb-12 leading-relaxed">
          Transformamos ideas en productos digitales de alto impacto. Diseño minimalista, código limpio y resultados escalables para tu negocio.
        </p>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="bg-black text-white px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Comenzar proyecto
          </button>
          <button className="px-8 py-3.5 rounded-full font-medium text-gray-700 border border-gray-200 hover:border-[#781D45] hover:text-[#781D45] transition-all bg-white shadow-sm">
            Ver portafolio
          </button>
        </div>

      </main>

      {/* Footer sencillo */}
      <footer className="text-center py-8 text-sm text-gray-400">
        <p>© {new Date().getFullYear()} Desarrollalab. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}