
import React from 'react';

interface HeaderProps {
  onShowHistory: () => void;
  onSaveConfig: () => void;
}

const Header: React.FC<HeaderProps> = ({ onShowHistory, onSaveConfig }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
      <button 
        onClick={onSaveConfig}
        className="flex items-center gap-1 text-[#56b4f7] font-medium"
      >
        <i className="fa-solid fa-gear text-xl"></i>
        <span>配置保存</span>
      </button>

      <button 
        onClick={onShowHistory}
        className="flex items-center gap-1 text-[#56b4f7] font-medium"
      >
        <i className="fa-regular fa-rectangle-list text-xl"></i>
        <span>查看历史</span>
      </button>
    </header>
  );
};

export default Header;
