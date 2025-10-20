import React, { useState } from 'react';
import WorkoutItem from './WorkoutItem';

function WorkoutList({ workouts, deleteWorkout, toggleComplete }) {
  const [filter, setFilter] = useState('All');

  const filteredWorkouts =
    filter === 'All'
      ? workouts
      : workouts.filter((w) => w.type === filter);

  return (
    <div className="workout-list">
      <h2>🏃 Workouts</h2>
      <div className="filter">
        <label>Filter by type: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Cardio</option>
          <option>Strength</option>
          <option>Flexibility</option>
        </select>
      </div>
      {filteredWorkouts.length === 0 ? (
        <p>No workouts found.</p>
      ) : (
        <ul>
          {filteredWorkouts.map((workout, index) => (
            <WorkoutItem
              key={index}
              workout={workout}
              index={index}
              deleteWorkout={deleteWorkout}
              toggleComplete={toggleComplete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default WorkoutList;
