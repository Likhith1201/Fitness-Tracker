import React, { useState } from 'react';

function WorkoutForm({ addWorkout }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Cardio');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !duration || !calories) return;

    addWorkout({
      name,
      type,
      duration,
      calories,
      date: date || new Date().toISOString().split('T')[0],
      completed: false,
    });

    setName('');
    setType('Cardio');
    setDuration('');
    setCalories('');
    setDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="workout-form">
      <input
        type="text"
        placeholder="Workout Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Cardio</option>
        <option>Strength</option>
        <option>Flexibility</option>
      </select>
      <input
        type="number"
        placeholder="Duration (mins)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <input
        type="number"
        placeholder="Calories Burned"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button type="submit">➕ Add Workout</button>
    </form>
  );
}

export default WorkoutForm;
