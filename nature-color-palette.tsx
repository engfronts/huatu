import React, { useState } from 'react';

// Nature-inspired color palette (RGB 0-1 converted to hex)
const natureColors = [
  { name: 'Deep Rose', rgb: [0.8353, 0.2431, 0.3098], hex: '#D53E4F' },
  { name: 'Warm Orange', rgb: [0.9725, 0.6706, 0.3804], hex: '#F8AB61' },
  { name: 'Sky Blue', rgb: [0.4784, 0.6784, 0.8039], hex: '#7AADCD' },
  { name: 'Deep Navy', rgb: [0.2000, 0.2627, 0.5490], hex: '#33438C' },
  { name: 'Dusty Rose', rgb: [0.8980, 0.5882, 0.5765], hex: '#E59693' },
  { name: 'Cream', rgb: [0.9882, 0.8431, 0.6863], hex: '#FCD7AF' },
  { name: 'Light Blue', rgb: [0.7373, 0.8353, 0.9059], hex: '#BCD5E7' },
  { name: 'Periwinkle', rgb: [0.6000, 0.6000, 0.7843], hex: '#9999C8' },
  { name: 'Forest Green', rgb: [0.1333, 0.5451, 0.1333], hex: '#228B22' },
  { name: 'Sandy Brown', rgb: [0.8039, 0.5216, 0.2471], hex: '#CD853F' },
  { name: 'Royal Blue', rgb: [0.2549, 0.4118, 0.8824], hex: '#4169E1' },
  { name: 'Saddle Brown', rgb: [0.7059, 0.3451, 0.0235], hex: '#B45806' },
  { name: 'Teal', rgb: [0.0000, 0.5020, 0.5020], hex: '#008080' },
  { name: 'Purple', rgb: [0.5020, 0.0000, 0.5020], hex: '#800080' },
  { name: 'Thistle', rgb: [0.8471, 0.7490, 0.8471], hex: '#D8BFD8' },
  { name: 'Lime Green', rgb: [0.1961, 0.8039, 0.1961], hex: '#32CD32' },
];

// Gradient sets for different chart types
const gradientSets = [
  { name: 'Rose Gradient', light: '#FFE6E6', dark: '#D53E4F' },
  { name: 'Orange Gradient', light: '#FFF2D9', dark: '#F8AB61' },
  { name: 'Blue Gradient', light: '#E6F2FF', dark: '#7AADCD' },
  { name: 'Navy Gradient', light: '#D9D9F2', dark: '#33438C' },
  { name: 'Dusty Rose Gradient', light: '#F2E6E6', dark: '#E59693' },
  { name: 'Cream Gradient', light: '#FAF2E6', dark: '#FCD7AF' },
  { name: 'Green Gradient', light: '#E6F2E6', dark: '#228B22' },
  { name: 'Periwinkle Gradient', light: '#F2E6F2', dark: '#9999C8' },
];

// Nature Journal diverging colormap (Blue-White-Red)
const divergingColors = [
  '#053061', '#0F5189', '#2376B4', '#4B97CA', '#7BB5DB',
  '#B2D2E6', '#E0ECF4', '#FFFFFF', '#FEE0E0', '#FDD2D2',
  '#F7AFAF', '#F18484', '#E05252', '#C82828', '#A50F0F'
];

// Helper to convert RGB array to CSS color
const rgbToCSS = (rgb) => `rgb(${Math.round(rgb[0]*255)}, ${Math.round(rgb[1]*255)}, ${Math.round(rgb[2]*255)})`;

// Beautiful gradient bar chart component
const GradientBarChart = ({ data, title, gradientIdx, showValues = true }) => {
  const maxVal = Math.max(...data.map(d => d.value));
  const gradient = gradientSets[gradientIdx % gradientSets.length];
  
  return (
    <div className="mb-6">
      <h4 className="text-sm font-bold mb-2 text-gray-700">{title}</h4>
      <div className="flex items-end gap-1 h-32">
        {data.map((d, i) => {
          const height = (d.value / maxVal) * 100;
          const color = natureColors[i % natureColors.length];
          return (
            <div key={i} className="flex flex-col items-center flex-1">
              <span className="text-xs font-bold mb-1" style={{color: color.hex}}>
                {showValues && d.value.toFixed(2)}
              </span>
              <div 
                className="w-full rounded-t transition-all duration-300 hover:opacity-80"
                style={{
                  height: `${height}%`,
                  background: `linear-gradient(to top, ${color.hex}, ${color.hex}99)`,
                  boxShadow: `0 2px 4px ${color.hex}40`
                }}
              />
              <span className="text-xs mt-1 text-gray-600">{d.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Horizontal gradient bar chart
const HorizontalGradientBars = ({ data, title, colorScheme = 'mixed' }) => {
  const maxVal = Math.max(...data.map(d => d.value));
  
  return (
    <div className="mb-6">
      <h4 className="text-sm font-bold mb-2 text-gray-700">{title}</h4>
      <div className="space-y-2">
        {data.map((d, i) => {
          const width = (d.value / maxVal) * 100;
          const color = colorScheme === 'single' 
            ? natureColors[2] 
            : natureColors[i % natureColors.length];
          return (
            <div key={i} className="flex items-center gap-2">
              <span className="text-xs w-16 text-right text-gray-600">{d.label}</span>
              <div className="flex-1 h-6 bg-gray-100 rounded overflow-hidden">
                <div 
                  className="h-full rounded transition-all duration-500"
                  style={{
                    width: `${width}%`,
                    background: `linear-gradient(to right, ${color.hex}40, ${color.hex})`,
                  }}
                />
              </div>
              <span className="text-xs font-bold w-12" style={{color: color.hex}}>
                {d.value.toFixed(3)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Heatmap component
const Heatmap = ({ title, type = 'diverging' }) => {
  const colors = type === 'diverging' ? divergingColors : 
    gradientSets.slice(0, 5).map(g => g.dark);
  
  const size = type === 'diverging' ? 8 : 6;
  const cells = [];
  
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const val = type === 'diverging' 
        ? Math.sin(i * 0.5) * Math.cos(j * 0.5)
        : Math.random();
      cells.push({ i, j, val });
    }
  }
  
  return (
    <div className="mb-4">
      <h4 className="text-sm font-bold mb-2 text-gray-700">{title}</h4>
      <div className="inline-grid gap-px bg-gray-200 p-px rounded" 
           style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
        {cells.map((cell, idx) => {
          let color;
          if (type === 'diverging') {
            const colorIdx = Math.floor((cell.val + 1) / 2 * (divergingColors.length - 1));
            color = divergingColors[Math.max(0, Math.min(colorIdx, divergingColors.length - 1))];
          } else {
            const colorIdx = Math.floor(cell.val * (colors.length - 1));
            color = colors[colorIdx];
          }
          return (
            <div 
              key={idx}
              className="w-6 h-6 transition-all duration-200 hover:scale-110"
              style={{ backgroundColor: color }}
              title={`Value: ${cell.val.toFixed(2)}`}
            />
          );
        })}
      </div>
    </div>
  );
};

// Box plot style component
const BoxPlot = ({ data, title }) => {
  return (
    <div className="mb-6">
      <h4 className="text-sm font-bold mb-2 text-gray-700">{title}</h4>
      <div className="flex items-center gap-4 justify-center">
        {data.map((d, i) => {
          const color = natureColors[i % natureColors.length];
          return (
            <div key={i} className="flex flex-col items-center">
              <div className="relative w-10 h-24">
                {/* Whisker */}
                <div className="absolute left-1/2 w-px h-full bg-gray-400 -translate-x-1/2"/>
                {/* Box */}
                <div 
                  className="absolute left-0 right-0 rounded"
                  style={{
                    top: '25%',
                    height: '50%',
                    background: `linear-gradient(to bottom, ${color.hex}99, ${color.hex})`,
                    border: `2px solid ${color.hex}`,
                  }}
                />
                {/* Median */}
                <div 
                  className="absolute left-0 right-0 h-0.5 bg-gray-800"
                  style={{ top: '50%' }}
                />
                {/* Caps */}
                <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gray-600"/>
                <div className="absolute bottom-0 left-1/4 right-1/4 h-px bg-gray-600"/>
              </div>
              <span className="text-xs mt-1 text-gray-600">{d.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function ColorPaletteShowcase() {
  const [activeTab, setActiveTab] = useState('palette');
  
  const sampleBarData = [
    { label: 'SVR', value: 0.891 },
    { label: 'GPR', value: 0.912 },
    { label: 'RF', value: 0.887 },
    { label: 'Ensemble', value: 0.923 },
  ];
  
  const featureData = [
    { label: 'F1', value: 0.234 },
    { label: 'F2', value: 0.189 },
    { label: 'F3', value: 0.156 },
    { label: 'F4', value: 0.143 },
    { label: 'F5', value: 0.098 },
    { label: 'F6', value: 0.087 },
  ];
  
  const boxData = [
    { label: 'SVR' },
    { label: 'GPR' },
    { label: 'RF' },
    { label: 'Ensemble' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <h1 className="text-2xl font-bold text-center mb-2 text-gray-800">
        Nature-Inspired Color Palette
      </h1>
      <p className="text-center text-gray-600 mb-4 text-sm">
        Professional Scientific Visualization Colors
      </p>
      
      {/* Tabs */}
      <div className="flex justify-center gap-2 mb-4 flex-wrap">
        {['palette', 'gradients', 'bars', 'heatmaps'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === tab 
                ? 'bg-gray-800 text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
      
      {/* Content */}
      <div className="max-w-4xl mx-auto">
        {activeTab === 'palette' && (
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="font-bold mb-4 text-gray-700">16 Nature Colors</h3>
            <div className="grid grid-cols-4 gap-3">
              {natureColors.map((color, i) => (
                <div key={i} className="text-center">
                  <div 
                    className="w-full h-12 rounded-lg shadow-md mb-1 transition-transform hover:scale-105"
                    style={{ backgroundColor: color.hex }}
                  />
                  <p className="text-xs font-medium text-gray-700">{color.name}</p>
                  <p className="text-xs text-gray-500">{color.hex}</p>
                </div>
              ))}
            </div>
            
            <h3 className="font-bold mt-6 mb-4 text-gray-700">Diverging Colormap (Blue-White-Red)</h3>
            <div className="flex h-8 rounded-lg overflow-hidden shadow-md">
              {divergingColors.map((color, i) => (
                <div key={i} className="flex-1" style={{ backgroundColor: color }} />
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>-1.0 (Negative)</span>
              <span>0 (Neutral)</span>
              <span>+1.0 (Positive)</span>
            </div>
          </div>
        )}
        
        {activeTab === 'gradients' && (
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h3 className="font-bold mb-4 text-gray-700">8 Gradient Sets</h3>
            <div className="grid grid-cols-2 gap-4">
              {gradientSets.map((g, i) => (
                <div key={i}>
                  <p className="text-xs font-medium text-gray-600 mb-1">{g.name}</p>
                  <div 
                    className="h-10 rounded-lg shadow-md"
                    style={{ 
                      background: `linear-gradient(to right, ${g.light}, ${g.dark})`
                    }}
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>{g.light}</span>
                    <span>{g.dark}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <h3 className="font-bold mt-6 mb-4 text-gray-700">Vertical Gradients</h3>
            <div className="flex gap-3">
              {gradientSets.slice(0, 6).map((g, i) => (
                <div key={i} className="flex-1">
                  <div 
                    className="h-24 rounded-lg shadow-md"
                    style={{ 
                      background: `linear-gradient(to top, ${g.dark}, ${g.light})`
                    }}
                  />
                  <p className="text-xs text-center mt-1 text-gray-500">G{i+1}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'bars' && (
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="grid grid-cols-2 gap-6">
              <GradientBarChart 
                data={sampleBarData} 
                title="(a) Model Performance Comparison" 
                gradientIdx={0}
              />
              <GradientBarChart 
                data={[
                  { label: 'MAE', value: 0.042 },
                  { label: 'RMSE', value: 0.058 },
                  { label: 'R²', value: 0.934 },
                  { label: 'MAPE', value: 1.23 },
                ]} 
                title="(b) Error Metrics" 
                gradientIdx={2}
              />
            </div>
            
            <HorizontalGradientBars 
              data={featureData}
              title="(c) Feature Importance Ranking"
            />
            
            <BoxPlot data={boxData} title="(d) Cross-Validation Distribution" />
          </div>
        )}
        
        {activeTab === 'heatmaps' && (
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="grid grid-cols-2 gap-6">
              <Heatmap title="(a) Correlation Matrix (Diverging)" type="diverging" />
              <Heatmap title="(b) Feature Heatmap" type="sequential" />
            </div>
            
            <h3 className="font-bold mt-4 mb-2 text-gray-700">Error Heatmap Colormap</h3>
            <div className="flex h-6 rounded overflow-hidden shadow">
              {['#F2FAFF', '#B3E0FF', '#7AADCD', '#F8AB61', '#D53E4F'].map((c, i) => (
                <div key={i} className="flex-1" style={{ backgroundColor: c }} />
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Low Error</span>
              <span>High Error</span>
            </div>
          </div>
        )}
      </div>
      
      {/* Color Code Reference */}
      <div className="max-w-4xl mx-auto mt-4 bg-white rounded-xl shadow-lg p-4">
        <h3 className="font-bold mb-2 text-gray-700 text-sm">Quick Reference - RGB Values</h3>
        <div className="grid grid-cols-4 gap-2 text-xs">
          {natureColors.slice(0, 8).map((c, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: c.hex }} />
              <span className="text-gray-600">
                [{c.rgb.map(v => v.toFixed(2)).join(', ')}]
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
