import { useState, useEffect, useCallback } from "react";
import { memberService } from "../services/memberService";

export const useMembers = (onError) => {
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMembers = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await memberService.getAll();
      setMembers(data);
    } catch (err) {
      onError?.(`Failed to load members: ${err.response?.data?.message || err.message}`);
    } finally {
      setIsLoading(false);
    }
  }, [onError]);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  return { members, isLoading, refetch: fetchMembers };
};

export default useMembers;
