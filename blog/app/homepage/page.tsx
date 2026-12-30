import Projects from "app/projects/page";
import Link from "next/link";
import ThemeToggleButton from "app/components/themetoggle";
import ProjectList from "app/components/projectlist";
export default function HomePage() {
  return (
    <section>
      <div className="header-row">
        <h1 className="text-2xl font-semibold tracking-tighter ">
          gastiadirijal naufaldy kestiyanto
        </h1>
        <ThemeToggleButton />
      </div>
      <p className="mb-4">
        {`Informatics engineering graduate, self-taught musician, and not yet to be paid  voice actor. Mainly based in Indonesia, though aspire to work abroad. More about it `}
        <Link
          href="/about"
          className=" underline hover:underline hover:text-red-500"
        >
          here
        </Link>
      </p>

      <ProjectList />
      {/*<Projects />*/}
      <p className="mb-4">
        More projects can be found {``}
        <Link
          href="/projects"
          className=" hover:underline hover:text-red-500 underline"
        >
          here
        </Link>
      </p>
    </section>
  );
}

