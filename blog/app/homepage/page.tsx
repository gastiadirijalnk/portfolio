import Projects from "app/projects/page";
import Link from "next/link";
import ThemeToggleButton from "app/components/themetoggle";
import ProjectList from "app/components/projectlist";
export default function HomePage() {
  return (
    <section>
      <div className="header-row">
        <h1 className="text-2xl mt-2 font-bold tracking-tighter ">
          gastiadirijal naufaldy kestiyanto
        </h1>
        <ThemeToggleButton />
      </div>
      <p className="mb-4">
        {`Informatics engineering graduate, self-taught musician, and not yet to be paid  voice actor. Mainly based in Indonesia, though aspire to work abroad. More `}
        <Link href="/about" className="underline "
        >
          about me
        </Link>
      </p>
      <h1 className="text-2xl font-semibold mb-8 mt-4 tracking-tighter ">
        Projects
      </h1>

      <ProjectList />
      <p className="">
        More projects can be found {``}
        <Link href="/projects" className="underline"
        >
          here
        </Link>
      </p>
    </section>
  );
}

