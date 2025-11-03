import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Stats for Spotify",
  description: "Your Spotify Stats",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        
        <Toaster 
          position="bottom-center"
          toastOptions={{
            // Define default options
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
        {children}
        
      </body>
    </html>
  );
}