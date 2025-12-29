
import React from 'react';
import { HistoryItem } from '../types';

interface HistoryModalProps {
  history: HistoryItem[];
  onClose: () => void;
  onClear: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ history, onClose, onClear }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl flex flex-col max-h-[80vh] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">历史记录</h2>
          <div className="flex gap-4">
            <button onClick={onClear} className="text-red-500 text-sm">清空</button>
            <button onClick={onClose} className="text-gray-400"><i className="fa-solid fa-xmark text-xl"></i></button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {history.length === 0 ? (
            <div className="text-center py-10 text-gray-400 italic">暂无历史记录</div>
          ) : (
            history.map((item) => (
              <div key={item.id} className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-gray-400">
                    {new Date(item.timestamp).toLocaleString()}
                  </span>
                  <span className="text-xs px-2 py-0.5 bg-blue-50 text-[#56b4f7] rounded">
                    {item.config.min}~{item.config.max} | {item.config.count}个
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.numbers.map((n, i) => (
                    <span key={i} className="text-lg font-bold text-[#56b4f7]">{n}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
        
        <div className="p-4 border-t bg-gray-50">
          <button 
            onClick={onClose}
            className="w-full py-3 bg-gray-200 text-gray-600 rounded-xl font-medium"
          >
            返回
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;
