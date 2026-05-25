import Link from "next/link";

export default function Page() {

  const services = [
    {
      title: "Packers & Movers",
      image:
        "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop",
      description:
        "Professional household and office shifting services.",
      link: "https://hiteckpackers.com/",
    },

    {
      title: "Industrial Logistics",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
      description:
        "Industrial and commercial transport solutions.",
      link: "/services",
    },

    {
      title: "Warehouse Service",
      image:
        "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1200&auto=format&fit=crop",
      description:
        "Safe and secure warehouse storage facilities.",
      link: "/services",
    },
  ];

  return (
    <main className="bg-white overflow-hidden">

      {/* HERO */}

      <section className="relative min-h-screen flex items-center">

        <img
          src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1400&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 py-36">

          <div className="max-w-3xl">

            <div className="inline-block px-4 py-2 rounded-full bg-sky-500/20 text-sky-300 mb-6 text-sm">
              Trusted Logistics Company
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">

              Fast & Reliable

              <span className="block text-sky-400">
                Transport Services
              </span>

            </h1>

            <p className="text-slate-300 text-lg leading-8 mb-10">

              Hiteck Transport provides transport,
              logistics, warehouse and relocation services
              across India.

            </p>

            <div className="flex flex-col sm:flex-row gap-4">

              <Link
                href="/contact"
                className="bg-sky-500 hover:bg-sky-400 transition text-white px-8 py-4 rounded-xl font-semibold text-center"
              >
                Contact Us
              </Link>

              <Link
                href="/services"
                className="border border-white/20 bg-white/10 text-white px-8 py-4 rounded-xl text-center"
              >
                Our Services
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* SERVICES */}

      <section className="bg-slate-950 py-20">

        <div className="max-w-7xl mx-auto px-5">

          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Our Services
            </h2>

            <p className="text-slate-400">
              Professional logistics solutions
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service) => (

              <a
                key={service.title}
                href={service.link}
                target={
                  service.link.startsWith("http")
                    ? "_blank"
                    : "_self"
                }
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden block hover:scale-[1.02] transition"
              >

                <img
                  src={service.image}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">

                  <h3 className="text-2xl font-bold text-white mb-4">
                    {service.title}
                  </h3>

                  <p className="text-slate-400 mb-6 leading-7">
                    {service.description}
                  </p>

                  <div className="text-sky-400 font-semibold">
                    Read More →
                  </div>

                </div>

              </a>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
}