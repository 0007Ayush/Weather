import React from 'react';

const Graph1 = () => {
  return (
    <div className="main">

      <div className="g1">
        <i>&#x1F32C;</i>
        <h2>Wind</h2>
      </div>

      {/* Graph ka container */}
      <div className="g2">
        <div className="graph">
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <path
              d="M10,50 Q30,10 50,50 T90,50"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </div>

      <div className="g3">
        <h3>12km/h</h3>
      </div>

    </div>
  );
};

export default Graph1;