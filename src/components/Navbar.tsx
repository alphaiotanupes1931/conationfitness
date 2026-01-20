import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/smalllogo.png";

interface DropdownItem {
  name: string;
  path: string;
}

interface NavItem {
  name: string;
  path?: string;
  dropdown?: DropdownItem[];
}

const navLinks: NavItem[] = [
  { name: "Home", path: "/" },
  { 
    name: "About", 
    dropdown: [
      { name: "Our Story", path: "/about" },
      { name: "Testimonials", path: "/testimonials" },
    ]
  },
  { 
    name: "Services", 
    dropdown: [
      { name: "Fitness", path: "/services#fitness" },
      { name: "Nutrition", path: "/nutrition" },
      { name: "Workout Library", path: "/workouts" },
      { name: "Meal Planner", path: "/meal-planner" },


    ]
  },
  { 
    name: "Community", 
    dropdown: [
      { name: "Events", path: "/events" },
      { name: "Blog", path: "/blog" },
    ]
  },
  { name: "Contact", path: "/contact" },
];

// Desktop Dropdown Component
const DesktopDropdown = ({ item, isActive }: { item: NavItem; isActive: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        className={`font-display text-base tracking-wider transition-colors duration-300 flex items-center gap-1 ${
          isActive ? "text-accent" : "text-primary-foreground hover:text-accent"
        }`}
      >
        {item.name}
        <ChevronDown 
          size={16} 
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} 
        />
      </button>

      {/* Vertical Dropdown */}
      <div 
        className={`absolute top-full left-0 mt-2 min-w-[200px] bg-primary border border-border/20 shadow-xl transition-all duration-300 origin-top ${
          isOpen 
            ? "opacity-100 scale-y-100 translate-y-0" 
            : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
        }`}
      >
        {item.dropdown?.map((subItem) => (
          <Link
            key={subItem.path}
            to={subItem.path}
            className="block px-5 py-3 font-display text-sm tracking-wider text-primary-foreground hover:text-accent hover:bg-secondary/10 transition-colors border-b border-border/10 last:border-b-0"
          >
            {subItem.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

// Mobile Dropdown Component
const MobileDropdown = ({ 
  item, 
  isActive, 
  isExpanded, 
  onToggle, 
  onLinkClick 
}: { 
  item: NavItem; 
  isActive: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onLinkClick: () => void;
}) => {
  return (
    <div className="border-b border-border/10">
      <button
        onClick={onToggle}
        className={`w-full font-display text-xl tracking-wider py-4 px-4 transition-colors flex items-center justify-between ${
          isActive ? "text-accent bg-secondary/10" : "text-primary-foreground"
        }`}
      >
        {item.name}
        <ChevronDown 
          size={20} 
          className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} 
        />
      </button>

      {/* Horizontal/Accordion Dropdown */}
      <div 
        className={`overflow-hidden transition-all duration-300 bg-secondary/5 ${
          isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-wrap px-4 py-3 gap-2">
          {item.dropdown?.map((subItem) => (
            <Link
              key={subItem.path}
              to={subItem.path}
              onClick={onLinkClick}
              className="inline-block px-4 py-2 font-display text-sm tracking-wider text-primary-foreground hover:text-accent bg-primary/50 hover:bg-primary transition-colors rounded"
            >
              {subItem.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setExpandedMobile(null);
  }, [location.pathname]);

  const isPathActive = (item: NavItem): boolean => {
    if (item.path) {
      return location.pathname === item.path;
    }
    if (item.dropdown) {
      return item.dropdown.some(sub => location.pathname === sub.path);
    }
    return false;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={logo} alt="Conation Fitness" className="h-10 md:h-12 w-auto" />
          </Link>

          {/* Centered Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 mx-auto">
            {navLinks.map((item) => (
              item.dropdown ? (
                <DesktopDropdown 
                  key={item.name} 
                  item={item} 
                  isActive={isPathActive(item)} 
                />
              ) : (
                <Link
                  key={item.path}
                  to={item.path!}
                  className={`font-display text-base tracking-wider transition-colors duration-300 ${
                    location.pathname === item.path
                      ? "text-accent"
                      : "text-primary-foreground hover:text-accent"
                  }`}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* Book Now Button */}
          <div className="hidden lg:block flex-shrink-0">
            <Link
              to="/contact"
              className="btn-accent text-sm px-6 py-3"
            >
              BOOK NOW
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden ml-auto text-primary-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden absolute top-20 left-0 right-0 bg-primary border-t border-border/20 transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-[calc(100vh-5rem)] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col py-2">
            {navLinks.map((item) => (
              item.dropdown ? (
                <MobileDropdown
                  key={item.name}
                  item={item}
                  isActive={isPathActive(item)}
                  isExpanded={expandedMobile === item.name}
                  onToggle={() => setExpandedMobile(
                    expandedMobile === item.name ? null : item.name
                  )}
                  onLinkClick={() => setIsOpen(false)}
                />
              ) : (
                <Link
                  key={item.path}
                  to={item.path!}
                  onClick={() => setIsOpen(false)}
                  className={`font-display text-xl tracking-wider py-4 px-4 transition-colors border-b border-border/10 ${
                    location.pathname === item.path
                      ? "text-accent bg-secondary/10"
                      : "text-primary-foreground hover:text-accent hover:bg-secondary/5"
                  }`}
                >
                  {item.name}
                </Link>
              )
            ))}
            <div className="px-4 py-4">
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-accent block text-center"
              >
                BOOK NOW
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};