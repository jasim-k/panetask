
import TaskItem from './TaskItem'

export default function Sidebar({ tasks, selectedTaskId, onSelectTask, onCreateTask }) {

    return (
        <>
            {/* Header: Fixed Height */}
            <div style={{
                padding: '1rem',
                borderBottom: '1px solid var(--color-border)',
                flexShrink: 0
            }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h2 style={{ fontSize: '0.9rem', margin: 0, color: 'var(--color-text-dim)', fontWeight: 600 }}>PRIVATE</h2>
                    <button
                        onClick={onCreateTask}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-text-dim)',
                            cursor: 'pointer',
                            padding: '4px',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                        className="hover-bg"
                        aria-label="New Task"
                    >
                        <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>+</span>
                    </button>
                </div>
            </div>

            {/* List: Scrollable Area */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                overflowX: 'hidden',
                padding: '0.5rem'
            }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            isSelected={task.id === selectedTaskId}
                            onClick={() => onSelectTask(task.id)}
                        />
                    ))}
                    {tasks.length === 0 && (
                        <li style={{ padding: '0.5rem', color: 'var(--color-text-dim)', fontSize: '0.9rem' }}>No tasks yet</li>
                    )}
                </ul>
            </div>
        </>
    )
}
