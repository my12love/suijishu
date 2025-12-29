
import React from 'react';
import { GenerationConfig } from '../types';

interface SettingsPanelProps {
  config: GenerationConfig;
  setConfig: React.Dispatch<React.SetStateAction<GenerationConfig>>;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ config, setConfig }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : parseInt(value) || 0
    }));
  };

  return (
    <div className="grid grid-cols-2 gap-y-6 gap-x-8 mb-10">
      <div className="flex items-center justify-between">
        <label className="text-gray-500 font-medium">最小值：</label>
        <input 
          type="number"
          name="min"
          value={config.min}
          onChange={handleChange}
          className="w-24 px-3 py-2 border border-gray-200 rounded text-center focus:outline-none focus:border-[#56b4f7]"
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="text-gray-500 font-medium">最大值：</label>
        <input 
          type="number"
          name="max"
          value={config.max}
          onChange={handleChange}
          className="w-24 px-3 py-2 border border-gray-200 rounded text-center focus:outline-none focus:border-[#56b4f7]"
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="text-gray-500 font-medium">生成个数：</label>
        <input 
          type="number"
          name="count"
          min="1"
          value={config.count}
          onChange={handleChange}
          className="w-24 px-3 py-2 border border-gray-200 rounded text-center focus:outline-none focus:border-[#56b4f7]"
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="text-gray-500 font-medium">允许重复：</label>
        <label className="switch">
          <input 
            type="checkbox"
            name="allowDuplicates"
            checked={config.allowDuplicates}
            onChange={handleChange}
          />
          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
};

export default SettingsPanel;
