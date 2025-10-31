export function Emprestados({ livros }) {
  return (
    <div>
      <h2> Emprestados</h2>
      <ul>
        {livros.map((livro) => (
          <li>
            {livro.titulo} — {livro.autor} (para: {livro.emprestadoPara})
          </li>
        ))}
      </ul>
    </div>
  );
}