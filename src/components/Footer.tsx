import { personal } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-night text-night-muted">
      <div className="mx-auto max-w-6xl px-5 py-6 text-sm sm:px-8">
        © {new Date().getFullYear()} {personal.name}
      </div>
    </footer>
  );
}
