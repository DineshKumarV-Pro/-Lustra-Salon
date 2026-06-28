import { Phone, MessageCircle } from "lucide-react";
import { LUSTRA, waLink } from "@/lib/lustra";

export function FloatingCTA() {
  return (
    <div className="lg:hidden fixed inset-x-3 bottom-3 z-40">
      <div className="rounded-full glass-card shadow-elegant grid grid-cols-2 gap-2 p-2">
        <a
          href={LUSTRA.phoneHref}
          className="flex items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-medium"
        >
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href={waLink("Hi Lustra Salon, I'd like to book an appointment.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white py-3 text-sm font-medium"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
