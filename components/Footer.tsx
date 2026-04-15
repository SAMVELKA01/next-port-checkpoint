export default function Footer() {
  return (
    <footer className="text-center py-10 text-gray-500 border-t border-white/10 mt-20">
      © {new Date().getFullYear()} Samuel Dev — Built with Next.js
    </footer>
  );
}