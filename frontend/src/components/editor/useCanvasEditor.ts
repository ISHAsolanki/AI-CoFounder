import { useState, useCallback, useRef } from 'react';
import { CanvasElement, CanvasState, ToolType } from './types';
import { v4 as generateId } from './idHelper';

const initialState: CanvasState = {
  elements: [],
  selectedId: null,
  activeTool: 'select',
  stageSize: { width: 816, height: 1056 },
  zoom: 1,
  history: [[]],
  historyIndex: 0,
};

export const useCanvasEditor = (initialElements: CanvasElement[] = []) => {
  const [elements, setElements] = useState<CanvasElement[]>(initialElements);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<ToolType>('select');
  const [zoom, setZoom] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const drawingRef = useRef<CanvasElement | null>(null);

  const historyRef = useRef<CanvasElement[][]>([initialElements]);
  const historyIndexRef = useRef(0);

  const pushHistory = useCallback((newElements: CanvasElement[]) => {
    const newHistory = historyRef.current.slice(0, historyIndexRef.current + 1);
    newHistory.push(newElements);
    historyRef.current = newHistory;
    historyIndexRef.current = newHistory.length - 1;
  }, []);

  const undo = useCallback(() => {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current--;
      setElements(historyRef.current[historyIndexRef.current]);
    }
  }, []);

  const redo = useCallback(() => {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyIndexRef.current++;
      setElements(historyRef.current[historyIndexRef.current]);
    }
  }, []);

  const addElement = useCallback((element: Omit<CanvasElement, 'id'>) => {
    const newEl: CanvasElement = { ...element, id: generateId() };
    const newElements = [...elements, newEl];
    setElements(newElements);
    pushHistory(newElements);
    setSelectedId(newEl.id);
    setActiveTool('select');
    return newEl;
  }, [elements, pushHistory]);

  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    const newElements = elements.map(el => el.id === id ? { ...el, ...updates } : el);
    setElements(newElements);
    pushHistory(newElements);
  }, [elements, pushHistory]);

  const deleteElement = useCallback((id: string) => {
    const newElements = elements.filter(el => el.id !== id);
    setElements(newElements);
    pushHistory(newElements);
    if (selectedId === id) setSelectedId(null);
  }, [elements, selectedId, pushHistory]);

  const deleteSelected = useCallback(() => {
    if (selectedId) deleteElement(selectedId);
  }, [selectedId, deleteElement]);

  const duplicateSelected = useCallback(() => {
    if (!selectedId) return;
    const el = elements.find(e => e.id === selectedId);
    if (el) {
      const { id, ...rest } = el;
      addElement({ ...rest, x: rest.x + 20, y: rest.y + 20 });
    }
  }, [selectedId, elements, addElement]);

  const moveLayer = useCallback((id: string, direction: 'up' | 'down') => {
    const idx = elements.findIndex(e => e.id === id);
    if (idx === -1) return;
    const newElements = [...elements];
    const target = direction === 'up' ? idx + 1 : idx - 1;
    if (target < 0 || target >= newElements.length) return;
    [newElements[idx], newElements[target]] = [newElements[target], newElements[idx]];
    setElements(newElements);
    pushHistory(newElements);
  }, [elements, pushHistory]);

  const selectedElement = elements.find(e => e.id === selectedId) || null;

  return {
    elements,
    setElements,
    selectedId,
    setSelectedId,
    selectedElement,
    activeTool,
    setActiveTool,
    zoom,
    setZoom,
    isDrawing,
    setIsDrawing,
    drawingRef,
    addElement,
    updateElement,
    deleteElement,
    deleteSelected,
    duplicateSelected,
    moveLayer,
    undo,
    redo,
  };
};
