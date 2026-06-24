import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Share2, Cloud, MoreHorizontal } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import CanvasToolbar from "@/components/editor/CanvasToolbar";
import CanvasStage from "@/components/editor/CanvasStage";
import PropertiesPanel from "@/components/editor/PropertiesPanel";
import { useCanvasEditor } from "@/components/editor/useCanvasEditor";
import { canvasTemplates } from "@/data/canvasTemplates";
import { useEffect, useCallback } from "react";
import { v4 as generateId } from "@/components/editor/idHelper";

const STAGE_SIZE = { width: 816, height: 1056 };

const DocumentEditor = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const templateId = searchParams.get("template");
  const templateTitle = searchParams.get("title") || "Untitled Canvas";

  const template = canvasTemplates.find(t => t.id === templateId);
  const initialElements = (template?.elements || []).map(el => ({
    ...el,
    id: generateId(),
  }));

  const editor = useCanvasEditor(initialElements);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          editor.deleteSelected();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) editor.redo();
        else editor.undo();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault();
        editor.duplicateSelected();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [editor.deleteSelected, editor.undo, editor.redo, editor.duplicateSelected]);

  const handleExport = useCallback(() => {
    // Export as PNG via canvas
    const dataURL = document.querySelector('canvas')?.toDataURL('image/png');
    if (dataURL) {
      const a = document.createElement('a');
      a.href = dataURL;
      a.download = `${templateTitle}.png`;
      a.click();
    }
  }, [templateTitle]);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background flex flex-col">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-card/90 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <div>
              <h1 className="text-sm font-semibold text-foreground">{templateTitle}</h1>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Cloud className="w-3 h-3" strokeWidth={1.5} />
                <span>Canvas Editor</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              <Share2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              Share
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
              Export PNG
            </button>
            <button className="p-2 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              <MoreHorizontal className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </header>

        {/* Toolbar */}
        <CanvasToolbar
          activeTool={editor.activeTool}
          setActiveTool={editor.setActiveTool}
          zoom={editor.zoom}
          setZoom={editor.setZoom}
          onUndo={editor.undo}
          onRedo={editor.redo}
          onDelete={editor.deleteSelected}
          onDuplicate={editor.duplicateSelected}
          onMoveUp={() => editor.selectedId && editor.moveLayer(editor.selectedId, 'up')}
          onMoveDown={() => editor.selectedId && editor.moveLayer(editor.selectedId, 'down')}
          hasSelection={!!editor.selectedId}
        />

        {/* Canvas + Properties */}
        <div className="flex-1 flex overflow-hidden">
          {/* Canvas area */}
          <div className="flex-1 flex justify-center items-start bg-muted/30 overflow-auto py-8 px-4">
            <div className="shadow-card rounded-xl border border-border overflow-hidden">
              <CanvasStage
                elements={editor.elements}
                selectedId={editor.selectedId}
                activeTool={editor.activeTool}
                zoom={editor.zoom}
                stageSize={STAGE_SIZE}
                onSelect={editor.setSelectedId}
                onAddElement={editor.addElement}
                onUpdateElement={editor.updateElement}
                isDrawing={editor.isDrawing}
                setIsDrawing={editor.setIsDrawing}
                drawingRef={editor.drawingRef}
                setElements={editor.setElements}
              />
            </div>
          </div>

          {/* Properties panel */}
          <PropertiesPanel
            element={editor.selectedElement}
            onUpdate={editor.updateElement}
          />
        </div>
      </div>
    </PageTransition>
  );
};

export default DocumentEditor;
