export function Disponiveis({ livros }) {
  return (
    <div>
      <h2> Disponíveis</h2>
      <ul>
        {livros.map((livro) => (
          <li>
            {livro.titulo} — {livro.autor}
          </li>
        ))}
      </ul>
    </div>
  );
}