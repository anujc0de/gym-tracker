import apiClient from "./apiClient";

export const workoutService = {
  getByMemberId: (memberId) =>
    apiClient.get(`/workouts?memberId=${memberId}`).then((res) => res.data),

  create: (memberId, data) =>
    apiClient.post("/workouts", { ...data, memberId }).then((res) => res.data),

  delete: (id) => apiClient.delete(`/workouts/${id}`).then((res) => res.data),
};

export default workoutService;
