import './globals.css';
import './layout.css';
import './page.css';
import './routing-demo/page.css';
import './api-demo/page.css';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata = {
  title: 'Next.js Feature Explorer',
  description: 'Hands-on learning sandbox demonstrating Next.js rendering, routing, and serverless API handlers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="mainLayout">
          <Header />
          <main className="mainContent">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
