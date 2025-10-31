export function Reservados({ livros }) {
  return (
    <div>
      <h2> Reservados</h2>
      <ul>
        {livros.map((livro) => (
          <li>
            {livro.titulo} — {livro.autor} (reserva: {livro.dataReserva})
          </li>
        ))}
      </ul>
    </div>
  );
}