/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { PenTool, Type, RotateCcw, Check, RefreshCw } from 'lucide-react';

interface SignatureCanvasProps {
  id: string;
  onSave: (signatureData: { type: 'drawn' | 'typed'; dataUrl: string; typedName?: string; typedFont?: string }) => void;
  onClear: () => void;
  savedSignature?: { type: 'drawn' | 'typed'; dataUrl: string; typedName?: string; typedFont?: string };
}

const TYPED_FONTS = [
  { id: 'font-dancing', name: 'Elegant Cursive', family: "'Dancing Script', cursive" },
  { id: 'font-greatvibes', name: 'Formal Script', family: "'Great Vibes', cursive" },
  { id: 'font-pacifico', name: 'Modern Hand', family: "'Pacifico', cursive" },
  { id: 'font-satisfy', name: 'Classic Signature', family: "'Satisfy', cursive" },
];

export default function SignatureCanvas({ id, onSave, onClear, savedSignature }: SignatureCanvasProps) {
  const [activeTab, setActiveTab] = useState<'drawn' | 'typed'>(savedSignature?.type || 'drawn');
  
  // Drawing states
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(!!(savedSignature?.type === 'drawn' && savedSignature.dataUrl));
  
  // Typing states
  const [typedName, setTypedName] = useState(savedSignature?.typedName || '');
  const [selectedFont, setSelectedFont] = useState(savedSignature?.typedFont || TYPED_FONTS[0].family);

  // Reset states when the consent ID changes or savedSignature is updated
  useEffect(() => {
    setActiveTab(savedSignature?.type || 'drawn');
    
    if (savedSignature) {
      setTypedName(savedSignature.typedName || '');
      setSelectedFont(savedSignature.typedFont || TYPED_FONTS[0].family);
      setHasDrawn(savedSignature.type === 'drawn' && !!savedSignature.dataUrl);
    } else {
      setTypedName('');
      setSelectedFont(TYPED_FONTS[0].family);
      setHasDrawn(false);
      
      // Explicitly clear the canvas
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    }
  }, [id, savedSignature]);

  // Initialize and resize canvas
  useEffect(() => {
    if (activeTab === 'drawn' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#0f172a'; // slate-900 for dark clinical ink
      }

      // If we have a saved drawn signature, draw it on the canvas
      if (savedSignature?.type === 'drawn' && savedSignature.dataUrl) {
        const img = new Image();
        img.onload = () => {
          ctx?.drawImage(img, 0, 0);
          setHasDrawn(true);
        };
        img.src = savedSignature.dataUrl;
      } else {
        if (ctx && canvas) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        setHasDrawn(false);
      }
    }
  }, [activeTab, savedSignature]);

  // Drawing handlers (Mouse)
  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    // Account for styling scaling
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pos = getMousePos(e);
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pos = getMousePos(e);
    if (ctx && canvas) {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      setHasDrawn(true);
    }
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveDrawnSignature();
    }
  };

  // Drawing handlers (Touch for Mobile)
  const getTouchPos = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || e.touches.length === 0) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.touches[0].clientX - rect.left) * scaleX,
      y: (e.touches[0].clientY - rect.top) * scaleY,
    };
  };

  const startDrawingTouch = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pos = getTouchPos(e);
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      setIsDrawing(true);
    }
  };

  const drawTouch = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pos = getTouchPos(e);
    if (ctx && canvas) {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      setHasDrawn(true);
    }
  };

  const saveDrawnSignature = () => {
    const canvas = canvasRef.current;
    if (canvas && hasDrawn) {
      const dataUrl = canvas.toDataURL('image/png');
      onSave({
        type: 'drawn',
        dataUrl,
      });
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    setHasDrawn(false);
    onClear();
  };

  // Typing Handlers
  const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTypedName(val);
    generateTypedSignature(val, selectedFont);
  };

  const handleFontChange = (fontFamily: string) => {
    setSelectedFont(fontFamily);
    generateTypedSignature(typedName, fontFamily);
  };

  const generateTypedSignature = (name: string, font: string) => {
    if (!name.trim()) {
      onClear();
      return;
    }

    // Create an offscreen canvas to render text as an image for PDF embedding
    const offscreenCanvas = document.createElement('canvas');
    offscreenCanvas.width = 500;
    offscreenCanvas.height = 180;
    const ctx = offscreenCanvas.getContext('2d');
    
    if (ctx) {
      // Background is transparent
      ctx.clearRect(0, 0, offscreenCanvas.width, offscreenCanvas.height);
      
      // Setup font text
      ctx.font = `italic 36px ${font}`;
      ctx.fillStyle = '#0f172a'; // slate-900 / clinical dark ink
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Draw the name centered
      ctx.fillText(name, offscreenCanvas.width / 2, offscreenCanvas.height / 2);
      
      // Draw a subtle, professional sign-line underneath
      ctx.strokeStyle = '#cbd5e1'; // slate-300
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(50, 140);
      ctx.lineTo(450, 140);
      ctx.stroke();

      const dataUrl = offscreenCanvas.toDataURL('image/png');
      onSave({
        type: 'typed',
        dataUrl,
        typedName: name,
        typedFont: font,
      });
    }
  };

  // Re-render typed signature when font changes, in case they typed first
  useEffect(() => {
    if (activeTab === 'typed' && typedName.trim()) {
      generateTypedSignature(typedName, selectedFont);
    }
  }, [activeTab, selectedFont]);

  return (
    <div id={`sig-container-${id}`} className="space-y-4">
      {/* Tab Switcher */}
      <div className="flex border-b border-slate-100 pb-0">
        <button
          id={`sig-tab-draw-${id}`}
          type="button"
          onClick={() => setActiveTab('drawn')}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all cursor-pointer ${
            activeTab === 'drawn'
              ? 'border-teal-600 text-teal-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <PenTool className="h-4 w-4" />
          Draw Signature
        </button>
        <button
          id={`sig-tab-type-${id}`}
          type="button"
          onClick={() => setActiveTab('typed')}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all cursor-pointer ${
            activeTab === 'typed'
              ? 'border-teal-600 text-teal-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Type className="h-4 w-4" />
          Type Signature
        </button>
      </div>

      {/* Drawing Pad Area */}
      {activeTab === 'drawn' ? (
        <div className="space-y-3">
          <div className="relative border border-slate-200 bg-slate-50 rounded-xl overflow-hidden hover:border-slate-300 transition-colors">
            {/* Ink indicators */}
            <div className="absolute top-3 left-4 flex items-center gap-2 pointer-events-none text-slate-400 select-none">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-900 inline-block"></span>
              <span className="text-xs font-mono">Ink: Slate Blue</span>
            </div>
            
            <canvas
              id={`sig-canvas-${id}`}
              ref={canvasRef}
              width={500}
              height={180}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawingTouch}
              onTouchMove={drawTouch}
              onTouchEnd={stopDrawing}
              className="w-full h-[180px] bg-white cursor-crosshair touch-none"
            />
            
            {!hasDrawn && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none text-slate-400 bg-white/20 backdrop-blur-[0.5px]">
                <p className="text-sm font-medium flex items-center gap-2">
                  <PenTool className="h-4 w-4 animate-bounce" />
                  Sign with mouse or touch screen
                </p>
              </div>
            )}
          </div>
          
          <div className="flex justify-end items-center">
            <button
              id={`sig-clear-draw-${id}`}
              type="button"
              onClick={clearCanvas}
              disabled={!hasDrawn}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-slate-500 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Signature
            </button>
          </div>
        </div>
      ) : (
        /* Typed Signature Area */
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor={`sig-input-${id}`} className="block text-xs font-medium text-slate-600">
              Type your full legal name:
            </label>
            <input
              id={`sig-input-${id}`}
              type="text"
              placeholder="e.g. Johnathan Doe"
              value={typedName}
              onChange={handleTypeChange}
              className="block w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>

          {/* Font Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {TYPED_FONTS.map((font) => (
              <button
                id={`sig-font-${font.id}-${id}`}
                key={font.id}
                type="button"
                onClick={() => handleFontChange(font.family)}
                disabled={!typedName.trim()}
                className={`px-3 py-2 border rounded-xl text-xs font-medium transition-all text-left truncate disabled:opacity-50 cursor-pointer ${
                  selectedFont === font.family && typedName.trim()
                    ? 'border-teal-500 bg-teal-50/50 text-teal-700 font-semibold shadow-sm'
                    : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="text-slate-400 mb-1 font-sans font-normal text-[10px] uppercase tracking-wider">{font.name}</div>
                <div style={{ fontFamily: font.family }} className="text-base text-slate-900 font-medium">
                  {typedName.trim() ? typedName : 'Signature'}
                </div>
              </button>
            ))}
          </div>

          {/* Live Preview Display Card */}
          <div className="border border-dashed border-slate-200 bg-slate-50 rounded-xl p-6 text-center relative overflow-hidden">
            <span className="absolute top-2 left-3 text-[10px] font-mono text-slate-400 select-none uppercase tracking-wider">Electronic Signature Preview</span>
            {typedName.trim() ? (
              <div className="py-4">
                <span 
                  style={{ fontFamily: selectedFont }} 
                  className="text-4xl text-slate-800 italic select-none inline-block border-b border-slate-300 pb-2 px-12"
                >
                  {typedName}
                </span>
                <div className="text-[10px] text-slate-400 mt-3 font-mono">
                  Standard Secure E-Signature (Font: {TYPED_FONTS.find(f => f.family === selectedFont)?.name})
                </div>
              </div>
            ) : (
              <div className="py-6 text-sm text-slate-400 flex flex-col items-center justify-center gap-2">
                <Type className="h-5 w-5 text-slate-300 animate-pulse" />
                Type your name above to generate your electronic signature
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
