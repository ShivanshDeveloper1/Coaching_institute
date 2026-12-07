
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "../components/site-shell";
import { AuthProvider } from "@/context/AuthContext";
import WhatsAppButton from "@/components/WhatsAppButton";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ConceptnSolution | Coaching Institute",
  description:
    "Modern coaching institute website for school preparation, foundation courses, and JEE/NEET guidance.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className={plusJakarta.className}>
        <AuthProvider>
          <SiteShell>
            <WhatsAppButton />
            {children}
          </SiteShell>
        </AuthProvider>

        {/* Website Payment Notice Overlay */}
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-950/95 px-5 py-8">
          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-white p-7 text-center shadow-2xl sm:p-10">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
            </div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              AM Growth
            </p>

            <h1 className="mb-5 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
              Website Temporarily Paused
            </h1>

            <p className="mb-5 text-base leading-7 text-slate-600">
              This website is currently on hold by AM Growth due to an
              outstanding payment.
            </p>

            <div className="mb-6 rounded-xl bg-slate-50 p-5">
              <p className="text-sm leading-7 text-slate-700">
                We have received 50% of the agreed payment, while the
                remaining 50% is still pending.
              </p>
            </div>

            <p className="mb-7 text-sm leading-7 text-slate-600">
              Once the outstanding payment is received, AM Growth will
              proceed with making the website fully live and accessible.
            </p>

            <div className="border-t border-slate-200 pt-5">
              <p className="text-sm font-bold text-slate-900">
                AM Growth
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Thank you for your understanding.
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
