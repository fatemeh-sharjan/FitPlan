import React from "react";
import { useNavigate } from "react-router-dom";

export default function Stepper({ steps }) {
  const navigate = useNavigate();

  const handleStepClick = (index) => {
    switch (index) {
      case 0:
        navigate("/");
        break;
      case 1:
        navigate("/page2");
        break;
      case 2:
        navigate("/page3");
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 max-w-md mx-auto">
      {steps?.map((step, index) => (
        <div key={step.id} className="flex items-start gap-4 relative">
          <div className="flex flex-col items-center">
            <div
              onClick={() => handleStepClick(index)}
              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold z-10 cursor-pointer
                ${
                  step.status === "done"
                    ? "bg-green-500 text-white"
                    : step.status === "active"
                    ? "bg-yellow-400 text-white"
                    : "bg-gray-300 text-gray-700"
                }`}
            >
              {step.status === "done" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : step.status === "active" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6l4 2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    strokeWidth="2"
                    stroke="currentColor"
                  />
                </svg>
              ) : (
                index + 1
              )}
            </div>

            {index !== steps.length - 1 && (
              <div className="w-1 h-20 relative mt-2">
                <div
                  className="absolute top-0 left-0 w-full bg-green-500"
                  style={{
                    height: step.status === "done" ? "100%" : "0%",
                  }}
                ></div>
              </div>
            )}
          </div>

          <div className="mb-8 ">
            <p className="font-semibold text-lg mb-3">{step.title}</p>
            <p className="text-sm text-gray-500">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
