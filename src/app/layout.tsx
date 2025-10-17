import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { InteractiveBackground } from "@/components/ui/particle-background";
import { Toaster } from "@/components/ui/toaster";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FirebaseClientProvider } from "@/firebase";

export const metadata: Metadata = {
  title: "Tinkerers Hub",
  description: "PSVPEC Tinkerers Hub - A student-run technology and innovation lab.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <InteractiveBackground />
          <ScrollArea className="h-screen w-screen">
            <div className="relative z-10 flex min-h-screen flex-col">
              <Header />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </ScrollArea>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
