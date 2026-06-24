import { ToolType } from './types';
import {
  MousePointer2, Type, Square, Circle, Minus, ImageIcon, Pencil,
  Undo, Redo, ZoomIn, ZoomOut, Trash2, Copy, ArrowUp, ArrowDown
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface CanvasToolbarProps {
  activeTool: ToolType;
  setActiveTool: (tool: ToolType) => void;
  zoom: number;
  setZoom: (z: number) => void;
  onUndo: () => void;
  onRedo: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  hasSelection: boolean;
}

const tools: { tool: ToolType; icon: typeof MousePointer2; label: string }[] = [
  { tool: 'select', icon: MousePointer2, label: 'Select' },
  { tool: 'text', icon: Type, label: 'Text' },
  { tool: 'rectangle', icon: Square, label: 'Rectangle' },
  { tool: 'circle', icon: Circle, label: 'Circle' },
  { tool: 'line', icon: Minus, label: 'Line' },
  { tool: 'draw', icon: Pencil, label: 'Draw' },
  { tool: 'image', icon: ImageIcon, label: 'Image' },
];

const CanvasToolbar = ({
  activeTool, setActiveTool, zoom, setZoom,
  onUndo, onRedo, onDelete, onDuplicate, onMoveUp, onMoveDown, hasSelection
}: CanvasToolbarProps) => {
  return (
    <div className="flex items-center gap-0.5 flex-wrap px-4 py-2 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
      {/* Undo/Redo */}
      <ToolBtn onClick={onUndo} title="Undo"><Undo className="w-4 h-4" strokeWidth={1.5} /></ToolBtn>
      <ToolBtn onClick={onRedo} title="Redo"><Redo className="w-4 h-4" strokeWidth={1.5} /></ToolBtn>

      <Separator orientation="vertical" className="h-6 mx-1" />

      {/* Tools */}
      {tools.map(({ tool, icon: Icon, label }) => (
        <ToolBtn
          key={tool}
          onClick={() => setActiveTool(tool)}
          isActive={activeTool === tool}
          title={label}
        >
          <Icon className="w-4 h-4" strokeWidth={1.5} />
        </ToolBtn>
      ))}

      <Separator orientation="vertical" className="h-6 mx-1" />

      {/* Selection actions */}
      <ToolBtn onClick={onDuplicate} title="Duplicate" disabled={!hasSelection}>
        <Copy className="w-4 h-4" strokeWidth={1.5} />
      </ToolBtn>
      <ToolBtn onClick={onDelete} title="Delete" disabled={!hasSelection}>
        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
      </ToolBtn>
      <ToolBtn onClick={onMoveUp} title="Bring Forward" disabled={!hasSelection}>
        <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
      </ToolBtn>
      <ToolBtn onClick={onMoveDown} title="Send Backward" disabled={!hasSelection}>
        <ArrowDown className="w-4 h-4" strokeWidth={1.5} />
      </ToolBtn>

      <Separator orientation="vertical" className="h-6 mx-1" />

      {/* Zoom */}
      <ToolBtn onClick={() => setZoom(Math.max(0.25, zoom - 0.1))} title="Zoom Out">
        <ZoomOut className="w-4 h-4" strokeWidth={1.5} />
      </ToolBtn>
      <span className="text-xs font-medium text-muted-foreground min-w-[3rem] text-center">
        {Math.round(zoom * 100)}%
      </span>
      <ToolBtn onClick={() => setZoom(Math.min(3, zoom + 0.1))} title="Zoom In">
        <ZoomIn className="w-4 h-4" strokeWidth={1.5} />
      </ToolBtn>
    </div>
  );
};

const ToolBtn = ({
  onClick, isActive = false, children, title, disabled = false
}: {
  onClick: () => void; isActive?: boolean; children: React.ReactNode; title: string; disabled?: boolean;
}) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button
        onClick={onClick}
        disabled={disabled}
        title={title}
        className={`p-1.5 rounded-lg transition-all duration-150 ${
          disabled ? 'opacity-30 cursor-not-allowed' :
          isActive ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        }`}
      >
        {children}
      </button>
    </TooltipTrigger>
    <TooltipContent side="bottom" className="text-xs">{title}</TooltipContent>
  </Tooltip>
);

export default CanvasToolbar;
