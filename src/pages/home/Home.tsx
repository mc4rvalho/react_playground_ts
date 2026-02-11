interface homeProps {
  titulo: string;
  texto: string;
}

export function Home(props: homeProps) {
  return (
    <div>
      <h2>{props.titulo}</h2>
      <p>{props.texto}</p>
    </div>
  );
}
