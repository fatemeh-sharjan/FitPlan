import React from "react";

function ProgramCard({ title, coach }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 p-6">
      <div className="w-24 h-24 rounded-full border-2 border-blue-500 flex items-center justify-center">
        <div className="w-18 h-18 bg-blue-500 rounded-full flex items-center justify-center">
          <span className="text-4xl text-white">💪</span>
        </div>
      </div>

      <h2 className="text-lg font-bold">{title}</h2>

      <p className="text-gray-500">مربی: {coach}</p>
    </div>
  );
}

export default ProgramCard;
