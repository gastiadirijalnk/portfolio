import Link from "next/link";

export default function About() {
  const socialMediaHandle = [
    { title: "Email", href: "mailto:gkestiyanto@gmail.com" },
    { title: "Instagram", href: "https://www.instagram.com/_gastiadirijal_/" },
    { title: "Youtube", href: "https://www.youtube.com/@definitelynotjin" },
    { title: "GitHub", href: "https://github.com/gastiadirijalnk" },
    { title: "LinkedIn", href: "https://www.linkedin.com/in/gastiadirijalnk/" },
    {
      title: "Spotify",
      href: "https://open.spotify.com/artist/7t9ql7tzOArsdQaQUNDhce?si=fAwDUwIlTi-_LKK9Zqij8g",
    },
  ];
  return (
    <section>
      <div>
        <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center">
          about me
        </h1>
      </div>
      <p className="mb-4">
        Hello there! My name is Gastiadirijal Naufaldy Kestiyanto or Bagas for
        short, I'm a
        fullstack software/web developer from East Java, Indonesia. I studied
        Informatics Engineering at {``}
        <Link
          className="underline hover:underline hover:text-red-500"
          href={"https://www.polinema.ac.id/"}
        >
          Politeknik Negeri Malang.
        </Link>
        {``} So here we go again fawrawraw. You can also read my {``}
        <Link
          className="underline hover:underline hover:text-red-500"
          href={"/cv"}
        >
          CV.
        </Link>
      </p>
      <h1 className="mt-4 mb-8 text-2xl font-semibold tracking-tighter self-center ">
        Contact
      </h1>
      <div className="mb-4">
        I'm mainly available everywhere (except for when I'm asleep)
      </div>
      {socialMediaHandle.map((item) => (
        <ul className="list-disc pl-5" key={item.title}>
          <li
            className="m-2  hover:underline hover:text-red-500  "
            key={item.href}
          >
            <Link href={item.href}>{item.title}</Link>
          </li>
        </ul>
      ))}
    </section>
  );
}
