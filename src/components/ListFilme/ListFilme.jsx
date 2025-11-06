import {CardFilme} from "../CardFilme/CardFilme"

export function ListFilme({ filmes, onRemoveFilme }) {
  if (filmes.length === 0) {
    return <p>Nenhum filme adicionado ainda.</p>;
  }

  return (
    <>
      {filmes.map((filme, index) => (
        <CardFilme
          key={index}
          filme={filme}
          onRemove={() => onRemoveFilme(index)}
        />
      ))}
    </>
  );
}