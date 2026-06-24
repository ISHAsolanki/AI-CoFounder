export type ToolType = 'select' | 'text' | 'rectangle' | 'circle' | 'line' | 'image' | 'draw';

export interface CanvasElement {
  id: string;
  type: 'text' | 'rectangle' | 'circle' | 'line' | 'image' | 'draw';
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rotation?: number;
  opacity?: number;
  src?: string;
  points?: number[];
  draggable?: boolean;
  scaleX?: number;
  scaleY?: number;
}

export interface CanvasState {
  elements: CanvasElement[];
  selectedId: string | null;
  activeTool: ToolType;
  stageSize: { width: number; height: number };
  zoom: number;
  history: CanvasElement[][];
  historyIndex: number;
}
