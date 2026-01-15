
export default function TaskItem({ task, isSelected, onClick }) {
    return (
        <li onClick={onClick} style={{
            padding: '0.5rem 0.75rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '2px',
            cursor: 'pointer',
            backgroundColor: isSelected ? 'var(--color-surface)' : 'transparent',
            color: isSelected ? 'var(--color-text)' : 'var(--color-text-dim)',
            transition: 'background-color 0.1s, color 0.1s',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.9rem'
        }}>
            <div style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: task.is_completed ? 'var(--color-text-dim)' : 'var(--color-primary)',
                flexShrink: 0
            }} />
            <span style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                textDecoration: task.is_completed ? 'line-through' : 'none',
                opacity: task.is_completed ? 0.7 : 1
            }}>
                {task.title || 'Untitled'}
            </span>
        </li>
    )
}
