import type { Student } from '../types';

interface Props {
  students: Student[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
}

export function StudentList({ students, selectedId, onSelect, onDelete }: Props) {
  // TODO: Si no hay estudiantes, muestra un mensaje "No hay estudiantes registrados."
  if (students.length===0){
    return <p>No hay estudiantes registrados.</p>
  }
  // TODO: Renderiza una <ul> con un <li> por cada estudiante.
  //       Cada item debe:
  //       - Resaltar si su id === selectedId (añade clase CSS 'selected')
  //       - Tener un botón para seleccionar el estudiante (llama onSelect)
  //       - Tener un botón para eliminar el estudiante (llama onDelete)
  return (
    <ul>
      {students.map((student)=>(
        <li key={student.id} className={student.id === selectedId ? 'selected' : ''}>
          {student.id}
          <button onClick={()=> onSelect(student.id)}> Select</button>
          <button onClick={()=> onDelete(student.id)}> Delete</button>
        </li>
      ))}
    </ul>
  );
}
