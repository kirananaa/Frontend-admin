import React from 'react';
import type { RiskItem } from '../types';

interface RiskMatrixProps {
  data: RiskItem[];
}

const RiskMatrix: React.FC<RiskMatrixProps> = ({ data }) => {
  const getCellColor = (score: number) => {
    if (score >= 15) return 'bg-red-500 text-white'; // Kritis
    if (score >= 10) return 'bg-orange-400 text-white'; // Tinggi
    if (score >= 5) return 'bg-yellow-400 text-gray-900'; // Sedang
    return 'bg-green-500 text-white'; // Rendah
  };

  const renderCells = () => {
    let cells = [];
    for (let l = 5; l >= 1; l--) {
      for (let i = 1; i <= 5; i++) {
        const score = l * i;
        const itemsInCell = data.filter(item => item.likelihood === l && item.impact === i);
        const count = itemsInCell.length;

        cells.push(
          <div 
            key={`${l}-${i}`} 
            className={`${getCellColor(score)} border border-white/20 p-2 flex items-center justify-center relative cursor-pointer hover:opacity-80 transition-opacity`}
            title={`Likelihood: ${l}, Impact: ${i}`}
          >
            {count > 0 && (
              <span className="text-xl font-bold font-mono shadow-sm">
                {count}
              </span>
            )}
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg">
      <div className="flex">
        <div className="flex flex-col justify-around mr-4 font-semibold text-gray-600">
          <span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>
        </div>
        
        <div className="grid grid-cols-5 grid-rows-5 gap-1 w-80 h-80 bg-gray-100 p-1 rounded">
          {renderCells()}
        </div>
      </div>
      
      <div className="flex justify-around w-80 ml-6 mt-2 font-semibold text-gray-600">
        <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
      </div>
      <p className="mt-4 text-sm font-bold text-gray-700">Skala Impact (X) vs Likelihood (Y)</p>
    </div>
  );
};

export default RiskMatrix;