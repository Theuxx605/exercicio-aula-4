import { Disponiveis } from './Disponiveis';
import { Emprestados } from './Emprestados';
import { Reservados } from './Reservados';

export function Biblioteca({ disponiveis, emprestados, reservados }) {
  return (
    <div>
      <h1> Biblioteca</h1>
      <Disponiveis livros={disponiveis} />
      <Emprestados livros={emprestados} />
      <Reservados livros={reservados} />
    </div>
  );
}