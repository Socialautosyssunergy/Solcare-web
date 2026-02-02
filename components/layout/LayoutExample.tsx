import Header from '@/components/layout/Header';
import BottomNavBar from '@/components/layout/BottomNavBar';
import Footer from '@/components/layout/Footer';
import FloatingChatbot from '@/components/layout/FloatingChatbot';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Header - Always visible on top */}
      <Header />

      {/* Main Content */}
      <main className="min-h-screen pb-16 md:pb-0">
        {children}
      </main>

      {/* Footer - Always at bottom */}
      <Footer />

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <BottomNavBar />

      {/* Floating Chatbot - Always visible */}
      <FloatingChatbot />
    </>
  );
}
