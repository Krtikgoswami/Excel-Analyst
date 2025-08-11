// import React, { useState } from 'react';
// import * as XLSX from 'xlsx';
// import NavBar from './NavBar';

// const styles = {
//   dashboard: {
//     fontFamily: 'sans-serif',
//     padding: '20px',
//     backgroundColor: '#f4f7fa',
//     minHeight: '100vh',
//   },
//   content: {
//     background: '#fff',
//     padding: '20px',
//     borderRadius: '12px',
//     marginTop: '20px',
//     boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
//   },
//   section: {
//     marginBottom: '20px',
//   },
//   tableWrapper: {
//     overflowX: 'auto',
//     marginTop: '20px',
//   },
//   table: {
//     width: '100%',
//     borderCollapse: 'collapse',
//   },
//   td: {
//     border: '1px solid #ddd',
//     padding: '8px',
//   },
// };

// const UserDashboard = ({ user }) => {
//   const [activeSection, setActiveSection] = useState('upload');
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [tableData, setTableData] = useState([]);

//   const handleFileUpload = (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const data = new Uint8Array(e.target.result);
//       const workbook = XLSX.read(data, { type: 'array' });
//       const worksheet = workbook.Sheets[workbook.SheetNames[0]];
//       const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

//       setTableData(jsonData);
//       setUploadedFiles((prev) => [...prev, file.name]);
//     };

//     reader.readAsArrayBuffer(file);
//   };

//   const renderSection = () => {
//     switch (activeSection) {
//       case 'upload':
//         return (
//           <div style={styles.section}>
//             <h3>📤 Upload Excel File</h3>
//             <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
//             <div style={styles.tableWrapper}>
//               {tableData.length > 0 ? (
//                 <table style={styles.table}>
//                   <tbody>
//                     {tableData.map((row, rowIndex) => (
//                       <tr key={rowIndex}>
//                         {row.map((cell, colIndex) => (
//                           <td key={colIndex} style={styles.td}>{cell}</td>
//                         ))}
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               ) : (
//                 <p>No data uploaded yet.</p>
//               )}
//             </div>
//           </div>
//         );

//       case 'history':
//         return (
//           <div style={styles.section}>
//             <h3>📚 Upload History</h3>
//             {uploadedFiles.length === 0 ? (
//               <p>No files uploaded yet.</p>
//             ) : (
//               <ul>
//                 {uploadedFiles.map((file, index) => (
//                   <li key={index}>{file}</li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         );

//       case 'profile':
//         return (
//           <div style={styles.section}>
//             <h3>👤 Profile</h3>
//             <p><strong>Name:</strong> {user?.name || 'John Doe'}</p>
//             <p><strong>Email:</strong> {user?.email || 'johndoe@email.com'}</p>
//             <p><strong>Role:</strong> {user?.role || 'User'}</p>
//           </div>
//         );

//       case 'settings':
//         return (
//           <div style={styles.section}>
//             <h3>⚙️ Settings</h3>
//             <p>Here you can manage themes, notifications, and other preferences.</p>
//           </div>
//         );

//       default:
//         return <p>Choose a section from Dashboard.</p>;
//     }
//   };

//   return (
//     <div style={styles.dashboard}>
//       <NavBar onSelectSection={setActiveSection} />
//       <div style={styles.content}>
//         {renderSection()}
//       </div>
//     </div>
//   );
// };

// export default UserDashboard;
