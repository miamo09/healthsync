import { Inter } from "next/font/google";
import "./globals.css";
// import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { simple } from "@clerk/themes";
import { Toaster } from "sonner";


const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "HealthSync - Doctors Appointment App",
  description: "Connect with doctors anytime, anywhere",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider 
      appearance={
      {
        baseTheme: simple,
      }}>


      <html lang="en" suppressHydrationWarning>
        
        <body className={`${inter.className}`}>
          {/* <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          > */}
            {/*Header */}
            <Header />

            <main className="min-h-screen">{children}</main>

            <Toaster richColors />
            

            {/*Footer */}

            <footer className="bg-muted/50 py-6">
              <div className="container mx-auto px-2 text-center text-cyan-800">
                <p>&copy; {new Date().getFullYear()} HealthSync. All rights reserved. || Privacy and policy </p>
              </div>
            </footer>

          {/* </ThemeProvider> */}
           
        </body>
      </html>
    
    </ClerkProvider>

  );
}