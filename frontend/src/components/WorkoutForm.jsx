import React from "react";

export default function WorkoutForm({ register, handleSubmit, onSubmit, loading, errors, selectedMember }) {
  return (
    <div className="gym-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-lime-400 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <div>
          <h2 className="text-white font-bold text-lg tracking-wider">LOG SESSION</h2>
          <p className="text-gray-500 text-sm">CLIENT: {selectedMember?.name?.toUpperCase() || "SELECT A MEMBER"}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="gym-label">EXERCISE NAME</label>
          <input
            type="text"
            placeholder="e.g. Barbell Squat"
            {...register("exerciseName", { required: "Exercise is required" })}
            className={`gym-input ${errors.exerciseName ? "gym-input-error" : ""}`}
          />
          {errors.exerciseName && <p className="mt-1 text-sm text-red-500 font-medium">{errors.exerciseName.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="gym-label">SETS</label>
            <input
              type="number"
              placeholder="3"
              {...register("sets", { required: "Sets required", min: 1 })}
              className={`gym-input ${errors.sets ? "gym-input-error" : ""}`}
            />
            {errors.sets && <p className="mt-1 text-sm text-red-500 font-medium">{errors.sets.message}</p>}
          </div>
          <div>
            <label className="gym-label">REPS</label>
            <input
              type="number"
              placeholder="10"
              {...register("reps", { required: "Reps required", min: 1 })}
              className={`gym-input ${errors.reps ? "gym-input-error" : ""}`}
            />
            {errors.reps && <p className="mt-1 text-sm text-red-500 font-medium">{errors.reps.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="gym-label">WEIGHT (KG)</label>
            <input
              type="number"
              placeholder="0"
              step="0.5"
              {...register("weight", { min: 0 })}
              className={`gym-input ${errors.weight ? "gym-input-error" : ""}`}
            />
            {errors.weight && <p className="mt-1 text-sm text-red-500 font-medium">{errors.weight.message}</p>}
          </div>
          <div>
            <label className="gym-label">DATE</label>
            <input
              type="date"
              {...register("date", { required: "Date is required" })}
              className={`gym-input ${errors.date ? "gym-input-error" : ""}`}
            />
            {errors.date && <p className="mt-1 text-sm text-red-500 font-medium">{errors.date.message}</p>}
          </div>
        </div>

        <div>
          <label className="gym-label">NOTES</label>
          <textarea
            placeholder="Form cues, RPE, supersets..."
            rows="3"
            {...register("notes")}
            className="gym-input resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="gym-btn-primary mt-6"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          LOG WORKOUT
        </button>
      </form>
    </div>
  );
}
