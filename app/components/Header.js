'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">NextJS.Explorer</div>
        <ul className="navList">
          <li>
            <Link href="/" className={pathname === '/' ? 'activeLink' : 'navLink'}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/routing-demo" className={pathname === '/routing-demo' ? 'activeLink' : 'navLink'}>
              Routing Demo
            </Link>
          </li>
          <li>
            <Link href="/api-demo" className={pathname === '/api-demo' ? 'activeLink' : 'navLink'}>
              API Feature Demo
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
