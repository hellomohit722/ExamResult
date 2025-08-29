import React, { useEffect } from 'react';
import './ResultsPage.css'; // Import the corresponding CSS file

// Data for the student and results (in a real app, this would come from props or an API)
const studentData = {
  name: "Priya Sharma",
  fatherName: "Rajesh Sharma",
  branch: "Computer Science and Engineering",
  rollNo: "2022UGCS051",
  semester: "3rd Semester",
  summary: {
    totalMarks: 535,
    cgpa: 8.25,
    sgpa: 8.45,
    status: "PASS"
  }
};

const resultsData = [
  { code: 'CS5401', subject: 'Database Management System', test1: '15.00', test2: '18.00', assignment: 20, quiz: '13.33', ese: 47, total: 63, grade: 'A' },
  { code: 'CS5402', subject: 'Computer Communication and Network', test1: '21.50', test2: '18.00', assignment: 19, quiz: '11.33', ese: 64, total: 74, grade: 'A' },
  { code: 'CS5403', subject: 'Design and Analysis of Algorithm', test1: '23.50', test2: '17.00', assignment: 18, quiz: '9.00', ese: 65, total: 75, grade: 'A' },
  { code: 'CS5404', subject: 'Soft Computing', test1: '20.50', test2: '16.00', assignment: 20, quiz: '10.67', ese: 66, total: 75, grade: 'A' },
  { code: 'CS5405', subject: 'Java Programming', test1: '20.00', test2: '16.00', assignment: 20, quiz: '10.83', ese: 77, total: 83, grade: 'B' },
  { code: 'CS5456', subject: 'Data Structure and Management Lab', test1: '-', test2: '-', assignment: '-', quiz: '27.50', ese: 48, total: 75, grade: 'B' },
  { code: 'CS5457', subject: 'Computer Graphics and Java Programming Lab', test1: '-', test2: '-', assignment: '-', quiz: '30.00', ese: 62, total: 92, grade: 'A' }
];


const ResultsPage = () => {
  // Function to handle logout
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      alert('Logging out... Redirecting to login page.');
      // In a real app, you would handle state and routing here
      // e.g., window.location.href = '/login';
    }
  };
  
  // Effect for entry animations
  useEffect(() => {
    const cards = document.querySelectorAll('.result-card, .summary-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 80);
    });
  }, []);

  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="header-logo"></div>
          <div className="header-text">
            <h1>National Institute Of Technology</h1>
            <p>Jamshedpur</p>
          </div>
        </div>
      </header>

      <div className="nav-bar">
        <div className="nav-content">
          <div className="nav-title">Welcome to Online Result</div>
          <button className="logout-btn" onClick={handleLogout}>Log Out</button>
        </div>
      </div>

      <div className="container">
        <div className="result-card">
          <div className="student-info">
            <h2>National Institute of Technology, Jamshedpur</h2>
            <p className="info-subtitle">Marksheet of examination held in 3 : M.C.A</p>
            
            <div className="info-grid">
              <div className="info-item"><span className="info-label">Name</span><span className="info-value">{studentData.name}</span></div>
              <div className="info-item"><span className="info-label">Father's Name</span><span className="info-value">{studentData.fatherName}</span></div>
              <div className="info-item"><span className="info-label">Branch</span><span className="info-value">{studentData.branch}</span></div>
              <div className="info-item"><span className="info-label">Roll No.</span><span className="info-value">{studentData.rollNo}</span></div>
              <div className="info-item"><span className="info-label">Semester</span><span className="info-value">{studentData.semester}</span></div>
            </div>
          </div>

          <div className="summary-cards">
            <div className="summary-card"><div className="summary-title">Total Marks</div><div className="summary-value">{studentData.summary.totalMarks}</div></div>
            <div className="summary-card"><div className="summary-title">CGPA</div><div className="summary-value">{studentData.summary.cgpa.toFixed(2)}</div></div>
            <div className="summary-card"><div className="summary-title">SGPA</div><div className="summary-value">{studentData.summary.sgpa.toFixed(2)}</div></div>
            <div className="summary-card"><div className="summary-title">Status</div><div className="summary-value">{studentData.summary.status}</div></div>
          </div>

          <div className="results-table">
            <table>
              <thead>
                <tr>
                  <th>Subject Code</th>
                  <th>Subject</th>
                  <th>Test I</th>
                  <th>Test II</th>
                  <th>Assignment</th>
                  <th>Quiz Avg</th>
                  <th>ESE Sem</th>
                  <th>Total</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {resultsData.map((row) => (
                  <tr key={row.code}>
                    <td>{row.code}</td>
                    <td>{row.subject}</td>
                    <td>{row.test1}</td>
                    <td>{row.test2}</td>
                    <td>{row.assignment}</td>
                    <td>{row.quiz}</td>
                    <td>{row.ese}</td>
                    <td>{row.total}</td>
                    <td><span className={`grade-badge grade-${row.grade}`}>{row.grade}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="result-declaration">
            <h3>📅 Result Declaration Date: 24-12-2024</h3>
            <p>Results have been officially declared and published online.</p>
          </div>

          <div className="disclaimer">
            <h3>⚠️ Disclaimer:</h3>
            <p><strong>NIT Jamshedpur is not responsible for any inadvertent error that may have crept in to publication of the results on Institute's website.</strong> The results published on the Institute's website are for immediate information to the examinees. The results published are provisional and subject to the modification after post-publication scrutiny, if any mistake or dispute arise the result published in hard copy by the Institute UGPEC/PGPEC committee will be treated as authenticate and official.</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>© 2025 National Institute of Technology Jamshedpur. All rights reserved. | Developed by IT&S</p>
      </footer>
    </>
  );
};

export default ResultsPage;