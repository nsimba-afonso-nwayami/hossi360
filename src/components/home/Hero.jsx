import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const slides = [
    {
      image: "/img/hero1.jpg",
      title: "Organize as suas atividades. Alcance melhores resultados.",
      description:
        "Simplifique a gestão de tarefas, acompanhe o desempenho das equipas e tenha o controlo das suas atividades numa única plataforma.",
      primary: "Começar agora",
      secondary: "Conhecer a plataforma",
    },
    {
      image: "/img/hero2.jpg",
      title: "Acompanhe o trabalho da sua equipa em tempo real.",
      description:
        "Distribua tarefas, acompanhe o progresso e mantenha todos os colaboradores alinhados com os objetivos da organização.",
      primary: "Criar uma conta",
      secondary: "Como funciona",
    },
    {
      image: "/img/hero3.jpg",
      title: "Mais organização. Mais produtividade. Melhores resultados.",
      description:
        "Centralize a gestão das atividades, simplifique os processos e tome decisões com base no desempenho da sua equipa.",
      primary: "Começar agora",
      secondary: "Entre em contacto",
    },
  ];

  return (
    <section className="pt-20">
      {isMounted ? (
        <Swiper
          modules={[Autoplay, EffectFade]}
          grabCursor={true}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1000}
          loop
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          className="h-[calc(100vh-5rem)] min-h-[550px] max-h-[900px]"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.image}>
              <div className="relative flex h-full items-center overflow-hidden">
                <img
                  src={slide.image}
                  alt={`Hossi360 - Slide ${index + 1}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Sobreposição preta */}
                <div className="absolute inset-0 bg-black/70" />

                {/* Conteúdo */}
                <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
                  <div className="max-w-3xl">
                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                      {slide.title}
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base lg:text-lg">
                      {slide.description}
                    </p>

                    {/* Botões */}
                    <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                      <Link
                        to="/register"
                        className="inline-flex items-center justify-center gap-3 rounded-lg bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-700"
                      >
                        {slide.primary}
                        <i className="fas fa-arrow-right text-xs" />
                      </Link>

                      <HashLink
                        to={
                          index === 0
                            ? "/#como-funciona"
                            : index === 1
                              ? "/#funcionalidades"
                              : "/#contactos"
                        }
                        smooth
                        className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/50 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-brand-900"
                      >
                        {slide.secondary}
                      </HashLink>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Indicadores personalizados */}
          <div className="absolute bottom-10 left-0 z-20 w-full">
            <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 lg:px-8">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => swiperInstance?.slideToLoop(index)}
                  aria-label={`Ir para slide ${index + 1}`}
                  aria-current={
                    activeSlide === index ? "true" : undefined
                  }
                  className={`h-2 rounded-full transition-all duration-500 ${
                    activeSlide === index
                      ? "w-10 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </Swiper>
      ) : (
        <div className="h-[calc(100vh-5rem)] min-h-[550px] max-h-[900px] bg-brand-900" />
      )}
    </section>
  );
}