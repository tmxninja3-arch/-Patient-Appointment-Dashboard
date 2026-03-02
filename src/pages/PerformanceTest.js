import React, { useState, useEffect } from "react";
import api from "../services/api";
import "./PerformanceTest.css";

const PerformanceTest = () => {
  const [count, setCount] = useState(0);

  
  // STEP 1: Normal Function (WRONG WAY)
  // This function runs on EVERY render
  const fetchPatientsNormal = () => {
    console.log("Normal Function Called");
  };
  // This will run every time component re-renders
  fetchPatientsNormal();

 
  // STEP 2: useEffect (CORRECT WAY)
  // This runs only ONCE when component mounts

  useEffect(() => {
    console.log("useEffect Called");
  }, []);

  
  // STEP 3: API Call - Wrong Way (Without useEffect)
  // Uncomment below to see multiple API calls
  
  // api.get("/users").then((res) => {
  //   console.log("API Called Without useEffect", res.data.length);
  // });

  // ==========================================
  // STEP 3: API Call - Correct Way (With useEffect)
  // ==========================================
  useEffect(() => {
    api.get("/users").then((res) => {
      console.log("API Called With useEffect - Single Time", res.data.length);
    });
  }, []);

  return (
    <div className="performance-container">
      <div className="performance-header">
        <h1>Performance Test Page</h1>
        {/* <p>
          This page is for <strong>learning purposes only</strong> — to
          understand the difference between Normal Function execution and
          useEffect execution.
        </p> */}
        {/* <p className="open-console">
          👉 Open Browser Console (F12 → Console) to see the output
        </p> */}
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

      {/* Step 1 Explanation */}
      <div className="test-section wrong-section">
        <div className="section-badge wrong">❌ Step 1 — Wrong Way</div>
        <h2>Normal Function Call</h2>
        <div className="code-block">
          <pre>{`const fetchPatients = () => {
  console.log("Normal Function Called");
};

// Called directly in component body
fetchPatients();`}</pre>
        </div>
        <div className="expected-result">
          <h4>Expected Console Output:</h4>
          <div className="console-box wrong-console">
            <p>Normal Function Called</p>
            <p>Normal Function Called</p>
            <p>Normal Function Called</p>
            <p className="dots">... (prints on every re-render)</p>
          </div>
        </div>
        <div className="explanation wrong-exp">
          <strong>Why?</strong> The function is called directly inside the
          component. React re-runs the entire component function on every state
          change. So this function executes again and again on every re-render.
        </div>
      </div>

      {/* Step 2 Explanation */}
      <div className="test-section correct-section">
        <div className="section-badge correct">✅ Step 2 — Correct Way</div>
        <h2>useEffect Call</h2>
        <div className="code-block">
          <pre>{`useEffect(() => {
  console.log("useEffect Called");
}, []);  // Empty dependency array`}</pre>
        </div>
        <div className="expected-result">
          <h4>Expected Console Output:</h4>
          <div className="console-box correct-console">
            <p>useEffect Called</p>
            <p className="only-once">(prints only ONCE)</p>
          </div>
        </div>
        <div className="explanation correct-exp">
          <strong>Why?</strong> useEffect with empty dependency array [] runs
          only once after initial render. No matter how many times the component
          re-renders, it will NOT run again.
        </div>
      </div>

      {/* Step 3 API Explanation */}
      <div className="test-section api-section">
        <div className="section-badge api-badge">🌐 Step 3 — API Call Test</div>
        <h2>API Performance Comparison</h2>

        <div className="api-comparison">
          <div className="api-box wrong-api-box">
            <h3>❌ Wrong Method</h3>
            <div className="code-block">
              <pre>{`// Without useEffect
axios.get("/users").then(res => {
  console.log(res.data);
});

// Result: Multiple API Calls`}</pre>
            </div>
            <p className="api-note wrong-note">
              API fires on every render — wastes bandwidth
            </p>
          </div>

          <div className="api-box correct-api-box">
            <h3>✅ Correct Method</h3>
            <div className="code-block">
              <pre>{`// With useEffect
useEffect(() => {
  axios.get("/users").then(res => {
    console.log(res.data);
  });
}, []);

// Result: Single API Call`}</pre>
            </div>
            <p className="api-note correct-note">
              API fires only once — efficient and fast
            </p>
          </div>
        </div>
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