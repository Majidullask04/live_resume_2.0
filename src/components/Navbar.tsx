import { useState, type FC, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING_SNAPPY } from "../animations/ui-animations";
import { goToAnchor } from "../helpers/scroll";
import { HERO, NAV_ITEMS, NAV_SCROLLED_AT } from "../portfolio-data";
import { useActiveSection } from "../hooks/use-active-section";
import { useScrolled } from "../hooks/use-scrolled";

const ArrowIcon: FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-3.5 w-3.5 -rotate-45"
    aria-hidden
  >
    <path d="M5 12h14" />
    <path d="M13 5l7 7-7 7" />
  </svg>
);

interface NavLinkProps {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}

const NavLink: FC<NavLinkProps> = ({ href, label, active, onClick }) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      event.preventDefault();
      goToAnchor(href);
    }
    onClick?.();
  };

  return (
    <li className="nav-li relative">
      <a
        href={href}
        onClick={handleClick}
        aria-current={active ? "page" : undefined}
        className={`nav-link relative ${active ? "text-white" : ""}`}
      >
        {label}
        {active && (
          <motion.span
            layoutId="active-nav"
            transition={SPRING_SNAPPY}
            className="absolute -bottom-1 left-0 right-0 mx-auto h-px w-6 bg-gradient-to-r from-coral to-lavender"
          />
        )}
      </a>
    </li>
  );
};

const HireMeButton: FC<{ onClick?: () => void; full?: boolean }> = ({
  onClick,
  full,
}) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    goToAnchor("#contact");
    onClick?.();
  };

  return (
    <a
      href="#contact"
      onClick={handleClick}
      className={`group relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pl-4 pr-1.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 ${
        full ? "w-full justify-between" : ""
      }`}
    >
      <span>Hire Me</span>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary transition-transform duration-300 group-hover:translate-x-0.5">
        <ArrowIcon />
      </span>
    </a>
  );
};

export const Navbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolled(NAV_SCROLLED_AT);
  const active = useActiveSection();

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    goToAnchor("#home");
  };

  return (
    <header
      className={`reveal-down fixed inset-x-0 top-0 z-30 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-primary/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="c-space">
        <div className="flex items-center justify-between py-3">
          <a
            href="#home"
            onClick={handleBrandClick}
            className="group flex items-center gap-2 text-base font-semibold tracking-tight text-white"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-royal to-coral text-sm font-black text-white shadow-lg shadow-coral/20 transition-transform group-hover:scale-105">
              {HERO.name.charAt(0)}
            </span>
            <span className="hidden sm:inline">{HERO.name}</span>
          </a>

          <nav className="hidden sm:flex">
            <ul className="nav-ul">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  {...item}
                  active={active === item.href}
                />
              ))}
            </ul>
          </nav>

          <div className="hidden items-center sm:flex">
            <HireMeButton />
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="flex cursor-pointer text-neutral-300 hover:text-white sm:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="h-6 w-6"
              alt=""
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="block overflow-hidden border-t border-white/10 bg-primary/90 text-center backdrop-blur-xl sm:hidden"
          >
            <nav className="py-5">
              <ul className="nav-ul">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.href}
                    {...item}
                    active={active === item.href}
                    onClick={() => setIsOpen(false)}
                  />
                ))}
              </ul>
              <div className="mt-4 px-6">
                <HireMeButton full onClick={() => setIsOpen(false)} />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
