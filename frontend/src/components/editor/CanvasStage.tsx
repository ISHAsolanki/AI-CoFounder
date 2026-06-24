import { useRef, useCallback, useEffect } from 'react';
import { Stage, Layer, Rect, Circle, Line, Text, Image as KonvaImage, Transformer, Group } from 'react-konva';
import Konva from 'konva';
import { CanvasElement, ToolType } from './types';

interface CanvasStageProps {
  elements: CanvasElement[];
  selectedId: string | null;
  activeTool: ToolType;
  zoom: number;
  stageSize: { width: number; height: number };
  onSelect: (id: string | null) => void;
  onAddElement: (el: Omit<CanvasElement, 'id'>) => void;
  onUpdateElement: (id: string, updates: Partial<CanvasElement>) => void;
  isDrawing: boolean;
  setIsDrawing: (d: boolean) => void;
  drawingRef: React.MutableRefObject<CanvasElement | null>;
  setElements: React.Dispatch<React.SetStateAction<CanvasElement[]>>;
}

const CanvasStage = ({
  elements, selectedId, activeTool, zoom, stageSize,
  onSelect, onAddElement, onUpdateElement,
  isDrawing, setIsDrawing, drawingRef, setElements
}: CanvasStageProps) => {
  const stageRef = useRef<Konva.Stage>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const layerRef = useRef<Konva.Layer>(null);

  useEffect(() => {
    if (!transformerRef.current || !layerRef.current) return;
    if (selectedId) {
      const node = layerRef.current.findOne(`#${selectedId}`);
      if (node) {
        transformerRef.current.nodes([node]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    } else {
      transformerRef.current.nodes([]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [selectedId, elements]);

  const handleStageMouseDown = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    const clickedOnEmpty = e.target === e.target.getStage() || e.target.attrs.id === 'canvas-bg';

    if (clickedOnEmpty && activeTool === 'select') {
      onSelect(null);
      return;
    }

    if (activeTool === 'select') return;

    const stage = stageRef.current;
    if (!stage) return;
    const pos = stage.getRelativePointerPosition();
    if (!pos) return;

    if (activeTool === 'text') {
      onAddElement({
        type: 'text', x: pos.x, y: pos.y, text: 'Double-click to edit',
        fontSize: 24, fontFamily: 'Poppins', fill: '#1a1a2e', width: 300,
      });
      return;
    }

    if (activeTool === 'rectangle') {
      onAddElement({
        type: 'rectangle', x: pos.x, y: pos.y, width: 200, height: 150,
        fill: 'hsl(262, 60%, 58%)', stroke: '', strokeWidth: 0, opacity: 1,
      });
      return;
    }

    if (activeTool === 'circle') {
      onAddElement({
        type: 'circle', x: pos.x, y: pos.y, radius: 80,
        fill: 'hsl(240, 60%, 62%)', stroke: '', strokeWidth: 0, opacity: 1,
      });
      return;
    }

    if (activeTool === 'line') {
      onAddElement({
        type: 'line', x: 0, y: 0, points: [pos.x, pos.y, pos.x + 200, pos.y],
        stroke: '#1a1a2e', strokeWidth: 3,
      });
      return;
    }

    if (activeTool === 'draw') {
      setIsDrawing(true);
      const newLine: CanvasElement = {
        id: 'drawing-temp',
        type: 'draw', x: 0, y: 0, points: [pos.x, pos.y],
        stroke: '#1a1a2e', strokeWidth: 3,
      };
      drawingRef.current = newLine;
      setElements(prev => [...prev, newLine]);
    }

    if (activeTool === 'image') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (ev) => {
        const file = (ev.target as HTMLInputElement).files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          onAddElement({
            type: 'image', x: pos.x, y: pos.y, width: 300, height: 200,
            src: reader.result as string,
          });
        };
        reader.readAsDataURL(file);
      };
      input.click();
    }
  }, [activeTool, onSelect, onAddElement, setIsDrawing, drawingRef, setElements]);

  const handleStageMouseMove = useCallback(() => {
    if (!isDrawing || activeTool !== 'draw') return;
    const stage = stageRef.current;
    if (!stage) return;
    const pos = stage.getRelativePointerPosition();
    if (!pos || !drawingRef.current) return;

    const newPoints = [...(drawingRef.current.points || []), pos.x, pos.y];
    drawingRef.current = { ...drawingRef.current, points: newPoints };
    setElements(prev => prev.map(el =>
      el.id === 'drawing-temp' ? { ...el, points: newPoints } : el
    ));
  }, [isDrawing, activeTool, drawingRef, setElements]);

  const handleStageMouseUp = useCallback(() => {
    if (isDrawing && drawingRef.current) {
      setIsDrawing(false);
      const finalLine = { ...drawingRef.current };
      drawingRef.current = null;
      // Replace temp with permanent
      setElements(prev => {
        const filtered = prev.filter(el => el.id !== 'drawing-temp');
        const id = `el-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        return [...filtered, { ...finalLine, id }];
      });
    }
  }, [isDrawing, drawingRef, setIsDrawing, setElements]);

  const handleDragEnd = useCallback((id: string, e: Konva.KonvaEventObject<DragEvent>) => {
    onUpdateElement(id, { x: e.target.x(), y: e.target.y() });
  }, [onUpdateElement]);

  const handleTransformEnd = useCallback((id: string, e: Konva.KonvaEventObject<Event>) => {
    const node = e.target;
    onUpdateElement(id, {
      x: node.x(), y: node.y(),
      rotation: node.rotation(),
      scaleX: node.scaleX(),
      scaleY: node.scaleY(),
    });
  }, [onUpdateElement]);

  const handleTextDblClick = useCallback((id: string, el: CanvasElement) => {
    const textNode = layerRef.current?.findOne(`#${id}`) as Konva.Text;
    if (!textNode) return;

    const stage = stageRef.current;
    if (!stage) return;
    const stageBox = stage.container().getBoundingClientRect();
    const textPosition = textNode.getAbsolutePosition();

    const textarea = document.createElement('textarea');
    document.body.appendChild(textarea);

    textarea.value = el.text || '';
    textarea.style.position = 'absolute';
    textarea.style.top = `${stageBox.top + textPosition.y * zoom}px`;
    textarea.style.left = `${stageBox.left + textPosition.x * zoom}px`;
    textarea.style.width = `${(el.width || 300) * zoom}px`;
    textarea.style.fontSize = `${(el.fontSize || 24) * zoom}px`;
    textarea.style.fontFamily = el.fontFamily || 'Poppins';
    textarea.style.border = '2px solid hsl(262, 60%, 58%)';
    textarea.style.borderRadius = '4px';
    textarea.style.padding = '4px';
    textarea.style.background = 'white';
    textarea.style.color = el.fill || '#1a1a2e';
    textarea.style.outline = 'none';
    textarea.style.resize = 'none';
    textarea.style.zIndex = '1000';
    textarea.style.lineHeight = '1.4';

    textarea.focus();

    const finish = () => {
      onUpdateElement(id, { text: textarea.value });
      document.body.removeChild(textarea);
    };

    textarea.addEventListener('blur', finish);
    textarea.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { textarea.blur(); }
    });
  }, [onUpdateElement, zoom]);

  const renderElement = (el: CanvasElement) => {
    const common = {
      id: el.id,
      key: el.id,
      x: el.x,
      y: el.y,
      draggable: activeTool === 'select',
      rotation: el.rotation || 0,
      opacity: el.opacity ?? 1,
      scaleX: el.scaleX || 1,
      scaleY: el.scaleY || 1,
      onClick: () => onSelect(el.id),
      onTap: () => onSelect(el.id),
      onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => handleDragEnd(el.id, e),
      onTransformEnd: (e: Konva.KonvaEventObject<Event>) => handleTransformEnd(el.id, e),
    };

    switch (el.type) {
      case 'rectangle':
        return <Rect {...common} width={el.width} height={el.height} fill={el.fill} stroke={el.stroke} strokeWidth={el.strokeWidth} cornerRadius={4} />;
      case 'circle':
        return <Circle {...common} radius={el.radius} fill={el.fill} stroke={el.stroke} strokeWidth={el.strokeWidth} />;
      case 'text':
        return (
          <Text
            {...common}
            text={el.text}
            fontSize={el.fontSize}
            fontFamily={el.fontFamily || 'Poppins'}
            fill={el.fill}
            width={el.width}
            onDblClick={() => handleTextDblClick(el.id, el)}
            onDblTap={() => handleTextDblClick(el.id, el)}
          />
        );
      case 'line':
        return <Line {...common} x={0} y={0} points={el.points} stroke={el.stroke} strokeWidth={el.strokeWidth} lineCap="round" />;
      case 'draw':
        return <Line {...common} x={0} y={0} points={el.points} stroke={el.stroke} strokeWidth={el.strokeWidth} lineCap="round" lineJoin="round" tension={0.5} />;
      case 'image':
        return <KonvaImageElement {...common} src={el.src} width={el.width} height={el.height} />;
      default:
        return null;
    }
  };

  const cursor = activeTool === 'select' ? 'default' : activeTool === 'draw' ? 'crosshair' : 'crosshair';

  return (
    <Stage
      ref={stageRef}
      width={stageSize.width * zoom}
      height={stageSize.height * zoom}
      scaleX={zoom}
      scaleY={zoom}
      onMouseDown={handleStageMouseDown}
      onMouseMove={handleStageMouseMove}
      onMouseUp={handleStageMouseUp}
      onTouchStart={handleStageMouseDown as any}
      onTouchMove={handleStageMouseMove}
      onTouchEnd={handleStageMouseUp}
      style={{ cursor }}
    >
      <Layer ref={layerRef}>
        {/* White canvas bg */}
        <Rect id="canvas-bg" x={0} y={0} width={stageSize.width} height={stageSize.height} fill="white" />
        {elements.map(renderElement)}
        <Transformer
          ref={transformerRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 10 || newBox.height < 10) return oldBox;
            return newBox;
          }}
          borderStroke="hsl(262, 60%, 58%)"
          anchorFill="hsl(262, 60%, 58%)"
          anchorStroke="white"
          anchorSize={8}
          anchorCornerRadius={2}
        />
      </Layer>
    </Stage>
  );
};

// Helper for loading images
const KonvaImageElement = ({ src, ...props }: any) => {
  const imageRef = useRef<Konva.Image>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!src) return;
    const img = new window.Image();
    img.src = src;
    img.onload = () => setImage(img);
  }, [src]);

  if (!image) return null;
  return <KonvaImage ref={imageRef} image={image} {...props} />;
};

import { useState } from 'react';
export default CanvasStage;
