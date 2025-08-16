import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useTheme } from "./ui/ThemeProvider";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Home, User, FolderOpen, BookOpen, Mail, Settings, Moon, Sun, LogIn, LogOut, Menu } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/#about", label: "About", icon: User },
    { href: "/#projects", label: "Projects", icon: FolderOpen },
    { href: "/#blog", label: "Blog", icon: BookOpen },
    { href: "/#contact", label: "Contact", icon: Mail },
  ];

  const handleScrollToSection = (href: string) => {
    if (href.startsWith("/#")) {
      // If we're on admin page, navigate to home first
      if (location === "/admin") {
        window.location.href = href;
        return;
      }
      const id = href.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      }
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 glassmorphism z-50 flex items-center justify-between px-4">
        <Link href="/" data-testid="link-home">
          <h1 className="text-lg font-bold text-primary text-glow">
            AM
          </h1>
        </Link>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-mobile-menu"
          className="text-white hover:text-primary"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* Sidebar Navigation */}
      <nav className={`fixed left-0 top-0 h-screen w-20 md:w-72 glassmorphism z-40 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`} data-testid="navigation">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link href="/" data-testid="link-home">
            <h1 className="text-2xl font-bold text-primary text-glow hidden md:block">
              Abakar M. Mallah
            </h1>
            <h1 className="text-2xl font-bold text-primary text-glow md:hidden text-center">
              AM
            </h1>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => {
                  handleScrollToSection(item.href);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive(item.href) 
                    ? 'bg-primary-light text-primary neon-glow' 
                    : 'text-gray-300 hover:text-primary hover:bg-white/5'
                }`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <IconComponent className="w-5 h-5 flex-shrink-0" />
                <span className="ml-3 hidden md:block font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          {isAuthenticated ? (
            <>
              <Link href="/admin" data-testid="link-admin">
                <Button className="w-full bg-primary hover:bg-primary-dark text-black font-medium">
                  <Settings className="w-4 h-4 md:mr-2" />
                  <span className="hidden md:inline">Admin</span>
                </Button>
              </Link>
              <Button
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:text-white"
                onClick={() => window.location.href = "/api/logout"}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4 md:mr-2" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </>
          ) : (
            <Button
              className="w-full bg-secondary hover:bg-secondary-dark text-black font-medium"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-login"
            >
              <LogIn className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Login</span>
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            data-testid="button-theme-toggle"
            className="w-full text-gray-300 hover:text-white"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4 md:mr-2" />
            ) : (
              <Sun className="h-4 w-4 md:mr-2" />
            )}
            <span className="hidden md:inline">Theme</span>
          </Button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-30" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
