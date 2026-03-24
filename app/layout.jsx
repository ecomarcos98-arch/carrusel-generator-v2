export const metadata = {
  title: "Carrusel Generator V2",
  description: "Generador de carruseles con IA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
