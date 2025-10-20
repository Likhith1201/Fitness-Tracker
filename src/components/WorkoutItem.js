import React from 'react';

function WorkoutItem({ workout, index, deleteWorkout, toggleComplete }) {
  return (
<li className={workout.completed ? 'completed' : ''} data-type={workout.type}>      <div className="workout-info">
        <strong>{workout.name}</strong> ({workout.type}) - {workout.duration} mins, {workout.calories} cal
        <br />
        📅 {workout.date}
      </div>
      <div className="actions">
        <button onClick={() => toggleComplete(index)}>
          {workout.completed ? '✅ Undo' : '✔️ Complete'}
        </button>
        <button onClick={() => deleteWorkout(index)}>🗑️ Delete</button>
      </div>
    </li>
  );
}

export default WorkoutItem;
