
import React from 'react';

interface ActionButtonsProps {
  onReset: () => void;
  onGenerate: () => void;
  onShare: () => void;
  onCopy: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ onReset, onGenerate, onShare, onCopy }) => {
  const btnClass = "py-4 bg-[#56b4f7] text-white rounded-lg font-medium text-lg shadow-sm active:scale-95 transition-all";
  
  return (
    <div className="grid grid-cols-2 gap-4">
      <button onClick={onReset} className={btnClass}>重置</button>
      <button onClick={onGenerate} className={btnClass}>生成</button>
      <button onClick={onShare} className={btnClass}>分享结果</button>
      <button onClick={onCopy} className={btnClass}>复制结果</button>
    </div>
  );
};

export default ActionButtons;
