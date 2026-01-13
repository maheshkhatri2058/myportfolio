function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-sm text-zinc-500 gap-4">

        <p>© {new Date().getFullYear()} Mahesh. All rights reserved.</p>

      </div>
    </footer>
  );
}

export default Footer;
