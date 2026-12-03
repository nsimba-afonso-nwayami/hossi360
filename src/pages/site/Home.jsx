import Hero from "../../components/home/Hero";
import Beneficios from "../../components/home/Beneficios";
import ComoFunciona from "../../components/home/ComoFunciona";
import Funcionalidades from "../../components/home/Funcionalidades";
import Planos from "../../components/home/Planos";
import PerguntasFrequentes from "../../components/home/PerguntasFrequentes";
import Contatos from "../../components/home/Contatos";

export default function Home() {
  return (
    <>
      <title>Hossi360</title>

      <Hero />
      <Beneficios />
      <ComoFunciona />
      <Funcionalidades />
      <Planos />
      <PerguntasFrequentes />
      <Contatos />
    </>
  );
}
