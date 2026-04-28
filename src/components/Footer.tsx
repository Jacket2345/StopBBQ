export function Footer() {
  return (
    <footer className="relative z-10 border-t border-brown-900 bg-charcoal-900 py-12 px-6 text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        <h3 className="font-serif text-2xl tracking-widest text-lava-500 uppercase">Stop BBQ</h3>
        <p className="font-sans text-sm text-gray-500 tracking-wide">
          Av. de las Hortensias 49, Bonao, Rep. Dom.
        </p>
        <div className="h-[1px] w-full max-w-xs bg-gradient-to-r from-transparent via-brown-800 to-transparent"></div>
        <p className="font-sans text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Stop BBQ. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
