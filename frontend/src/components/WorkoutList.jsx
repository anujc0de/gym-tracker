import React, { useState, useRef, useEffect } from "react";

export default function WorkoutList({ workouts, loading, onDelete }) {
  return (
    <div className="gym-card h-full">
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-bold text-sm tracking-wider">HISTORY</h3>
              <p className="text-gray-500 text-xs">TOTAL SESSIONS: {workouts.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-lime-400 text-xs font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            ON TRACK
          </div>
        </div>
      </div>

      <div className="p-4">
        {loading ? (
          <LoadingState />
        ) : workouts.length === 0 ? (
          <EmptyState />
        ) : (
          <WorkoutTable workouts={workouts} onDelete={onDelete} />
        )}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin rounded-full h-6 w-6 border-2 border-lime-400 border-t-transparent"></div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-12">
      <p className="text-gray-500 text-sm">No workouts recorded yet</p>
    </div>
  );
}

function WorkoutTable({ workouts, onDelete }) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-10 gap-2 text-xs text-gray-500 uppercase tracking-wider px-2">
        <div className="col-span-2">Date</div>
        <div className="col-span-3">Exercise</div>
        <div className="col-span-1 text-center">Sets</div>
        <div className="col-span-1 text-center">Reps</div>
        <div className="col-span-1 text-center">KG</div>
        <div className="col-span-2"></div>
      </div>

      {workouts.map((workout) => (
        <WorkoutRow key={workout.id} workout={workout} onDelete={onDelete} />
      ))}
    </div>
  );
}

function WorkoutRow({ workout, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDelete = () => {
    setMenuOpen(false);
    onDelete(workout.id);
  };

  return (
    <div className="bg-[#252830] rounded-lg p-3 hover:bg-[#2d3139] transition-colors">
      <div className="grid grid-cols-10 gap-2 items-center">
        <div className="col-span-2 text-gray-400 text-sm">
          {new Date(workout.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </div>
        <div className="col-span-3">
          <p className="text-white font-semibold text-sm truncate">{workout.exerciseName}</p>
          {workout.notes && <p className="text-gray-500 text-xs truncate">{workout.notes}</p>}
        </div>
        <div className="col-span-1 text-center">
          <span className="text-lime-400 font-bold">{workout.sets}</span>
        </div>
        <div className="col-span-1 text-center text-white">{workout.reps}</div>
        <div className="col-span-1 text-center text-white font-bold">{workout.weight || 0}</div>
        <div className="col-span-2 text-right relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-500 hover:text-white transition-colors p-1"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-8 w-32 bg-[#1a1d23] border border-gray-700 rounded-lg shadow-lg z-10">
              <button
                onClick={handleDelete}
                className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-[#252830] hover:text-red-300 transition-colors first:rounded-t-lg last:rounded-b-lg"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
