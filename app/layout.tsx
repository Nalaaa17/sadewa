import "./globals.css";

export const metadata = {
  title: "SiDesa - Informasi Desa Sejahtera",
  description: "Asisten AI resmi desa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      {/* Kita gunakan font sans standar agar tidak error lagi */}
      <body className="antialiased font-sans bg-desa-light">
        {children}
      </body>
    </html>
  );
}