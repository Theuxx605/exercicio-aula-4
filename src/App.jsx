import { Biblioteca } from './components/Biblioteca/Biblioteca';

const disponiveis = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis' },
  { id: 2, titulo: 'O Alquimista', autor: 'Paulo Coelho' },
];

const emprestados = [
  { id: 3, titulo: '1984', autor: 'George Orwell', emprestadoPara: 'João' },
  { id: 4, titulo: 'A Revolução dos Bichos', autor: 'George Orwell', emprestadoPara: 'Maria' },
];

const reservados = [
  { id: 5, titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', dataReserva: '2025-10-30' },
  { id: 6, titulo: 'Capitães da Areia', autor: 'Jorge Amado', dataReserva: '2025-10-29' },
];

export default function App() {
  return (
    <Biblioteca
      disponiveis={disponiveis}
      emprestados={emprestados}
      reservados={reservados}
    />
  );
}