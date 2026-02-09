import apiClient from "./apiClient";

export const memberService = {
  getAll: () => apiClient.get("/members").then((res) => res.data),
};

export default memberService;
