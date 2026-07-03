import React from 'react';

const students = [
  { name: "Ali", marks: 95 },
  { name: "Sara", marks: 75 },
  { name: "Ahmed", marks: 45 },
  { name: "Zain", marks: 85 }
];

function App() {
  const getGrade = (marks) => {
    if (marks >= 90) return "A";
    if (marks >= 80) return "B";
    if (marks >= 70) return "C";
    if (marks >= 60) return "D";
    if (marks >= 50) return "E";
    return "F";
  };

  return (
    <div>
      <h1>Student Results</h1>
      {students.map((s, index) => {
        const grade = getGrade(s.marks);
        return (
          <div key={index} style={{ marginBottom: "20px", border: "1px solid black", padding: "10px" }}>
            <p><strong>Name:</strong> {s.name}</p>
            <p><strong>Marks:</strong> {s.marks}</p>
            <p><strong>Grade:</strong> {grade}</p>
            {grade === "F" && <h3 style={{ color: "red" }}>Status: Fail</h3>}
          </div>
        );
      })}
    </div>
  );
}

export default App;