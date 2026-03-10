import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-12">
      <div className="container mx-auto px-4 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <Link href="/" className="font-bold text-xl text-primary inline-flex items-center gap-2 mb-4">
              <span className="bg-primary text-primary-foreground p-1 rounded-md text-sm leading-none">NF</span>
              NewsFlow
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              A modern, responsive news reader web application powered by NewsAPI.org. Discover, filter, and bookmark top global stories.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link href="/news" className="hover:text-foreground transition-colors">Search & Discover</Link></li>
              <li><Link href="/sources" className="hover:text-foreground transition-colors">Publishers</Link></li>
              <li><Link href="/bookmarks" className="hover:text-foreground transition-colors">Bookmarks</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} NewsFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
