import React, { useState } from 'react';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [fileData, setFileData] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('http://localhost:3000/api/fileanalyse', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    setFileData(data);
  };

  return (
    <div className="App">
      <h1>File Metadata Microservice</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>
      {fileData && (
        <div>
          <h2>File Metadata:</h2>
          <pre>{JSON.stringify(fileData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;