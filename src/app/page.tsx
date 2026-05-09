import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Gavel,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  SearchCheck,
  ShieldCheck,
  ShoppingCart,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const whatsappPhone = "5517996692747";

const whatsappUrl = (message: string) =>
  `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

const primaryWhatsApp = whatsappUrl(
  "Olá, perdi acesso ou tive uma conta bloqueada e quero avaliar meu caso com a BSB Escritório de Advogados."
);

const platformCases: {
  title: string;
  description: string;
  icon: LucideIcon;
  message: string;
}[] = [
  {
    title: "Instagram",
    description: "Perfil hackeado, derrubado, desativado ou com suporte sem resposta.",
    icon: Camera,
    message: "Olá, perdi acesso ao Instagram e quero avaliar meu caso.",
  },
  {
    title: "WhatsApp",
    description: "Número clonado, banido ou bloqueado afetando atendimento e vendas.",
    icon: MessageSquare,
    message: "Olá, tive problema com WhatsApp clonado ou banido e quero ajuda.",
  },
  {
    title: "Facebook",
    description: "Perfil, página comercial, Business Manager ou anúncios bloqueados.",
    icon: Users,
    message: "Olá, tive problema com Facebook ou Business Manager e quero avaliar meu caso.",
  },
  {
    title: "YouTube",
    description: "Canal removido, desmonetizado ou penalizado sem explicação clara.",
    icon: Video,
    message: "Olá, meu canal do YouTube foi removido ou penalizado e quero orientação.",
  },
  {
    title: "Google e Gmail",
    description: "Perda de e-mail, Ads, conta empresarial ou acesso crítico.",
    icon: Mail,
    message: "Olá, perdi acesso ao Google, Gmail ou Ads e quero avaliar meu caso.",
  },
  {
    title: "E-commerce",
    description: "Mercado Livre, Amazon, Shopee, Hotmart, Kiwify e lojas digitais.",
    icon: ShoppingCart,
    message: "Olá, tive minha conta de venda bloqueada e quero avaliar meu caso.",
  },
];

const supportedPlatforms = [
  { name: "Instagram", domain: "instagram.com" },
  { name: "WhatsApp", domain: "whatsapp.com" },
  { name: "Facebook", domain: "facebook.com" },
  { name: "TikTok", domain: "tiktok.com" },
  { name: "YouTube", domain: "youtube.com" },
  { name: "Gmail", domain: "mail.google.com", iconSrc: "/platform-icons/gmail.svg" },
  { name: "Google", domain: "google.com", iconSrc: "/platform-icons/google.svg" },
  { name: "Google Ads", domain: "ads.google.com", iconSrc: "/platform-icons/google-ads.svg" },
  { name: "Apple", domain: "apple.com" },
  { name: "Mercado Livre", domain: "mercadolivre.com.br" },
  { name: "Amazon", domain: "amazon.com.br" },
  { name: "Shopee", domain: "shopee.com.br" },
  { name: "Hotmart", domain: "hotmart.com" },
  { name: "Kiwify", domain: "kiwify.com.br" },
  { name: "Itaú", domain: "itau.com.br" },
  { name: "Santander", domain: "santander.com.br" },
  { name: "Banco do Brasil", domain: "bb.com.br" },
  { name: "Claro", domain: "claro.com.br" },
  { name: "Vivo", domain: "vivo.com.br" },
  { name: "TIM", domain: "tim.com.br" },
];

const stats = [
  { value: "Especialista", label: "em Direito Digital e Recuperação de Contas" },
  { value: "OAB/SP", label: "548.486 - atuação jurídica regular" },
  { value: "100%", label: "atendimento online em todo o Brasil" },
  { value: "Urgência", label: "avaliação de medidas rápidas e liminares" },
];

const processSteps = [
  {
    title: "Análise do caso",
    description:
      "Você envia o que aconteceu, prints, e-mails da plataforma e provas de titularidade.",
    icon: SearchCheck,
  },
  {
    title: "Estratégia jurídica",
    description:
      "A equipe avalia o melhor caminho: notificação, ação judicial, tutela de urgência e pedido de multa.",
    icon: FileCheck2,
  },
  {
    title: "Atuação contra a plataforma",
    description:
      "O escritório conduz o caso para buscar a recuperação do acesso e eventual indenização quando cabível.",
    icon: Gavel,
  },
];

const testimonials = [
  {
    quote:
      "Perdi o acesso ao Instagram profissional e o suporte não respondia. A equipe avaliou as provas e me explicou o caminho jurídico com muita clareza.",
    name: "Mariana S.",
    title: "Empreendedora digital",
  },
  {
    quote:
      "Meu WhatsApp foi clonado e isso parou meu atendimento. O suporte foi rápido, objetivo e me deixou seguro sobre cada etapa do processo.",
    name: "Carlos T.",
    title: "Empresário",
  },
  {
    quote:
      "Minha conta de vendas ficou bloqueada e o prejuízo era diário. Gostei da postura técnica e da comunicação direta desde a primeira conversa.",
    name: "Roberto M.",
    title: "Lojista online",
  },
];

const faqs = [
  {
    question: "Quanto tempo demora para recuperar a conta?",
    answer:
      "Depende da plataforma, das provas e da urgência do caso. Quando há risco relevante, a equipe pode avaliar pedido liminar para buscar uma decisão em prazo mais curto.",
  },
  {
    question: "A plataforma pode me banir novamente por processá-la?",
    answer:
      "Buscar o Judiciário é um direito. Caso exista retaliação ou novo bloqueio indevido, isso pode ser documentado e analisado dentro da estratégia jurídica.",
  },
  {
    question: "E se a conta foi hackeada, vocês conseguem resolver?",
    answer:
      "Casos de invasão podem ser avaliados quando há indícios de falha de segurança, suporte insuficiente ou prejuízo ao titular da conta.",
  },
  {
    question: "Vocês atendem em todo o Brasil?",
    answer:
      "Sim. O atendimento é digital, com orientação sobre documentos e acompanhamento remoto, o que permite atuar em diferentes estados.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      name: "BSB Escritório de Advogados",
      description:
        "Escritório de advocacia com atuação em Direito Digital, recuperação de contas bloqueadas, hackeadas ou banidas e disputas contra plataformas digitais.",
      areaServed: "BR",
      telephone: `+${whatsappPhone}`,
      founder: {
        "@type": "Person",
        name: "Dr. Luiz Braz de Melo Machado Junior",
      },
      serviceType: [
        "Direito Digital",
        "Recuperação de contas digitais",
        "Ações contra plataformas digitais",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5f2] text-[#1c1917] selection:bg-[#e2b879]/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden bg-[#252525] text-white">
        <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8 sm:py-4">
          <Link
            href="#"
            className="flex shrink-0 items-center"
            aria-label="BSB Escritório de Advogados"
          >
            <Image
              src="/bsb-logo.png"
              alt="BSB Escritório de Advogados"
              width={1352}
              height={1168}
              className="h-auto w-[104px] sm:w-[120px]"
              priority
              sizes="(min-width: 640px) 120px, 104px"
            />
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex">
            <Link href="#atuacao" className="transition-colors hover:text-white">
              Plataformas
            </Link>
            <Link href="#processo" className="transition-colors hover:text-white">
              Como funciona
            </Link>
            <Link href="#sobre" className="transition-colors hover:text-white">
              Sobre
            </Link>
            <Link href="#faq" className="transition-colors hover:text-white">
              Dúvidas
            </Link>
          </div>

          <Link
            href={primaryWhatsApp}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-neon-cta hidden items-center gap-2 rounded-full bg-[#e2b879] px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-black/20 transition-colors hover:bg-[#f0ca8d] md:inline-flex"
          >
            Consulta pelo WhatsApp
            <Phone size={17} />
          </Link>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 pb-14 pt-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-20 lg:pt-14">
          <div className="min-w-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e2b879]/30 bg-white/5 px-4 py-2 text-sm font-semibold text-[#f0ca8d]">
              <ShieldCheck size={18} />
              Direito Digital | OAB/SP 548.486
            </div>

            <h1 className="max-w-3xl font-serif text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Recupere sua conta bloqueada, hackeada ou banida.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Se Instagram, WhatsApp, Facebook, Google ou uma plataforma de vendas
              ignorou seu suporte, a BSB Escritório de Advogados avalia seu caso e atua para
              buscar a recuperação do acesso com urgência.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryWhatsApp}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-neon-cta inline-flex items-center justify-center gap-3 rounded-full bg-[#e2b879] px-7 py-4 text-base font-bold text-zinc-950 shadow-xl shadow-black/25 transition-colors hover:bg-[#f0ca8d] sm:px-8"
              >
                <span className="text-center sm:whitespace-nowrap">
                  Avaliar meu caso no WhatsApp
                </span>
                <ArrowRight size={20} />
              </Link>
              <p className="text-sm text-zinc-400">
                Atendimento online em todo o Brasil. Análise inicial sem deslocamento.
              </p>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                "Conta invadida",
                "Banimento indevido",
                "Suporte sem resposta",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-zinc-200"
                >
                  <CheckCircle2 className="text-[#e2b879]" size={18} />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/10 backdrop-blur lg:w-[calc(100vw-4rem)] lg:max-w-[calc(80rem-4rem)]">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e2b879]">
                  Plataformas atendidas
                </p>
                <span className="rounded-full border border-[#e2b879]/30 bg-[#e2b879]/10 px-3 py-1 text-xs font-bold text-[#f0ca8d]">
                  20+
                </span>
              </div>

              <div className="platform-ticker mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div
                  className="platform-ticker-track flex w-max"
                  style={{ animation: "platform-ticker 14s linear infinite" }}
                >
                  {[0, 1].map((group) => (
                    <div
                      key={group}
                      className="flex shrink-0 items-center gap-3 pr-3"
                      aria-hidden={group === 1}
                    >
                      {supportedPlatforms.map((platform) => (
                        <span
                          key={`${platform.name}-${group}`}
                          title={platform.name}
                          aria-label={platform.name}
                          className="group flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white shadow-lg shadow-black/20 ring-1 ring-white/40 transition duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-[#e2b879]/20"
                        >
                          <Image
                            src={
                              platform.iconSrc ??
                              `https://www.google.com/s2/favicons?domain=${platform.domain}&sz=128`
                            }
                            alt=""
                            width={30}
                            height={30}
                            className="size-7 rounded transition duration-300 group-hover:scale-110"
                          />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative mx-auto mt-2 flex w-full max-w-[520px] justify-center lg:-mt-24 lg:max-w-[600px] lg:justify-end">
            <div className="absolute bottom-0 left-1/2 h-[86%] w-[92%] -translate-x-1/2 rounded-[2rem] bg-[#e2b879] shadow-2xl shadow-black/30 lg:left-0 lg:right-0 lg:h-[68%] lg:w-full lg:translate-x-0" />
            <div className="relative z-10 h-[430px] w-full max-w-[440px] overflow-hidden sm:h-[500px] lg:h-[650px] lg:overflow-visible">
              <Image
                src="/dr-luiz-hero.png"
                alt="Dr. Luiz Braz de Melo Machado Junior, advogado especialista em Direito Digital"
                fill
                className="scale-100 object-contain object-bottom drop-shadow-2xl transition-transform duration-500 lg:origin-bottom lg:scale-110 lg:-translate-x-10 lg:hover:scale-[1.15]"
                priority
                sizes="(min-width: 1024px) 600px, 85vw"
              />
            </div>
            <div className="absolute bottom-5 left-4 z-20 max-w-[270px] rounded-xl border border-white/10 bg-zinc-950/85 p-4 shadow-2xl backdrop-blur sm:bottom-8 sm:left-6">
              <p className="text-sm font-bold text-white">Dr. Luiz Braz de Melo Machado Junior</p>
              <p className="mt-1 text-xs leading-5 text-zinc-300">
                Atuação em disputas contra plataformas digitais e recuperação de
                ativos online.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-20 border-t border-white/10 bg-black/10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 py-8 sm:px-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.value} className="border-l border-[#e2b879]/50 pl-4">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm leading-5 text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="atuacao" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">
              Plataformas que atuamos
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold text-zinc-950 md:text-5xl">
              Redes sociais, contas, anúncios, bancos e marketplaces.
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-600">
              A prioridade é entender a plataforma, reunir provas e agir antes que
              a perda de acesso comprometa receita, reputação ou dados pessoais.
            </p>
          </div>

          <div className="mt-10 rounded-xl border border-amber-200 bg-[#fffaf2] p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-bold text-zinc-950">
                  Principais plataformas atendidas
                </h3>
                <p className="mt-1 text-sm leading-6 text-zinc-600">
                  Se a sua plataforma não estiver na lista, a equipe ainda pode
                  avaliar o caso pelo WhatsApp.
                </p>
              </div>
              <Link
                href={primaryWhatsApp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition hover:text-amber-800"
              >
                Consultar minha plataforma
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-5 gap-3 sm:grid-cols-8 md:grid-cols-10">
              {supportedPlatforms.map((platform, index) => (
                <span
                  key={platform.name}
                  title={platform.name}
                  aria-label={platform.name}
                  className="platform-icon-tile group flex aspect-square items-center justify-center rounded-xl border border-amber-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-400 hover:shadow-xl hover:shadow-amber-900/10"
                  style={{ animationDelay: `${(index % 8) * 120}ms` }}
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-zinc-50 shadow-inner transition duration-300 group-hover:scale-110 group-hover:bg-[#fff7e8] sm:size-12">
                    <Image
                      src={
                        platform.iconSrc ??
                        `https://www.google.com/s2/favicons?domain=${platform.domain}&sz=128`
                      }
                      alt=""
                      width={32}
                      height={32}
                      className="size-7 rounded sm:size-8"
                    />
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {platformCases.map(({ title, description, icon: Icon, message }) => (
              <Link
                key={title}
                href={whatsappUrl(message)}
                target="_blank"
                rel="noreferrer"
                className="group rounded-lg border border-zinc-200 bg-[#fbfaf8] p-6 transition hover:-translate-y-1 hover:border-[#e2b879] hover:shadow-xl hover:shadow-zinc-200/70"
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="rounded-lg bg-[#e2b879]/15 p-3 text-amber-800">
                    <Icon size={26} />
                  </div>
                  <ArrowRight
                    className="mt-2 text-zinc-300 transition group-hover:translate-x-1 group-hover:text-amber-700"
                    size={20}
                  />
                </div>
                <h3 className="mt-6 text-xl font-bold text-zinc-950">{title}</h3>
                <p className="mt-3 leading-7 text-zinc-600">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="processo" className="bg-[#121316] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#e2b879]">
                Método de atuação
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
                Um caminho claro para sair do suporte infinito.
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-400">
                O usuário não precisa entender termos jurídicos para começar. A
                primeira etapa é organizar a história e provar que a conta é sua.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {processSteps.map(({ title, description, icon: Icon }, index) => (
                <div key={title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="text-[#e2b879]" size={30} />
                    <span className="font-serif text-4xl font-bold text-white/10">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-b from-[#fffaf2] to-[#e2b879]/30">
            <Image
              src="/dr-luiz-about.png"
              alt="Dr. Luiz Braz de Melo Machado Junior"
              fill
              className="object-contain object-bottom"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">
              Autoridade jurídica
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold text-zinc-950 md:text-5xl">
              Técnica, urgência e comunicação direta.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-600">
              A BSB Escritório de Advogados atua em Direito Digital e disputas contra plataformas
              quando contas, perfis, canais ou ativos online são bloqueados,
              invadidos ou removidos sem uma resposta adequada.
            </p>
            <p className="mt-5 text-lg leading-8 text-zinc-600">
              A abordagem combina análise documental, estratégia jurídica e
              acompanhamento próximo, com atendimento digital para clientes em todo
              o Brasil.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Atuação focada em contas digitais, redes sociais e plataformas de venda.",
                "Avaliação de tutela de urgência quando há risco ou prejuízo relevante.",
                "Orientação objetiva sobre provas, documentos e próximos passos.",
              ].map((item) => (
                <div key={item} className="flex gap-3 text-zinc-800">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-amber-700" size={22} />
                  <p className="font-medium leading-7">{item}</p>
                </div>
              ))}
            </div>

            <Link
              href={primaryWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-bold text-amber-700 transition hover:text-amber-800"
            >
              Falar diretamente pelo WhatsApp
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f5f2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">
              Confiança
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold text-zinc-950 md:text-5xl">
              Histórias parecidas com a sua.
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-600">
              Depoimentos resumidos de clientes que buscaram orientação após perda
              de acesso, bloqueios ou invasões.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="rounded-lg border border-zinc-200 bg-white p-7 shadow-sm"
              >
                <blockquote className="leading-8 text-zinc-700">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-zinc-100 pt-5">
                  <p className="font-bold text-zinc-950">{testimonial.name}</p>
                  <p className="mt-1 text-sm font-medium text-amber-700">
                    {testimonial.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700">
              Perguntas frequentes
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold text-zinc-950 md:text-5xl">
              Dúvidas antes de chamar.
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-lg border border-zinc-200 bg-[#fbfaf8] [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-5 p-6 text-lg font-bold text-zinc-950">
                  {faq.question}
                  <ArrowRight
                    className="shrink-0 text-amber-700 transition group-open:rotate-90"
                    size={20}
                  />
                </summary>
                <p className="px-6 pb-6 leading-8 text-zinc-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f5f2] px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Clock3 className="mx-auto text-amber-700" size={38} />
          <h2 className="mt-5 font-serif text-4xl font-bold text-zinc-950 md:text-6xl">
            Quanto antes agir, melhor para preservar provas e acesso.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
            Conte o que aconteceu com sua conta. A equipe avalia o cenário e indica
            os próximos passos com clareza.
          </p>
          <Link
            href={primaryWhatsApp}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-neon-cta mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-zinc-950 px-8 py-5 text-lg font-bold text-white shadow-xl transition hover:bg-zinc-800"
          >
            <MessageSquare size={24} />
            Avaliar meu caso gratuitamente
          </Link>
          <p className="mt-5 text-sm text-zinc-500">
            A análise não garante resultado. Cada caso depende de provas, contexto e
            decisão judicial quando houver ação.
          </p>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white px-4 py-10 text-center text-zinc-500">
        <p className="font-medium">
          © {new Date().getFullYear()} BSB Escritório de Advogados - Dr. Luiz Braz de Melo Machado Junior
          (OAB/SP 548.486)
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6">
          Este site não faz parte do Google LLC, Meta Platforms Inc. ou outras
          plataformas citadas. A atuação é exclusivamente jurídica.
        </p>
      </footer>

      <Link
        href={primaryWhatsApp}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a BSB Escritório de Advogados pelo WhatsApp"
        className="whatsapp-neon-cta whatsapp-floating-icon fixed bottom-8 right-8 z-50 hidden size-16 items-center justify-center rounded-full p-0 text-white shadow-2xl md:inline-flex"
      >
        <MessageCircle size={31} strokeWidth={2.4} />
      </Link>
    </main>
  );
}
