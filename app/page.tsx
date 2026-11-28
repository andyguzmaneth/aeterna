import Image from "next/image";

// Se regenera cada hora para que la franja de Adviento siga el calendario.
export const revalidate = 3600;

interface Project {
  name: string;
  description: string;
  href: string;
  image: string;
  locked?: boolean;
}

interface Section {
  numeral: string;
  title: string;
  intro: string;
  projects: Project[];
}

const sections: Section[] = [
  {
    numeral: "I",
    title: "Oración",
    intro: "Para rezar en casa, cantar y llevar la liturgia al día a día.",
    projects: [
      {
        name: "Adviento en casa",
        description: "La oración de la corona, domingo a domingo, para rezarla en familia.",
        href: "https://adviento.aeterna.network/",
        image: "/adviento.jpg",
      },
      {
        name: "O Come, O Come, Emmanuel",
        description: "El himno de Adviento con la letra que acompaña el canto.",
        href: "https://emmanuel.aeterna.network/",
        image: "/emmanuel.jpg",
        locked: true,
      },
      {
        name: "Himnos",
        description: "Los himnos de Completas de cada día, para descubrir su belleza.",
        href: "https://himnos.aeterna.network/",
        image: "/himnos.png",
      },
    ],
  },
  {
    numeral: "II",
    title: "Arte y memoria",
    intro: "Imágenes, lugares y relatos que guardan la memoria de la fe.",
    projects: [
      {
        name: "Aeterna Films",
        description: "Experimentos en video: fe, esperanza, realidad.",
        href: "https://films.aeterna.network/",
        image: "/films.jpg",
      },
      {
        name: "Relics of Legend",
        description: "Reliquias católicas famosas: historia, leyenda y dónde encontrarlas.",
        href: "https://relics-of-legend.vercel.app/",
        image: "/relics.png",
      },
      {
        name: "Cathedral in the Fields",
        description: "Una catedral gótica al atardecer, para recorrerla en el navegador.",
        href: "https://world.aeterna.network/",
        image: "/world.jpg",
      },
    ],
  },
  {
    numeral: "III",
    title: "Oficio",
    intro: "El trabajo de cada día, hecho con cuidado y ofrecido.",
    projects: [
      {
        name: "Luz de Luz",
        description: "Estudio de diseño y arte católico.",
        href: "https://www.luzdeluz.studio/",
        image: "/luzdeluz.png",
      },
      {
        name: "Terazan",
        description: "Bienes raíces.",
        href: "https://terazan.com/",
        image: "/terazan.png",
      },
      {
        name: "Cyclica",
        description: "App para planificación familiar natural.",
        href: "https://apps.apple.com/us/app/cyclica/id6752114124",
        image: "/cyclica.png",
      },
      {
        name: "IAPPF",
        description: "Índice de prosperidad y formación familiar de Costa Rica.",
        href: "https://ipf.aeterna.network/",
        image: "/ipf.jpg",
      },
    ],
  },
  {
    numeral: "IV",
    title: "Juego y aprendizaje",
    intro: "Para los niños, y para los que nunca dejamos de aprender.",
    projects: [
      {
        name: "Leer",
        description: "Aprender a leer en español.",
        href: "https://leer.aeterna.network/",
        image: "/leer.jpg",
      },
      {
        name: "Juegos de Alana",
        description: "Juegos para niños pequeños.",
        href: "https://juegos.aeterna.network/",
        image: "/juegos.jpg",
      },
      {
        name: "Robotics Quest",
        description: "Seis meses para construir un robot, paso a paso.",
        href: "https://robotics.aeterna.network/",
        image: "/robotics.jpg",
      },
      {
        name: "Vows of Stone",
        description: "Estrategia: un abad que funda casas en la cristiandad medieval.",
        href: "https://vows.aeterna.network/",
        image: "/vows.jpg",
        locked: true,
      },
    ],
  },
];


const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const ORDINAL = ["primer", "segundo", "tercer", "cuarto"];

function aRomano(n: number): string {
  const tabla: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let r = "";
  for (const [v, s] of tabla) while (n >= v) { r += s; n -= v; }
  return r;
}

// Fecha de hoy en Costa Rica (UTC-6), a medianoche UTC para comparar solo días.
function hoyCR(): Date {
  const cr = new Date(Date.now() - 6 * 3600 * 1000);
  return new Date(Date.UTC(cr.getUTCFullYear(), cr.getUTCMonth(), cr.getUTCDate()));
}

// El Adviento empieza el domingo entre el 27 de noviembre y el 3 de diciembre.
function adviento(hoy: Date) {
  const y = hoy.getUTCFullYear();
  const n27 = new Date(Date.UTC(y, 10, 27));
  const primero = new Date(n27.getTime() + ((7 - n27.getUTCDay()) % 7) * 86400000);
  const desde = new Date(primero.getTime() - 7 * 86400000);
  const hasta = new Date(Date.UTC(y, 11, 24));
  if (hoy < desde || hoy > hasta) return null;
  const domingos = [0, 1, 2, 3].map(k => new Date(primero.getTime() + k * 7 * 86400000));
  const encendidas = domingos.filter(d => d <= hoy).length;
  const proximo = domingos.find(d => d > hoy);
  return { encendidas, proximo };
}

function Corona({ encendidas }: { encendidas: number }) {
  return (
    <svg viewBox="0 0 120 70" className="w-32 sm:w-40 h-auto" aria-hidden="true">
      <ellipse cx="60" cy="60" rx="54" ry="8" fill="#2f4a2a" opacity="0.9" />
      <ellipse cx="60" cy="58" rx="46" ry="5" fill="#46663c" opacity="0.8" />
      {[0, 1, 2, 3].map(i => {
        const x = 24 + i * 24;
        const rosa = i === 2;
        const on = i < encendidas;
        return (
          <g key={i}>
            <rect x={x - 4} y={22} width={8} height={36} rx={2} fill={rosa ? "#c98ba0" : "#6d4d8c"} opacity={on ? 1 : 0.85} stroke="#f1e9dc" strokeOpacity={on ? 0 : 0.25} />
            {on && (
              <g className="llama">
                <ellipse cx={x} cy={14} rx={4} ry={7} fill="#f2c25c" />
                <ellipse cx={x} cy={16} rx={2} ry={4} fill="#fff4d2" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Ornamento({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-oro ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-current opacity-50" />
      <svg viewBox="0 0 20 20" className="w-4 h-4">
        <path d="M10 1v18M3 7h14" stroke="currentColor" strokeWidth="1.6" fill="none" />
      </svg>
      <span className="h-px w-16 bg-current opacity-50" />
    </div>
  );
}

function Tarjeta({ p }: { p: Project }) {
  const dominio = new URL(p.href).hostname.replace(/^www\./, "");
  return (
    <a href={p.href} className="group flex flex-col bg-papel border border-linea hover:border-oro transition-colors duration-300 shadow-[0_1px_0_rgba(31,26,20,0.04)] hover:shadow-[0_12px_30px_-18px_rgba(31,26,20,0.45)]">
      <div className="p-2.5 pb-0">
        <div className="relative aspect-[4/3] overflow-hidden ring-1 ring-linea">
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
            className="object-cover sepia-[.12] group-hover:sepia-0 group-hover:scale-[1.04] transition duration-500"
            unoptimized
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-4 pb-5">
        <h3 className="font-display text-[1.6rem] leading-tight text-tinta">{p.name}</h3>
        <p className="mt-1.5 text-[1.02rem] leading-snug text-sepia">{p.description}</p>
        <div className="mt-auto pt-4 flex items-center justify-between text-sm text-sepia">
          <span className="versalitas text-xs truncate min-w-0">{dominio}</span>
          <span className="flex flex-none items-center gap-2 pl-3">
            {p.locked && <span className="versalitas text-xs text-rubrica">con clave</span>}
            <span className="text-oro transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const hoy = hoyCR();
  const adv = adviento(hoy);
  const anio = aRomano(hoy.getUTCFullYear());

  return (
    <main className="min-h-screen">
      {/* Cabecera */}
      <div className="border-b border-linea">
        <div className="mx-auto max-w-6xl px-6 py-3 flex justify-between text-sepia">
          <span className="versalitas text-sm">Aeterna</span>
          <span className="versalitas text-sm">Anno Domini {anio}</span>
        </div>
      </div>

      <header className="mx-auto max-w-3xl px-6 pt-12 pb-12 sm:pt-20 sm:pb-14 text-center">
        <Ornamento className="mb-8" />
        <h1 className="font-display font-light text-7xl sm:text-8xl tracking-tight text-tinta">
          Aeterna
        </h1>
        <p className="mt-6 font-display italic text-2xl sm:text-[1.7rem] leading-snug text-sepia">
          Proyectos de una familia católica que busca glorificar a Dios con su trabajo.
        </p>
        <p className="mt-6 versalitas text-rubrica">Ad maiorem Dei gloriam</p>
      </header>

      {/* Franja de Adviento: solo en tiempo de Adviento */}
      {adv && (
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <a href="https://adviento.aeterna.network/" className="group block bg-morado text-[#f1e9dc] px-7 py-8 sm:px-12 sm:py-10 sm:flex items-center gap-12 hover:bg-[#3b2a49] transition-colors">
            <Corona encendidas={adv.encendidas} />
            <div className="mt-6 sm:mt-0">
              <p className="versalitas text-sm text-[#d9b877]">Tiempo de Adviento</p>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-light">
                {adv.encendidas === 0 ? "Se acerca el Adviento" : `${ORDINAL[adv.encendidas - 1][0].toUpperCase()}${ORDINAL[adv.encendidas - 1].slice(1)} domingo de Adviento`}
              </h2>
              <p className="mt-3 text-lg text-[#d8cdbb] max-w-xl">
                {adv.proximo
                  ? `Recemos la corona en casa. El ${adv.encendidas === 0 ? "primer" : ORDINAL[adv.encendidas]} domingo es el ${adv.proximo.getUTCDate()} de ${MESES[adv.proximo.getUTCMonth()]}.`
                  : "Ya arden las cuatro velas: la Navidad está a la puerta."}
              </p>
              <p className="mt-5 versalitas text-sm text-[#d9b877]">
                Rezar la corona <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </div>
          </a>
        </section>
      )}

      {/* Secciones */}
      <div className="mx-auto max-w-6xl px-6 pb-24 space-y-24">
        {sections.map(s => (
          <section key={s.numeral}>
            <div className="mb-10 grid gap-2 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-8 border-b border-linea pb-5">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl text-rubrica leading-none">{s.numeral}</span>
                <h2 className="font-display text-4xl sm:text-5xl font-light">{s.title}</h2>
              </div>
              <p className="italic text-sepia sm:text-right">{s.intro}</p>
            </div>
            <div className={`grid gap-7 sm:grid-cols-2 ${s.projects.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {s.projects.map(p => <Tarjeta key={p.name} p={p} />)}
            </div>
          </section>
        ))}
      </div>

      {/* Pie */}
      <footer className="border-t border-linea">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <Ornamento className="mb-6" />
          <p className="font-display italic text-2xl text-sepia">Laus Deo semper</p>
          <p className="mt-3 versalitas text-xs text-sepia">Hecho en Costa Rica · {anio}</p>
        </div>
      </footer>
    </main>
  );
}
