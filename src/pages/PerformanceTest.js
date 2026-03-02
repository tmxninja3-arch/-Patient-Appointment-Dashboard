import React, { useState, useEffect } from "react";
import api from "../services/api";
import "./PerformanceTest.css";

const PerformanceTest = () => {
  const [count, setCount] = useState(0);

  
  // STEP 1: Normal Function (WRONG WAY)
  // This function runs on EVERY render
  // const fetchPatientsNormal = () => {
  //   console.log("Normal Function Called");
  // };
  
  // fetchPatientsNormal();

 
  // STEP 2: useEffect (CORRECT WAY)
  // This runs only ONCE when component mounts

  useEffect(() => {
    console.log("useEffect Called");
  }, []);

  
  // STEP 3: API Call - Wrong Way (Without useEffect)

  
  //   api.get("/users").then((res) => {
  //   console.log("API Called Without useEffect", res.data.length);
      
  // });

 
  // STEP 3: API Call - Correct Way (With useEffect)
 
  useEffect(() => {
    api.get("/users").then((res) => {
      console.log("API Called With useEffect - Single Time", res.data.length);
    });
  }, []);

  return (
    <div className="performance-container">
      <div className="performance-header">
        <h1>Performance Test Page</h1>
       
      </div>

      {/* Counter to trigger re-renders */}
      <div className="counter-section">
        <h3>🔄 Click Button to Trigger Re-render</h3>
        <p>Every click changes state → component re-renders</p>
        <div className="counter-display">
          <span className="counter-value">{count}</span>
        </div>
        <button className="counter-btn" onClick={() => setCount(count + 1)}>
          Click Me (Count: {count})
        </button>
        <p className="hint">
          After clicking, check console — Normal Function prints again but
          useEffect does NOT
        </p>
      </div>


      {/* Summary */}
      <div className="summary-section">
        <h2>📋 Quick Summary</h2>
        <table className="summary-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Normal Function</th>
              <th>useEffect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Runs on every render?</td>
              <td className="wrong-cell">Yes ❌</td>
              <td className="correct-cell">No ✅</td>
            </tr>
            <tr>
              <td>Runs only once?</td>
              <td className="wrong-cell">No ❌</td>
              <td className="correct-cell">Yes ✅ (with [])</td>
            </tr>
            <tr>
              <td>Good for API calls?</td>
              <td className="wrong-cell">No ❌</td>
              <td className="correct-cell">Yes ✅</td>
            </tr>
            <tr>
              <td>Performance</td>
              <td className="wrong-cell">Poor ❌</td>
              <td className="correct-cell">Optimized ✅</td>
            </tr>
            <tr>
              <td>Causes infinite loops?</td>
              <td className="wrong-cell">Possible ❌</td>
              <td className="correct-cell">No ✅</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PerformanceTest;