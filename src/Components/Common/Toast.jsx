import React from 'react';
import { IoClose } from 'react-icons/io5';

const Toast = ({ toast, onRemove }) => {
  const bgColor = toast.type === 'success' 
    ? 'bg-green-500' 
    : toast.type === 'error' 
    ? 'bg-red-500' 
    : 'bg-blue-500';

  return (
    <div className={`${bgColor} text-white px-4 py-3 rounded-md shadow-lg mb-2 flex items-center justify-between min-w-[300px]`}>
      <span>{toast.message}</span>
      <button
        onClick={() => onRemove(toast.id)}
        className="ml-4 hover:text-gray-200"
      >
        <IoClose className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Toast;