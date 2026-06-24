import { CanvasElement } from './types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';

interface PropertiesPanelProps {
  element: CanvasElement | null;
  onUpdate: (id: string, updates: Partial<CanvasElement>) => void;
}

const PropertiesPanel = ({ element, onUpdate }: PropertiesPanelProps) => {
  if (!element) {
    return (
      <div className="w-64 border-l border-border bg-card p-4 overflow-y-auto">
        <p className="text-xs text-muted-foreground text-center mt-8">
          Select an element to edit its properties
        </p>
      </div>
    );
  }

  const update = (updates: Partial<CanvasElement>) => onUpdate(element.id, updates);

  return (
    <div className="w-64 border-l border-border bg-card p-4 overflow-y-auto space-y-4">
      <h3 className="text-sm font-semibold text-foreground capitalize">{element.type} Properties</h3>
      
      <Separator />

      {/* Position */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Position</Label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-[10px] text-muted-foreground">X</Label>
            <Input type="number" value={Math.round(element.x)} onChange={e => update({ x: +e.target.value })} className="h-7 text-xs" />
          </div>
          <div>
            <Label className="text-[10px] text-muted-foreground">Y</Label>
            <Input type="number" value={Math.round(element.y)} onChange={e => update({ y: +e.target.value })} className="h-7 text-xs" />
          </div>
        </div>
      </div>

      {/* Size */}
      {(element.type === 'rectangle' || element.type === 'image') && (
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Size</Label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-[10px] text-muted-foreground">W</Label>
              <Input type="number" value={Math.round(element.width || 0)} onChange={e => update({ width: +e.target.value })} className="h-7 text-xs" />
            </div>
            <div>
              <Label className="text-[10px] text-muted-foreground">H</Label>
              <Input type="number" value={Math.round(element.height || 0)} onChange={e => update({ height: +e.target.value })} className="h-7 text-xs" />
            </div>
          </div>
        </div>
      )}

      {element.type === 'circle' && (
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Radius</Label>
          <Input type="number" value={Math.round(element.radius || 0)} onChange={e => update({ radius: +e.target.value })} className="h-7 text-xs" />
        </div>
      )}

      {/* Text properties */}
      {element.type === 'text' && (
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Font Size</Label>
          <Input type="number" value={element.fontSize || 24} onChange={e => update({ fontSize: +e.target.value })} className="h-7 text-xs" />
          <Label className="text-xs text-muted-foreground">Font Family</Label>
          <select
            value={element.fontFamily || 'Poppins'}
            onChange={e => update({ fontFamily: e.target.value })}
            className="w-full h-7 text-xs rounded-md border border-border bg-background px-2 text-foreground"
          >
            <option value="Poppins">Poppins</option>
            <option value="Arial">Arial</option>
            <option value="Georgia">Georgia</option>
            <option value="Courier New">Courier New</option>
            <option value="Times New Roman">Times New Roman</option>
          </select>
        </div>
      )}

      {/* Fill */}
      {element.type !== 'line' && element.type !== 'draw' && (
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Fill Color</Label>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={element.fill || '#7c3aed'}
              onChange={e => update({ fill: e.target.value })}
              className="w-8 h-7 rounded border border-border cursor-pointer"
            />
            <Input
              value={element.fill || '#7c3aed'}
              onChange={e => update({ fill: e.target.value })}
              className="h-7 text-xs flex-1"
            />
          </div>
        </div>
      )}

      {/* Stroke */}
      {(element.type === 'rectangle' || element.type === 'circle' || element.type === 'line' || element.type === 'draw') && (
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Stroke</Label>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={element.stroke || '#000000'}
              onChange={e => update({ stroke: e.target.value })}
              className="w-8 h-7 rounded border border-border cursor-pointer"
            />
            <Input
              value={element.stroke || '#000000'}
              onChange={e => update({ stroke: e.target.value })}
              className="h-7 text-xs flex-1"
            />
          </div>
          <Label className="text-xs text-muted-foreground">Stroke Width</Label>
          <Slider
            value={[element.strokeWidth || 0]}
            onValueChange={([v]) => update({ strokeWidth: v })}
            min={0} max={20} step={1}
          />
        </div>
      )}

      {/* Opacity */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Opacity</Label>
        <Slider
          value={[(element.opacity ?? 1) * 100]}
          onValueChange={([v]) => update({ opacity: v / 100 })}
          min={0} max={100} step={1}
        />
        <span className="text-[10px] text-muted-foreground">{Math.round((element.opacity ?? 1) * 100)}%</span>
      </div>

      {/* Rotation */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Rotation</Label>
        <Slider
          value={[element.rotation || 0]}
          onValueChange={([v]) => update({ rotation: v })}
          min={0} max={360} step={1}
        />
        <span className="text-[10px] text-muted-foreground">{Math.round(element.rotation || 0)}°</span>
      </div>
    </div>
  );
};

export default PropertiesPanel;
