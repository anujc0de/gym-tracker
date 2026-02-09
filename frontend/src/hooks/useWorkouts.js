import { useState, useCallback } from "react";
import { workoutService } from "../services/workoutService";

export const useWorkouts = (onError, onSuccess) => {
  const [workouts, setWorkouts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchByMember = useCallback(async (memberId) => {
    if (!memberId) return;

    setIsLoading(true);
    try {
      const data = await workoutService.getByMemberId(memberId);
      setWorkouts(data);
    } catch (err) {
      onError?.(`Failed to load workouts: ${err.response?.data?.message || err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [onError]);

  const create = useCallback(async (memberId, workoutData) => {
    try {
      await workoutService.create(memberId, workoutData);
      await fetchByMember(memberId);
      onSuccess?.("Workout logged!");
    } catch (err) {
      onError?.(`Failed to log workout: ${err.response?.data?.message || err.message}`);
      throw err;
    }
  }, [fetchByMember, onError, onSuccess]);

  const remove = useCallback(async (id, memberId) => {
    const confirmed = window.confirm("Are you sure you want to delete this workout?");
    if (!confirmed) return false;

    setIsLoading(true);
    try {
      await workoutService.delete(id);
      await fetchByMember(memberId);
      onSuccess?.("Workout deleted!");
      return true;
    } catch (err) {
      onError?.(`Failed to delete workout: ${err.response?.data?.message || err.message}`);
      setIsLoading(false);
      throw err;
    }
  }, [fetchByMember, onError, onSuccess]);

  return { workouts, isLoading, fetchByMember, create, remove };
};

export default useWorkouts;
