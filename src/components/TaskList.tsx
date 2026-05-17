
import type { Task } from '../types';
import { TaskItem } from './TaskItem';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { LayoutList, LayoutGrid, Inbox } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onReorder: (startIndex: number, endIndex: number) => void;
  viewMode: 'list' | 'card';
  setViewMode: (mode: 'list' | 'card') => void;
}

export function TaskList({
  tasks,
  onEdit,
  onDelete,
  onToggleStatus,
  onReorder,
  viewMode,
  setViewMode,
}: TaskListProps) {
  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    if (result.source.index === result.destination.index) return;
    
    onReorder(result.source.index, result.destination.index);
  };

  return (
    <div className="task-container">
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Tasks</h2>
        <div className="view-toggles">
          <button
            className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List View"
          >
            <LayoutList size={20} />
          </button>
          <button
            className={`view-toggle-btn ${viewMode === 'card' ? 'active' : ''}`}
            onClick={() => setViewMode('card')}
            title="Card View"
          >
            <LayoutGrid size={20} />
          </button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state glass">
          <Inbox size={48} />
          <p>No tasks found. Create a new one or clear your filters.</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="task-list">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className={viewMode === 'card' ? 'task-grid' : 'task-list'}
              >
                {tasks.map((task, index) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    index={index}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleStatus={onToggleStatus}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
}
