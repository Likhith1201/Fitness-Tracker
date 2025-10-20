import React, { useState, useEffect } from 'react';
import WorkoutForm from './components/WorkoutForm';
import WorkoutList from './components/WorkoutList';
import CaloriesChart from './components/CaloriesChart';
import './App.css';

function App() {
  const [workouts, setWorkouts] = useState(
    JSON.parse(localStorage.getItem('workouts')) || []
  );

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (workout) => {
    setWorkouts([...workouts, workout]);
  };

  const deleteWorkout = (index) => {
    const newWorkouts = workouts.filter((_, i) => i !== index);
    setWorkouts(newWorkouts);
  };

  const toggleComplete = (index) => {
    const newWorkouts = workouts.map((w, i) =>
      i === index ? { ...w, completed: !w.completed } : w
    );
    setWorkouts(newWorkouts);
  };

  return (
    <div className="App">
      <h1>🏋️ Fitness Tracker</h1>
      <WorkoutForm addWorkout={addWorkout} />
      <WorkoutList
        workouts={workouts}
        deleteWorkout={deleteWorkout}
        toggleComplete={toggleComplete}
      />
      {workouts.length > 0 && <CaloriesChart workouts={workouts} />}
    </div>
  );
}

export default App;
