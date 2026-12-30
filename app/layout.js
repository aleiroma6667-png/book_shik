import './globals.css';
import SwRegister from './sw-register';

export const metadata = { title: 'Кітап сөресі', description: 'Кітапхана анықтамалығы', icons: { apple: '/icon-192.png' } };
export const viewport = { themeColor: '#17392f' };

export default function Layout({ children }) {
  return (
    <html lang="kk">
      <body>
        {/* <a> әдейі қолданылды: service worker әр бетті толық кэштей алады */}
        <header><a className="logo" href="/">Кітап сөресі</a>
          <nav><a href="/books">Каталог</a><a href="/about">Анықтама</a></nav></header>
        <main>{children}</main>
        <SwRegister />
      </body>
    </html>
  );
}
