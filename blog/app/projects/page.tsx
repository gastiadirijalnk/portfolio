import ProjectList from "app/components/projectlist";
import SpotifyArtistEmbed from "app/components/spotify";
export default function Projects() {
  return (
    <section>
      <h1 className="mt-4 mb-8 text-2xl font-bold tracking-tighter self-center">
        projects
        </h1>
      <p className="mb-4">
        I have made various projects, notably the most relevant to the job
        market are the software/web development projects, although I have also
        been doing song writing for almost 4 years now, and just started
        dabbling in game development.
      </p>
      <ProjectList />
      {/*<p className="font-bold mt-8 mb-4">hiraeth</p>*/}
      {/*<div className="gap-10 self-center">*/}
        <SpotifyArtistEmbed height={352} />
      {/*</div>*/}
    </section>
  );
}

