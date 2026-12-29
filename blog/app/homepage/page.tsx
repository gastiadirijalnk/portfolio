import Projects from "app/projects/page";
import Link from "next/link";
import ThemeToggleButton from "app/components/themetoggle";
export default function HomePage() {
  return (
    <section>
      <div>
        <ThemeToggleButton />
        <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter ">
          gastiadirijal naufaldy kestiyanto
        </h1>
      </div>
      <p className="mb-4">
        {`Computer science graduate, self-taught musician, and not yet to be paid  voice actor. Mainly based in Indonesia, though aspire to work abroad. More about it `}
        <Link href="/about" className="text-red-400 hover:underline">
          here
        </Link>
      </p>

      <h1 className="mt-4 mb-4 text-2xl font-semibold tracking-tighter self-center ">
      </h1>
      <Projects />
    </section>
  );
}

