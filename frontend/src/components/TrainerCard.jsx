import React from 'react';

const TrainerCard = ({ name, specialization, available, onSelect }) => {
  const statusClasses = available 
    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
    : 'bg-red-100 text-red-800 border-red-300';
    
  const statusText = available ? 'Available' : 'Fully Booked';

  return (
    <div className={`p-5 rounded-xl border bg-white shadow-sm hover:shadow-md transition-shadow ${onSelect && available ? 'cursor-pointer hover:border-emerald-400' : ''}`} onClick={() => onSelect && available && onSelect()}>
      <h3 className="text-xl font-bold text-slate-800">{name}</h3>
      <p className="text-slate-600 mb-4">{specialization}</p>
      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${statusClasses}`}>
        {statusText}
      </span>
    </div>
  );
};

export default TrainerCard;
