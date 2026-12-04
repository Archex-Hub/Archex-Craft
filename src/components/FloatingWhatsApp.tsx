import { WHATSAPP_URL } from "@/data/site-content";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with founder on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed right-4 bottom-4 z-30 flex h-13 w-13 items-center justify-center rounded-full border border-[#25D366]/55 bg-[#120918]/90 text-[#25D366] backdrop-blur-md transition-colors duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:text-midnight-teal sm:right-6 sm:bottom-6 sm:h-14 sm:w-14 animate-whatsapp-breathe"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-[#25D366]/60 animate-whatsapp-halo"
      />
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="relative h-6 w-6 transition-transform duration-300 group-hover:scale-105 sm:h-7 sm:w-7"
      >
        <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.97 9.97 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2Zm5.83 14.18c-.25.7-1.44 1.34-2 1.41-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.77.83 2.07.98.3.15.51.23.58.35.08.13.08.73-.17 1.43Z" />
      </svg>
    </a>
  );
}
