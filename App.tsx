
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { GenerationConfig, HistoryItem } from './types';

const App: React.FC = () => {
  const [config, setConfig] = useState<GenerationConfig>({
    min: 1,
    max: 100,
    count: 1,
    allowDuplicates: false,
  });

  const [currentResult, setCurrentResult] = useState<number[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isRolling, setIsRolling] = useState(false);
  const [displayNumbers, setDisplayNumbers] = useState<number[]>([]);

  // 模拟微信震动（Web端有限支持）
  const triggerHaptic = () => {
    if (window.navigator.vibrate) window.navigator.vibrate(50);
  };

  const generateNumbers = useCallback(() => {
    const { min, max, count, allowDuplicates } = config;
    if (min >= max) return alert("范围错误");
    if (!allowDuplicates && count > (max - min + 1)) return alert("个数超过范围");

    setIsRolling(true);
    triggerHaptic();

    // 滚动动画效果
    let timer: number;
    let frames = 0;
    const maxFrames = 15;

    const runRolling = () => {
      const tempResults = Array.from({ length: count }, () => 
        Math.floor(Math.random() * (max - min + 1)) + min
      );
      setDisplayNumbers(tempResults);
      frames++;
      
      if (frames < maxFrames) {
        timer = requestAnimationFrame(runRolling);
      } else {
        const finalResults: number[] = [];
        if (!allowDuplicates) {
          const pool = Array.from({ length: max - min + 1 }, (_, i) => min + i);
          for (let i = 0; i < count; i++) {
            const idx = Math.floor(Math.random() * pool.length);
            finalResults.push(pool[idx]);
            pool.splice(idx, 1);
          }
        } else {
          for (let i = 0; i < count; i++) {
            finalResults.push(Math.floor(Math.random() * (max - min + 1)) + min);
          }
        }
        setCurrentResult(finalResults);
        setDisplayNumbers(finalResults);
        setHistory(prev => [{
          id: Date.now().toString(),
          timestamp: Date.now(),
          numbers: finalResults,
          config: { ...config }
        }, ...prev]);
        setIsRolling(false);
      }
    };

    runRolling();
  }, [config]);

  return (
    <div className="flex flex-col h-screen overflow-hidden text-gray-900">
      {/* 模拟微信导航栏 */}
      <header className="bg-white/80 backdrop-blur-md pt-12 pb-4 px-6 flex items-center justify-between border-b border-gray-100 flex-shrink-0">
        <div className="flex flex-col">
          <span className="text-sm text-gray-400 font-light">随机数抽选助手</span>
          <span className="text-xl font-bold">抽选大厅</span>
        </div>
        <div className="capsule">
          <i className="fa-solid fa-ellipsis text-gray-800"></i>
          <div className="w-[1px] h-4 bg-gray-300"></div>
          <div className="w-4 h-4 rounded-full border-2 border-gray-800"></div>
        </div>
      </header>

      {/* 主体布局：平板模式左右分栏 */}
      <main className="flex flex-1 overflow-hidden">
        {/* 左侧：配置面板 */}
        <section className="w-full md:w-96 bg-white border-r border-gray-100 flex flex-col overflow-y-auto">
          <div className="p-6">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">参数配置</h3>
            
            <div className="space-y-1">
              <div className="flex items-center justify-between py-4 border-b border-gray-50">
                <span className="text-gray-700">最小范围</span>
                <input 
                  type="number" 
                  value={config.min} 
                  onChange={e => setConfig({...config, min: parseInt(e.target.value)||0})}
                  className="w-24 text-right bg-transparent outline-none font-bold text-[#07C160]"
                />
              </div>
              <div className="flex items-center justify-between py-4 border-b border-gray-50">
                <span className="text-gray-700">最大范围</span>
                <input 
                  type="number" 
                  value={config.max} 
                  onChange={e => setConfig({...config, max: parseInt(e.target.value)||0})}
                  className="w-24 text-right bg-transparent outline-none font-bold text-[#07C160]"
                />
              </div>
              <div className="flex items-center justify-between py-4 border-b border-gray-50">
                <span className="text-gray-700">生成个数</span>
                <input 
                  type="number" 
                  value={config.count} 
                  onChange={e => setConfig({...config, count: parseInt(e.target.value)||1})}
                  className="w-24 text-right bg-transparent outline-none font-bold text-[#07C160]"
                />
              </div>
              <div className="flex items-center justify-between py-4 border-b border-gray-50">
                <span className="text-gray-700">允许重复</span>
                <input 
                  type="checkbox" 
                  checked={config.allowDuplicates} 
                  onChange={e => setConfig({...config, allowDuplicates: e.target.checked})}
                  className="weui-switch"
                />
              </div>
            </div>

            <button 
              onClick={generateNumbers}
              disabled={isRolling}
              className={`w-full mt-10 py-4 rounded-xl font-bold text-white shadow-lg transition-all active:scale-95 ${isRolling ? 'bg-gray-400' : 'bg-[#07C160]'}`}
            >
              {isRolling ? '正在抽选中...' : '开始抽选'}
            </button>
            
            <button 
              onClick={() => {setCurrentResult([]); setDisplayNumbers([]);}}
              className="w-full mt-4 py-3 border border-gray-200 text-gray-500 rounded-xl font-medium active:bg-gray-50"
            >
              重置页面
            </button>
          </div>
          
          <div className="mt-auto p-6 bg-gray-50/50 text-xs text-center text-gray-400">
            微信小程序 · 随机数抽选 v2.0
          </div>
        </section>

        {/* 右侧：结果展示与历史 (平板大屏优势) */}
        <section className="flex-1 bg-[#F7F7F7] flex flex-col p-8 overflow-hidden">
          {/* 结果显示区 */}
          <div className="flex-shrink-0 bg-white rounded-3xl shadow-sm p-10 mb-8 flex flex-col items-center justify-center min-h-[300px]">
            {displayNumbers.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-6">
                {displayNumbers.map((num, i) => (
                  <div key={i} className="w-24 h-24 bg-[#07C160]/5 rounded-2xl flex items-center justify-center border-2 border-[#07C160]/20 animate-in zoom-in duration-300">
                    <span className="text-5xl font-black text-[#07C160]">{num}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center text-gray-300">
                <i className="fa-solid fa-dice-five text-7xl mb-4 opacity-20"></i>
                <p className="text-lg">等待点击开始按钮</p>
              </div>
            )}
          </div>

          {/* 历史记录区 - 平板端直接展示 */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-sm font-bold text-gray-600">历史记录</h3>
              <button 
                onClick={() => setHistory([])}
                className="text-xs text-red-500 hover:text-red-600"
              >
                清空记录
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-3">
              {history.length === 0 ? (
                <div className="text-center py-20 text-gray-400 italic text-sm">暂无抽选记录</div>
              ) : (
                history.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-subtle border border-gray-50 animate-in slide-in-from-right duration-500">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400">{new Date(item.timestamp).toLocaleTimeString()}</span>
                      <div className="flex gap-2 mt-1">
                        {item.numbers.slice(0, 5).map((n, i) => (
                          <span key={i} className="font-bold text-gray-800">{n}</span>
                        ))}
                        {item.numbers.length > 5 && <span className="text-gray-400">...</span>}
                      </div>
                    </div>
                    <div className="text-[10px] px-2 py-1 bg-gray-100 text-gray-500 rounded-full">
                      {item.config.min}-{item.config.max}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
