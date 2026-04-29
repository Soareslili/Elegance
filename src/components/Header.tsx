import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react";

const navItems = [
    { name: "Início", href: "/" },
    { name: "Produtos", href: "/shop" },
    { name: "Coleções", href: "/about" },
    { name: "Tendência", href: "/trend" },
    { name: "Blog", href: "/blog" },
    { name: "Contato", href: "/contact" },
];

const Header = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
        <header className="fixed top-0 w-full z-50 bg-primary">

            {/* Linha superior: logo + ícones */}
            <div className=" flex items-center justify-between max-w-7xl mx-auto px-8 py-4">
                <h1 className="text-3xl font-semibold tracking-widest font-serif">
                    ÉLEGANCE
                </h1>
                <div className="flex items-center gap-6">
                    <User size={20} className="cursor-pointer hover:opacity-60 transition-opacity" />
                    <Search size={20} className="cursor-pointer hover:opacity-60 transition-opacity" />
                    <ShoppingCart size={20} className="cursor-pointer hover:opacity-60 transition-opacity" />
                </div>
            </div>

            <div className="flex md:hidden items-center gap-4">
               
                <button
                    onClick={() => setIsMenuOpen((v) => !v)}
                    aria-label="Abrir menu"
                >
                    {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Divisória */}
            <hr className="border-t border-gray-200" />

            {/* Nav */}
            <nav className="hidden md:flex items-center justify-center gap-10 py-4">
                {navItems.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        className="text-sm text-gray-800 hover:text-gray-500 transition-colors duration-300 tracking-wide"
                    >
                        {item.name}
                    </a>
                ))}
            </nav>

            {/* Divisória inferior */}
            <hr className="hidden md:block border-t border-gray-200" />

    

            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 shadow-md py-4">
                    <nav className="flex flex-col items-center gap-4">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="text-sm text-gray-800 hover:text-gray-500 transition-colors duration-300 tracking-wide"
                            >
                                {item.name}
                            </a>
                        ))}
                    </nav>
                </div>
            )}

            { }

        </header>
    );
};

export default Header;