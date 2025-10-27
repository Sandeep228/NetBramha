import { useState, useRef, useEffect } from "react";
import HamburgerMenu from "../assets/hamburger-menu.svg";
import Help from "../assets/help.svg";
import Language from "../assets/language.svg";
import Logout from "../assets/logout.svg";
import User from "../assets/user.svg";
import ExpandMore from "../assets/expand-more.svg";

export default function Navbar(props) {
  const { handleMobileMenuClick, isSidebarOpen } = props;
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const dropdownRef = useRef(null);

  const handleLanguageClick = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleLanguageSelect = (lang) => {
    setSelectedLanguage(lang);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 md:pl-[260px] border-b border-custom-grey" role="navigation">
      <div className="bg-white lg:pr-8 max-w-[1106px] mx-auto">
        <div className="flex h-[60px] items-center px-5">
          <button
            className="md:hidden flex items-center justify-center focus:outline-none"
            aria-label="mobile-sidebar"
            aria-expanded={isSidebarOpen}
            onClick={handleMobileMenuClick}
          >
            <img src={HamburgerMenu} width={24} height={24} alt="menu" />
          </button>

          <div className="ml-auto flex items-center gap-2 sm:gap-6">
            {/* How it Works */}
            <div className="flex items-center gap-[6px] cursor-pointer">
              <img src={Help} width={22} height={22} alt="help" />
              <span className="text-primary-black hidden sm:inline-block">How It Works</span>
            </div>

            {/* Language Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <div
                className="flex items-center gap-[6px] cursor-pointer select-none"
                onClick={handleLanguageClick}
              >
                <img src={Language} width={22} height={22} alt="language" />
                <span className="text-primary-black hidden sm:inline-block">{selectedLanguage}</span>
                <img
                  src={ExpandMore}
                  width={8}
                  height={8}
                  className={`mt-[2px] transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : "rotate-0"
                  }`}
                  alt="expand"
                />
              </div>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-md z-40">
                  {["English", "Hindi"].map((lang) => (
                    <div
                      key={lang}
                      className={`px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer ${
                        selectedLanguage === lang ? "font-medium text-blue-600" : "text-gray-700"
                      }`}
                      onClick={() => handleLanguageSelect(lang)}
                    >
                      {lang}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* My Account */}
            <div className="flex items-center gap-[6px] cursor-pointer">
              <img src={User} width={22} height={22} alt="user" />
              <span className="text-primary-black hidden sm:inline-block">My Account</span>
            </div>

            {/* Logout */}
            <div className="flex items-center gap-[6px] cursor-pointer">
              <img src={Logout} width={22} height={22} alt="logout" />
              <span className="text-primary-black hidden sm:inline-block">Logout</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
