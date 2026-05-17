
import type { Task } from '../types';
import { format } from 'date-fns';
import { Edit2, Trash2, CheckCircle, Circle, GripVertical, Calendar } from 'lucide-react';
import { Draggable } from '@hello-pangea/dnd';

interface TaskItemProps {
  task: Task;
  index: number;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export function TaskItem({ task, index, onEdit, onDelete, onToggleStatus }: TaskItemProps) {
  const isCompleted = task.status === 'Completed';

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`task-item glass glass-hover ${isCompleted ? 'completed' : ''} ${snapshot.isDragging ? 'is-dragging' : ''}`}
        >
          <div className="task-header">
            <div style={{ display: 'flex', gap: '0.75rem', flex: 1 }}>
              <div
                {...provided.dragHandleProps}
                className="drag-handle"
                title="Drag to reorder"
              >
                <GripVertical size={20} />
              </div>
              
              <button
                className={`action-btn ${isCompleted ? 'success' : ''}`}
                onClick={() => onToggleStatus(task.id)}
                title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
                style={{ padding: 0 }}
              >
                {isCompleted ? <CheckCircle size={22} /> : <Circle size={22} />}
              </button>

              <div style={{ flex: 1 }}>
                <h3 className="task-title">{task.title}</h3>
                {task.description && (
                  <p className="task-desc">{task.description}</p>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
            <div className="task-badges">
              <span className={`badge badge-${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
              <span className="badge badge-date">
                <Calendar size={12} />
                {format(new Date(task.dueDate), 'MMM d, yyyy')}
              </span>
            </div>

            <div className="task-actions">
              <button className="action-btn" onClick={() => onEdit(task)} title="Edit">
                <Edit2 size={18} />
              </button>
              <button className="action-btn danger" onClick={handleDelete} title="Delete">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
