import Link from "next/link";
export default function HomePage() {
  return (
    <section>
      <div>
        <h1 className="mb-8 text-2xl font-semibold tracking-tighter self-center ">
          gastiadirijal naufaldy kestiyanto
        </h1>
      </div>
      <p className="mb-4">
        {`Computer science graduate, self-taught musician, and not yet to be paid  voice actor. Mainly based in Indonesia, though aspire to work abroad. More about it `}
        <Link href="/about/AboutPage" className="text-red-400 hover:underline">
          here
        </Link>
      </p>
    </section>
  );
}

