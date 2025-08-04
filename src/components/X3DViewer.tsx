import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MagnifyingGlassPlusIcon,
  MagnifyingGlassMinusIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CubeIcon
} from '@heroicons/react/24/outline';

interface X3DViewerProps {
  modelPath: string;
  modelName: string;
  className?: string;
  showControls?: boolean;
  autoRotate?: boolean;
  width?: string;
  height?: string;
  useDangerous?: boolean;
}

const X3DViewer: React.FC<X3DViewerProps> = ({
  modelPath,
  modelName,
  className = '',
  showControls = true,
  autoRotate = false,
  width = '100%',
  height = '400px',
  useDangerous = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isX3DLoaded, setIsX3DLoaded] = useState(false);

  // Load X3DOM resources
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const scriptId = 'x3dom-script';
    const cssId = 'x3dom-css';

    // Check if already loaded
    if (document.getElementById(scriptId)) {
      setIsX3DLoaded(true);
      return;
    }

    // Load X3DOM script
    const script = document.createElement('script');
    script.id = scriptId;
    script.src = 'https://www.x3dom.org/download/x3dom.js';
    script.async = true;

    script.onload = () => {
      // Load X3DOM CSS
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = 'https://www.x3dom.org/download/x3dom.css';
      document.head.appendChild(link);
      
      // Initialize X3DOM runtime
      if ((window as any).x3dom) {
        (window as any).x3dom.runtime.reload();
      }
      
      setIsX3DLoaded(true);
    };

    script.onerror = () => {
      console.error('X3DOM script failed to load');
      setHasError(true);
      setIsLoading(false);
    };

    document.head.appendChild(script);

    return () => {
      // Cleanup
      const script = document.getElementById(scriptId);
      const css = document.getElementById(cssId);
      script && document.head.removeChild(script);
      css && document.head.removeChild(css);
    };
  }, []);

  // Initialize X3D scene
  useEffect(() => {
    if (!isX3DLoaded || !modelPath || !containerRef.current) return;

    const container = containerRef.current;
    setIsLoading(true);
    setHasError(false);

    // Create X3D element
    const x3dElem = document.createElement('x3d');
    x3dElem.style.width = width;
    x3dElem.style.height = height;
    x3dElem.setAttribute('showStat', 'false');
    x3dElem.setAttribute('showLog', 'false');
    x3dElem.style.backgroundColor = '#f3f4f6';
    x3dElem.style.borderRadius = '0.75rem';
    x3dElem.style.overflow = 'hidden';

    const sceneElem = document.createElement('scene');
    const inlineElem = document.createElement('inline');
    inlineElem.setAttribute('url', modelPath);
    inlineElem.setAttribute('nameSpaceName', modelName.replace(/\s+/g, '_'));

    // Event handlers
    const handleLoad = () => {
      setIsLoading(false);
      setHasError(false);
    };

    const handleError = () => {
      setIsLoading(false);
      setHasError(true);
    };

    sceneElem.appendChild(inlineElem);
    x3dElem.appendChild(sceneElem);
    container.innerHTML = '';
    container.appendChild(x3dElem);

    // Add event listeners
    x3dElem.addEventListener('x3dload', handleLoad);
    inlineElem.addEventListener('load', handleLoad);
    inlineElem.addEventListener('error', handleError);

    // Auto-rotation setup
    let animationFrameId: number;
    if (autoRotate) {
      let rotation = 0;
      const animate = () => {
        const transform = x3dElem.querySelector('transform') || x3dElem.querySelector('Transform');
        if (transform) {
          rotation += 0.005;
          transform.setAttribute('rotation', `0 1 0 ${rotation}`);
        }
        animationFrameId = requestAnimationFrame(animate);
      };
      animate();
    }

    return () => {
      // Cleanup
      x3dElem.removeEventListener('x3dload', handleLoad);
      inlineElem.removeEventListener('load', handleLoad);
      inlineElem.removeEventListener('error', handleError);
      
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      
      // Dispose X3DOM runtime
      if ((window as any).x3dom && x3dElem.runtime) {
        x3dElem.runtime.dispose();
      }
    };
  }, [isX3DLoaded, modelPath, autoRotate, width, height, modelName]);

  // Control handlers
  const handleZoomIn = () => {
    const x3dElem = containerRef.current?.querySelector('x3d');
    if (!x3dElem || !(window as any).x3dom) return;

    const runtime = (x3dElem as any).runtime;
    if (runtime) {
      const vp = runtime.getActiveBindable('Viewpoint');
      if (vp) {
        const pos = vp.getFieldValue('position');
        vp.setFieldValue('position', pos.multiply(0.8));
      }
    }
  };

  const handleZoomOut = () => {
    const x3dElem = containerRef.current?.querySelector('x3d');
    if (!x3dElem || !(window as any).x3dom) return;

    const runtime = (x3dElem as any).runtime;
    if (runtime) {
      const vp = runtime.getActiveBindable('Viewpoint');
      if (vp) {
        const pos = vp.getFieldValue('position');
        vp.setFieldValue('position', pos.multiply(1.2));
      }
    }
  };

  const handleReset = () => {
    const x3dElem = containerRef.current?.querySelector('x3d');
    if (!x3dElem || !(window as any).x3dom) return;

    const runtime = (x3dElem as any).runtime;
    runtime?.resetView();
  };

  // Render states
  const renderLoadingState = () => (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl">
      <div className="text-center">
        <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Loading 3D Model...
        </div>
        <div className="text-xs text-gray-400 dark:text-gray-500">
          {modelName}
        </div>
      </div>
    </div>
  );

  const renderErrorState = () => (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl border border-red-200 dark:border-red-800">
      <div className="text-center">
        <ExclamationTriangleIcon className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <div className="text-sm text-red-600 dark:text-red-400 mb-2">
          Failed to load 3D model
        </div>
        <div className="text-xs text-red-500 dark:text-red-500">
          {modelPath}
        </div>
        <button
          onClick={() => {
            setIsLoading(true);
            setHasError(false);
          }}
          className="mt-3 px-4 py-2 bg-red-500 text-white rounded-lg text-xs hover:bg-red-600 transition-colors"
        >
          Retry
        </button>
      </div>
    </div>
  );

  const renderPlaceholder = () => (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
      <div className="text-center">
        <CubeIcon className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-pulse" />
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          Interactive 3D Model
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-500">
          {modelName}
        </div>
      </div>
    </div>
  );

  if (!isX3DLoaded) {
    return (
      <div className={`relative ${className}`} style={{ width, height }}>
        {renderLoadingState()}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      <div ref={containerRef} style={{ width, height }} />
      
      {isLoading && (
        <div className="absolute inset-0 rounded-xl">
          {renderLoadingState()}
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 rounded-xl">
          {renderErrorState()}
        </div>
      )}

      {!modelPath && (
        <div className="absolute inset-0 rounded-xl">
          {renderPlaceholder()}
        </div>
      )}

      {showControls && !isLoading && !hasError && (
        <div className="absolute top-4 right-4 flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleZoomIn}
            className="p-2 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-lg hover:bg-white dark:hover:bg-black transition-all duration-300 shadow-lg"
            title="Zoom In"
          >
            <MagnifyingGlassPlusIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleZoomOut}
            className="p-2 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-lg hover:bg-white dark:hover:bg-black transition-all duration-300 shadow-lg"
            title="Zoom Out"
          >
            <MagnifyingGlassMinusIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleReset}
            className="p-2 bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-lg hover:bg-white dark:hover:bg-black transition-all duration-300 shadow-lg"
            title="Reset View"
          >
            <ArrowPathIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </motion.button>
        </div>
      )}
    </div>
  );
};

export default X3DViewer;