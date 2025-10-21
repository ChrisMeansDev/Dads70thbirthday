import React from "react";
import "./App.css";

const NUM_PARTICLES = 180;
const LOOPS = 9;

const App: React.FC = () => {
  const particles = Array.from({ length: NUM_PARTICLES }, (_, i) => i + 1);

  return (
    <div className="App">
      <div className="spiroGraph">
        {particles.map((step) => (
          <div
            key={step}
            className="arm"
            style={{
              transform: `rotate(${(360 / NUM_PARTICLES) * step}deg)`,
              animationDelay: `${step * 0.02}s`,
            }}
          >
            <div
              className="foreArm"
              style={{
                transform: `rotate(${(360 / NUM_PARTICLES) * LOOPS * step}deg)`,
              }}
            >
              <div
                className="particle"
                style={{
                  backgroundColor: `hsl(${
                    (360 / NUM_PARTICLES) * step + Math.random() * 30
                  }, 100%, 50%)`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <h1 className="title">Happy 70th Birthday, Dad!</h1>
    </div>
  );
};

export default App;
