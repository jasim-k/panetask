
import TaskItem from './TaskItem'

export default function TaskList({ tasks, onUpdate, onDelete }) {
    if (tasks.length === 0) {
        return (
            <div style={{ textAlign: 'center', color: 'var(--color-text-dim)', padding: '2rem' }}>
                <p>No tasks yet. Add one above!</p>
            </div>
        )
    }

    return (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    )
}
