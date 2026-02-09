import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import MemberList from "./components/MemberList";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import Toast from "./components/Toast";
import { useMembers, useWorkouts } from "./hooks";

export default function App() {
  const [selectedMemberId, setSelectedMemberId] = useState("");
  const [toast, setToast] = useState(null);
  const { members, isLoading: isLoadingMembers } = useMembers();
  const { workouts, isLoading: isLoadingWorkouts, fetchByMember, create, remove } = useWorkouts(
    (msg) => setToast({ message: msg, type: "error" }),
    (msg) => setToast({ message: msg, type: "success" })
  );

  const { register, handleSubmit, reset, formState: { isSubmitting, errors } } = useForm();

  const selectedMember = members.find((m) => m.id === selectedMemberId);

  useEffect(() => {
    if (members.length > 0 && !selectedMemberId) {
      const firstMemberId = members[0].id;
      setSelectedMemberId(firstMemberId);
      fetchByMember(firstMemberId);
    }
  }, [members, selectedMemberId, fetchByMember]);

  const handleMemberChange = (memberId) => {
    setSelectedMemberId(memberId);
    fetchByMember(memberId);
  };

  const handleCreateWorkout = async (formData) => {
    await create(selectedMemberId, formData);
    reset();
  };

  const handleDeleteWorkout = (workoutId) => {
    remove(workoutId, selectedMemberId);
  };

  const closeToast = () => setToast(null);

  return (
    <div className="min-h-screen bg-[#0f1115] p-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-3rem)]">
          <div className="col-span-3">
            <MemberList
              members={members}
              selectedId={selectedMemberId}
              onSelect={handleMemberChange}
              loading={isLoadingMembers}
            />
          </div>

          <div className="col-span-5">
            {selectedMemberId ? (
              <WorkoutForm
                register={register}
                handleSubmit={handleSubmit}
                onSubmit={handleCreateWorkout}
                loading={isSubmitting}
                errors={errors}
                selectedMember={selectedMember}
              />
            ) : (
              <div className="gym-card h-full flex items-center justify-center">
                <p className="text-gray-500">Select a member to log workout</p>
              </div>
            )}
          </div>

          <div className="col-span-4">
            <WorkoutList
              workouts={workouts}
              loading={isLoadingWorkouts}
              onDelete={handleDeleteWorkout}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
