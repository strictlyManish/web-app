import {
  AudioLines,
  AudioWaveform,
  CircleUserRound,
  Heart,
  House,
} from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  useEffect(() => {
    const menu = document.getElementById("menu");
    const openBtn = document.getElementById("openMenu");
    const closeBtn = document.getElementById("closeMenu");

    openBtn?.addEventListener("click", () => {
      menu.style.width = "100%";
    });

    closeBtn?.addEventListener("click", () => {
      menu.style.width = "0%";
    });
  }, []);

  return (
    <>
      <header className="hidden md:flex items-center justify-between px-5 py-3 md:py-4 shadow max-w-xl rounded-full mx-auto w-full bg-white/10 backdrop-blur-lg border border-white/20 fixed top-4 left-1/2 -translate-x-1/2 z-50">
        <a href="/" className="font-semibold bg-pink-600 p-2 rounded-full">
          <AudioWaveform />
        </a>

        <nav className="flex gap-8 text-gray-300 text-sm font-normal">
          <a className="hover:text-gray-600" href="#">
            <House />
          </a>
          <a className="hover:text-gray-600" href="#">
            <AudioLines />
          </a>
          <a className="hover:text-gray-600" href="#">
            <Heart />
          </a>
          <a className="hover:text-gray-600" href="/profile">
            <CircleUserRound />
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="size-8 flex items-center justify-center hover:bg-white/20 transition border border-white/20 rounded-md">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path
                d="M7.5 10.39a2.889 2.889 0 1 0 0-5.779 2.889 2.889 0 0 0 0 5.778M7.5 1v.722m0 11.556V14M1 7.5h.722m11.556 0h.723"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <a className="bg-gray-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-700 transition">
            Sign up
          </a>
        </div>
      </header>

      {/* Mobile Bottom Navbar */}
      <nav className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] rounded-3xl bg-white/8 backdrop-blur-lg border border-white/20 px-6 py-5 flex justify-between items-center z-50 shadow-lg">
        <a className="text-sm font-medium" href="#">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-house"
          >
            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
            <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
        </a>

        <a className="text-sm font-medium" href="#">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-disc-3"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M6 12c0-1.7.7-3.2 1.8-4.2" />
            <circle cx="12" cy="12" r="2" />
            <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />
          </svg>
        </a>

        <a
          className="text-sm font-medium bg-pink-500 px-2 py-2 rounded-full"
          href="#"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-circle-plus-icon lucide-circle-plus"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12h8" />
            <path d="M12 8v8" />
          </svg>
        </a>
        <button id="openMenu" className="text-gray-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-gallery-horizontal-end"
          >
            <path d="M2 7v10" />
            <path d="M6 5v14" />
            <rect width="12" height="18" x="10" y="3" rx="2" />
          </svg>
        </button>
        <button onClick={() => navigate("/profile")} className="text-gray-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-circle-user-round-icon lucide-circle-user-round"
          >
            <path d="M18 20a6 6 0 0 0-12 0" />
            <circle cx="12" cy="10" r="4" />
            <circle cx="12" cy="12" r="10" />
          </svg>
        </button>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <div
        id="menu"
        className="md:hidden fixed top-0 left-0 h-full w-0 overflow-hidden transition-[width] bg-white/10 backdrop-blur-xl border-r border-white/20 flex flex-col items-center justify-center gap-8 text-lg z-50"
      >
        <a href="#">Products</a>
        <a href="#">Customer Stories</a>
        <a href="#">Pricing</a>
        <a href="#">Docs</a>

        <button id="closeMenu" className="mt-6 text-gray-700">
          ✕ Close
        </button>
      </div>
    </>
  );
}

export default Navbar;
