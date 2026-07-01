const Footer = () => (
  <footer className="border-t border-ink/10 dark:border-mist/10 mt-24">
    <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ink/60 dark:text-mist/60">
      <p className="font-display text-base text-ink dark:text-mist">Waypoint</p>
      <p>Plan smarter, wander further. Built for curious travelers.</p>
      <p>&copy; {new Date().getFullYear()} Waypoint</p>
    </div>
  </footer>
);

export default Footer;
