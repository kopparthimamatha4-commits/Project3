import React from "react";

const DriverSearchingLoader = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-8">
            <style>{`
        .loader-svg {
          width: 140px;
          height: auto;
          overflow: visible;
        }

        .pulse {
          stroke: #000; /* Primary color assumed black based on other UI */
          stroke-width: 1.5;
          fill: none;
          opacity: 0;
          transform-origin: 60px 40px;
          animation: pulse 2s ease-out infinite;
        }

        .car {
          stroke: #000;
          stroke-width: 1.8;
          fill: none;
          animation: float 1.8s ease-in-out infinite;
        }

        .wheel {
          stroke: #000;
          stroke-width: 1.8;
          fill: none;
          transform-box: fill-box;
          transform-origin: center;
          animation: spin 1.5s linear infinite;
        }

        .human {
          stroke: #000;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
          fill: none;
          animation: breathe 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0% { opacity: 0.5; r: 16px; }
          100% { opacity: 0; r: 34px; }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(4px); }
        }

        @keyframes breathe {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }
        
        .progress-bar-container {
            width: 80%;
            height: 2px;
            background-color: #f1f5f9;
            border-radius: 9999px;
            overflow: hidden;
            margin-top: 10px;
        }
        
        .progress-bar-fill {
            height: 100%;
            background-color: #000;
            width: 0%;
            animation: progress 12s linear forwards; /* Simulated 12s for demo instead of 2m to keep it dynamic */
        }
        
        @keyframes progress {
            0% { width: 0%; }
            100% { width: 90%; } /* Stalls at 90% until matched */
        }
      `}</style>

            <svg
                className="loader-svg"
                viewBox="0 0 120 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Pulse Circle */}
                <circle className="pulse" cx="60" cy="40" r="28" />

                {/* Car */}
                <rect x="40" y="38" width="40" height="12" rx="3" className="car" />
                <circle cx="48" cy="52" r="3" className="wheel" />
                <circle cx="72" cy="52" r="3" className="wheel" />

                {/* Driver (Human Outline) */}
                <circle cx="28" cy="36" r="4" className="human" />
                <path
                    d="M28 40 v12 M28 46 l-5 8 M28 46 l5 8"
                    className="human"
                />
            </svg>

            <div className="flex flex-col items-center gap-2 w-full">
                <p className="text-[13px] font-medium text-slate-500 animate-pulse">Searching for nearby drivers...</p>
                <div className="progress-bar-container">
                    <div className="progress-bar-fill"></div>
                </div>
            </div>
        </div>
    );
};

export default DriverSearchingLoader;
