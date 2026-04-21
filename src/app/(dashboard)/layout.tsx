import { Header } from "@/components/layout/header";
import { AnchoredToastProvider, ToastProvider } from "@/components/ui/toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ToastProvider>
      <AnchoredToastProvider>
        <Header />
        <main className="container mx-auto px-4 py-4">{children}</main>
      </AnchoredToastProvider>
    </ToastProvider>
  );
}
