import React, { useState, useEffect } from 'react';
import '../App.css';  // ek level upar jaake access karo


const UploadHistory = () => {
  const [uploadHistory, setUploadHistory] = useState([]);

  useEffect(() => {
    const storedUploads = JSON.parse(localStorage.getItem('uploadHistory')) || [];
    setUploadHistory(storedUploads);
  }, []);

  return (
    <div className="upload-history">
      <h3>Upload History</h3>
      <table>
        <thead className='table'>
          <tr className='hist'>
            <th>FileName</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {uploadHistory.map((upload, idx) => (
            <tr key={idx}>
              <td>{upload.fileName}</td>
              <td>{upload.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UploadHistory;
