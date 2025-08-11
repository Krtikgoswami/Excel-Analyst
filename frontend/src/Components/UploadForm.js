import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import '../App.css';

const UploadFile = () => {
  const [excelData, setExcelData] = useState([]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
      setExcelData(jsonData);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="upload-form">
      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
      {excelData.length > 0 && (
        <table border="1" cellPadding="8" style={{ marginTop: '20px' }}>
          <tbody>
            {excelData.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UploadFile;
