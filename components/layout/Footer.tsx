import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-muted/40 py-12">
      <div className="container mx-auto px-4 text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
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
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Legal & API</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
              <li><a href="https://newsapi.org" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Powered by NewsAPI</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Subscribe</h3>
            <p className="text-sm text-muted-foreground mb-4">Get the latest top stories delivered to your inbox.</p>
            <div className="flex gap-2 max-w-sm">
              <input type="email" placeholder="Email address" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50" />
              <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} NewsFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
