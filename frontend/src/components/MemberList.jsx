import React from "react";

export default function MemberList({ members, selectedId, onSelect, loading }) {
  return (
    <div className="gym-card h-full">
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center gap-2 text-lime-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="font-bold text-sm tracking-wider">MEMBERS</span>
        </div>
      </div>

      <div className="p-2 space-y-1">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-lime-400 border-t-transparent"></div>
          </div>
        ) : (
          members.map((member) => (
            <div
              key={member.id}
              onClick={() => onSelect(member.id)}
              className={`member-item ${selectedId === member.id ? "active" : ""}`}
            >
              <h3 className={`font-bold text-sm ${selectedId === member.id ? "text-black" : "text-white"}`}>
                {member.name.toUpperCase()}
              </h3>
              <p className={`text-xs mt-1 ${selectedId === member.id ? "text-black/70" : "text-gray-500"}`}>
                JOINED: {member.joinDate || "N/A"}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
