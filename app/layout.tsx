import { Analytics } from "@vercel/analytics/next";
import { AnimationProvider } from "../src/contexts/AnimationContext";
import Header from "../src/components/HeaderFooter/Header/Header";
import Footer from "../src/components/HeaderFooter/Footer/Footer";
import WideColorfulScrollbar from "../src/components/HeaderFooter/WideColorfulScrollbar/WideColorfulScrollbar";
import AnimationToggle from "../src/components/AnimationToggle/AnimationToggle";
import HostnameChecker from "./components/HostnameChecker";
import "./globals.css";

export const metadata = {
  title: "Mourad Portfolio",
  description:
    "A portfolio showcasing UX, Accessibility, Branding, and Art work",
  icons: {
    icon: "/images/logo/Favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
          *{box-sizing:border-box}
          html,body{overflow-x:hidden;width:100%;max-width:100%;margin:0;padding:0}
          body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen,Ubuntu,Cantarell,sans-serif;color:#979797;font-size:1.3rem;line-height:1.5;font-weight:300;background:linear-gradient(to bottom,#ffffff 0%,#e0e5ec 100%)!important;min-height:100vh;background-attachment:fixed}
          h1,h2,h3{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen,Ubuntu,Cantarell,sans-serif;color:#f86868;text-transform:uppercase;font-size:1.8rem;font-weight:400;margin:0 0 1rem 0;line-height:1.2;letter-spacing:0.03rem}
          .app{display:flex;flex-direction:column;min-height:100vh}
          .main{flex:1;display:flex;flex-direction:column}
          .content-container{flex:1}
        `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
          (function(){
            // Production-only bfcache optimization  
            if (!'${process.env.NODE_ENV}'.includes('development')) {
              // Handle bfcache for better navigation performance
              window.addEventListener('pageshow', function(event) {
                if (event.persisted) {
                  console.log('Page restored from bfcache');
                  // Reinitialize any components that need it
                  if (window.dispatchEvent) {
                    window.dispatchEvent(new CustomEvent('bfcache-restore'));
                  }
                }
              });
              
              window.addEventListener('pagehide', function(event) {
                // Ensure proper cleanup for bfcache eligibility
                if (window.WebSocket) {
                  // Close any application WebSockets (not dev server ones)
                  Object.getOwnPropertyNames(window).forEach(function(prop) {
                    if (window[prop] instanceof WebSocket) {
                      window[prop].close();
                    }
                  });
                }
              });
            }
          })();
        `,
          }}
        />
      </head>
      <body>
        <HostnameChecker>
          <AnimationProvider>
            <div className="app">
              <WideColorfulScrollbar />
              <Header />
              <div className="main">
                <div className="content-container">{children}</div>
              </div>
              <AnimationToggle />
              <Footer />
            </div>
          </AnimationProvider>
        </HostnameChecker>
        <Analytics />
      </body>
    </html>
  );
}
