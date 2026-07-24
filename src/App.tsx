import { useEffect, useRef, useState } from "react";
import svcPolish from "@/assets/service-polish.jpg";
import svcCeramic from "@/assets/service-ceramic.jpg";
import svcInterior from "@/assets/service-interior.jpg";
import svcPpf from "@/assets/service-ppf.jpg";
import {
  Droplets,
  Sparkles,
  Shield,
  SprayCan,
  Layers,
  Car,
  Instagram,
  Youtube,
  Mail,
  Phone,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const LOGO = "/media/nbox-logo.jpeg";
const WHATSAPP =
  "https://wa.me/5585991133930?text=Ol%C3%A1%2C%20quero%20um%20or%C3%A7amento%20na%20'n%20box";

const services = [
  {
    icon: Droplets,
    title: "Lavagem & Preparação",
    image: svcPolish,
    desc: "Lavagem técnica detalhada, descontaminação de pintura e limpeza profunda de motor, chassi e rodas.",
    items: [
      "Lavagem técnica detalhada",
      "Descontaminação ferrosa",
      "Lavagem de motor e chassi",
      "Remoção de piche e seiva",
    ],
  },
  {
    icon: Sparkles,
    title: "Polimento & Correção",
    image: svcPolish,
    desc: "Correção técnica em três estágios para eliminar riscos, hologramas e devolver o brilho original.",
    items: [
      "Polimento técnico (corte, refino e lustro)",
      "Lixamento de casca de laranja",
      "Revitalização de faróis",
      "Polimento de vidros e metais",
    ],
  },
  {
    icon: Shield,
    title: "Vitrificação & Proteção",
    image: svcCeramic,
    desc: "Proteção cerâmica de alta performance para pintura, rodas e plásticos — brilho e durabilidade extremos.",
    items: [
      "Vitrificação de pintura",
      "Cristalização / espelhamento",
      "Selante sintético",
      "Proteção cerâmica de rodas",
    ],
  },
  {
    icon: SprayCan,
    title: "Higienização Interna",
    image: svcInterior,
    desc: "Limpeza profunda de estofados, hidratação de couro e oxi-sanitização para um interior impecável.",
    items: [
      "Higienização completa",
      "Tratamento e hidratação de couro",
      "Oxi-sanitização",
      "Deslamagem e neutralização de odores",
    ],
  },
  {
    icon: Layers,
    title: "PPF & Insulfilm",
    image: svcPpf,
    desc: "Película de proteção de pintura (PPF) e insulfilm nanocerâmico para máxima defesa e conforto térmico.",
    items: [
      "PPF (Paint Protection Film)",
      "Insulfilm nanocerâmico",
      "Envelopamento",
      "Chrome Delete",
    ],
  },
  {
    icon: Car,
    title: "Personalização",
    image: svcCeramic,
    desc: "Envelopamento total ou parcial, chrome delete e customizações exclusivas com acabamento premium.",
    items: [
      "Envelopamento total",
      "Envelopamento parcial",
      "Chrome delete",
      "Detalhes personalizados",
    ],
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Marquee />
      <Services />
      <WhyUs />
      <CTASection />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={LOGO} alt="'n box" className="h-8 w-auto neon-glow" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#servicos" className="hover:text-foreground transition-colors">Serviços</a>
          <a href="#diferenciais" className="hover:text-foreground transition-colors">Diferenciais</a>
          <a href="#contato" className="hover:text-foreground transition-colors">Contato</a>
        </nav>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 rounded-md bg-red-gradient px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          style={{ boxShadow: "var(--shadow-neon)" }}
        >
          Orçamento
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

const heroVideos = ["/media/bmw.mp4", "/media/showloja.mp4", "/media/hilux.mp4"];

function VideoBackground() {
  const ref = useRef<HTMLVideoElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const next = () => setI((p) => (p + 1) % heroVideos.length);
    v.addEventListener("ended", next);
    return () => v.removeEventListener("ended", next);
  }, []);
  useEffect(() => {
    ref.current?.load();
    ref.current?.play().catch(() => {});
  }, [i]);
  return (
    <video
      ref={ref}
      src={heroVideos[i]}
      autoPlay
      muted
      playsInline
      preload="auto"
      className="w-full h-full object-cover opacity-70"
    />
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0 -z-10">
        <VideoBackground />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div className="animate-fade-up">
          <img
            src={LOGO}
            alt="'n box — Centro Estético Automotivo"
            className="h-24 md:h-32 w-auto neon-glow mb-8"
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            ESTÉTICA AUTOMOTIVA DE ALTA PERFORMANCE
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.95] mb-6">
            Cada detalhe.
            <br />
            <span className="text-neon">Alta performance.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Somos especialistas em transformar e proteger seu veículo com soluções premium.
            Tecnologia, técnica e obsessão pelo detalhe em cada serviço.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-red-gradient px-6 py-3 text-base font-semibold text-primary-foreground hover:opacity-90 transition-all hover:scale-[1.02]"
              style={{ boxShadow: "var(--shadow-neon-strong)" }}
            >
              Solicitar orçamento
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 backdrop-blur px-6 py-3 text-base font-semibold text-foreground hover:bg-card transition-colors"
            >
              Ver serviços
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { n: "+500", l: "Veículos" },
              { n: "6+", l: "Anos" },
              { n: "5★", l: "Avaliação" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl md:text-3xl font-black text-neon">{s.n}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "VITRIFICAÇÃO",
    "POLIMENTO TÉCNICO",
    "PPF",
    "INSULFILM NANOCERÂMICO",
    "HIGIENIZAÇÃO",
    "ENVELOPAMENTO",
    "CHROME DELETE",
    "CRISTALIZAÇÃO",
  ];
  return (
    <div className="border-y border-border/50 bg-card/30 py-6 overflow-hidden">
      <div className="flex gap-12 whitespace-nowrap animate-[marquee_40s_linear_infinite]">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="text-sm font-bold tracking-widest text-muted-foreground flex items-center gap-12">
            {t}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-33.33%) } }`}</style>
    </div>
  );
}

function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-bold tracking-widest text-primary uppercase mb-4">
            Nossos Serviços
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Soluções completas em <span className="text-neon">estética automotiva</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Do polimento à vitrificação cerâmica. Cada serviço com o padrão 'n box de excelência.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-500"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                  <div
                    className="absolute top-4 left-4 h-11 w-11 rounded-lg bg-red-gradient flex items-center justify-center"
                    style={{ boxShadow: "var(--shadow-neon)" }}
                  >
                    <Icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-foreground/80">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    {
      title: "Técnica antes de tudo",
      desc: "Equipe treinada com processos padronizados. Cada etapa executada com precisão profissional.",
    },
    {
      title: "Produtos premium",
      desc: "Trabalhamos apenas com marcas reconhecidas mundialmente em detalhamento automotivo.",
    },
    {
      title: "Resultado que dura",
      desc: "Proteções de alta performance com garantia — brilho, proteção e valorização do seu carro.",
    },
    {
      title: "Ambiente controlado",
      desc: "Box com iluminação técnica e controle de contaminantes para o acabamento perfeito.",
    },
  ];
  return (
    <section id="diferenciais" className="py-24 md:py-32 bg-card/30 border-y border-border/50 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs font-bold tracking-widest text-primary uppercase mb-4">
              Por que 'n box
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
              Obsessão pelo <span className="text-neon">detalhe</span>.
              <br />
              Compromisso com o resultado.
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Na 'n box, cada veículo recebe atenção individual. Não é sobre lavar um carro —
              é sobre entregar uma experiência de alta performance.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-red-gradient px-6 py-3 text-base font-semibold text-primary-foreground hover:opacity-90 transition-all"
              style={{ boxShadow: "var(--shadow-neon)" }}
            >
              Agendar agora
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {points.map((p, i) => (
              <div
                key={p.title}
                className="rounded-xl border border-border bg-background/60 backdrop-blur p-6 hover:border-primary/50 transition-colors"
              >
                <div className="text-3xl font-black text-neon mb-3">0{i + 1}</div>
                <h3 className="font-bold mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="contato" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <img src={LOGO} alt="'n box" className="h-16 w-auto neon-glow mx-auto mb-8" />
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
          Pronto para ver seu carro
          <br />
          <span className="text-neon">como nunca antes?</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
          Fale com nossa equipe e receba um orçamento personalizado para o seu veículo.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-lg bg-red-gradient px-8 py-4 text-base font-semibold text-primary-foreground hover:opacity-90 transition-all hover:scale-[1.02]"
            style={{ boxShadow: "var(--shadow-neon-strong)" }}
          >
            <Phone className="h-5 w-5" />
            (85) 99113-3930
          </a>
          <a
            href="mailto:atendimento@nboxesteticaautomotiva.com"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-8 py-4 text-base font-semibold text-foreground hover:bg-card/80 transition-colors"
          >
            <Mail className="h-5 w-5" />
            E-mail
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30 py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <img src={LOGO} alt="'n box" className="h-10 w-auto neon-glow mb-4" />
          <p className="text-sm text-muted-foreground max-w-xs">
            Centro Estético Automotivo. Alta performance em cuidado do seu veículo.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Contato</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <a href={WHATSAPP} target="_blank" rel="noopener" className="hover:text-foreground">
                (85) 99113-3930
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:atendimento@nboxesteticaautomotiva.com" className="hover:text-foreground break-all">
                atendimento@nboxesteticaautomotiva.com
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Siga-nos</h4>
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/nboxestetica/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="h-10 w-10 rounded-lg border border-border bg-background hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.youtube.com/@nboxestetica"
              target="_blank"
              rel="noopener"
              aria-label="YouTube"
              className="h-10 w-10 rounded-lg border border-border bg-background hover:border-primary hover:text-primary flex items-center justify-center transition-colors"
            >
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-border/50 text-xs text-muted-foreground flex flex-wrap gap-4 justify-between">
        <div>© {new Date().getFullYear()} 'n box Estética Automotiva. Todos os direitos reservados.</div>
        <div>Fortaleza — CE</div>
      </div>
    </footer>
  );
}
