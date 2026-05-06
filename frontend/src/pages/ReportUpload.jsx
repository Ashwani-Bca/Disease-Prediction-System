import React, { useState } from 'react';
import api from '../api/axios';
import { Upload, FileText, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const ReportUpload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && (selected.type === 'application/pdf' || selected.type.startsWith('image/'))) {
      setFile(selected);
      setError(null);
    } else {
      setError('Please select a valid PDF or Image file.');
      setFile(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await api.post('/patient/report/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess(response.data);
      setFile(null);
    } catch (err) {
      setError('Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Medical Reports</h1>
        <p className="text-gray-500">Our AI will extract key medical data from your lab results</p>
      </div>

      <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
        {!success ? (
          <>
            <div className="mb-6 flex justify-center">
              <div className="p-4 bg-blue-50 rounded-full">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Select a file</h3>
            <p className="text-gray-400 mb-8">PDF, JPG, or PNG (Max 5MB)</p>
            
            <input
              type="file"
              id="file-upload"
              className="hidden"
              onChange={handleFileChange}
              accept=".pdf,image/*"
            />
            <label
              htmlFor="file-upload"
              className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-bold cursor-pointer hover:bg-gray-50 transition mb-4 inline-block"
            >
              Browse Files
            </label>

            {file && (
              <div className="mt-4 flex items-center justify-center p-3 bg-gray-50 rounded-lg">
                <FileText className="w-5 h-5 text-gray-400 mr-2" />
                <span className="text-sm font-medium text-gray-700">{file.name}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 text-red-600 text-sm flex items-center justify-center">
                <AlertCircle className="w-4 h-4 mr-1" /> {error}
              </div>
            )}

            <div className="mt-8">
              <button
                onClick={handleUpload}
                disabled={!file || loading}
                className={`px-12 py-3 rounded-xl font-bold transition ${
                  !file || loading
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Start Extraction'}
              </button>
            </div>
          </>
        ) : (
          <div className="animate-in zoom-in duration-300">
            <div className="mb-6 flex justify-center">
              <div className="p-4 bg-green-50 rounded-full">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">Extraction Complete!</h3>
            <p className="text-gray-500 mb-8">We've successfully processed your report.</p>
            
            <div className="bg-gray-50 rounded-xl p-6 text-left mb-8">
              <h4 className="font-bold text-gray-900 mb-4">Extracted Data:</h4>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(success.data).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-xs text-gray-400 uppercase font-bold">{key}</p>
                    <p className="text-sm text-gray-700">{Array.isArray(value) ? value.join(', ') : value}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSuccess(null)}
              className="text-blue-600 font-bold hover:underline"
            >
              Upload another report
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportUpload;
