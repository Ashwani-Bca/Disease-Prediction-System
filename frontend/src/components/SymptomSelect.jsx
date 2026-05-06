import React, { useState } from 'react';
import { Search, Check, X } from 'lucide-react';

const SymptomSelect = ({ symptoms, selected, onToggle }) => {
  const [query, setQuery] = useState('');

  const filtered = symptoms.filter(s => 
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
          placeholder="Search symptoms..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
        {selected.map(id => {
          const symptom = symptoms.find(s => s.id === id);
          return (
            <span key={id} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {symptom?.name}
              <button onClick={() => onToggle(id)} className="ml-2 inline-flex items-center p-0.5 rounded-full hover:bg-blue-200">
                <X className="w-3 h-3" />
              </button>
            </span>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto p-2 border rounded-xl">
        {filtered.map(symptom => (
          <button
            key={symptom.id}
            onClick={() => onToggle(symptom.id)}
            className={`flex items-center justify-between p-3 rounded-xl border text-left transition ${
              selected.includes(symptom.id)
                ? 'bg-blue-50 border-blue-200 text-blue-700'
                : 'bg-white border-gray-100 hover:border-blue-100 hover:bg-gray-50'
            }`}
          >
            <span className="text-sm font-medium">{symptom.name}</span>
            {selected.includes(symptom.id) && <Check className="w-4 h-4" />}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SymptomSelect;
