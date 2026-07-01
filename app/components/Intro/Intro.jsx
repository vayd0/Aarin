import CardNav from "../CardNav";
import SelectedWork from "../SelectedWork/SelectedWork";

export default function AarinHome() {
  const items = [
    {
      label: "Projects",
      bgColor: "#000",
      textColor: "#fff",
      links: [
        { label: "Voir les projets", ariaLabel: "Voir les projets", href:"#projets" },
      ],
    },
    {
      label: "Contact",
      bgColor: "#000",
      textColor: "#fff",
      links: [
        { label: "Email", ariaLabel: "Email", href: "mailto:aarinconclusion@gmail.com" },
        { label: "Instagram", ariaLabel: "Instagram", href: "https://www.instagram.com/aarinconclusion/" },
      ],
    },
  ];

  return (
    <div className="h-[130vh] w-full flex flex-col bg-white text-stone-900">
      <CardNav
      items={items}
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
  theme="light"
/>

      <main className="flex-1 flex flex-col items-center justify-center">
        <h1 className="text-7xl md:text-8xl font-extralight tracking-tight mt-[30vh]">
          aarin
        </h1>
        <p className="mt-4 text-lg text-stone-400">
          Self-Taught Sound Engineer &amp; Composer
        </p>

        <section className="mt-20">
          <SelectedWork />
        </section>
      </main>
    </div>
  );
}
