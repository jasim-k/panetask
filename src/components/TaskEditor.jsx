
import { useState, useEffect, useCallback, useRef } from 'react'

export default function TaskEditor({ task, onUpdate, onDelete }) {
    // Local state
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [isCompleted, setIsCompleted] = useState(false)

    // Sync state
    useEffect(() => {
        if (task) {
            setTitle(task.title || '')
            setDescription(task.description || '')
            setIsCompleted(task.is_completed || false)
        }
    }, [task?.id])

    // Debounce logic
    const debounce = (func, wait) => {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), wait);
        };
    };

    const debouncedUpdate = useCallback(debounce((id, updates) => {
        onUpdate(id, updates)
    }, 500), [])

    const handleTitleChange = (e) => {
        const newVal = e.target.value
        setTitle(newVal)
        debouncedUpdate(task.id, { title: newVal })
    }

    const handleDescriptionChange = (e) => {
        const newVal = e.target.value
        setDescription(newVal)
        // Auto-grow logic could go here, but for now we just let it be a tall textarea
        debouncedUpdate(task.id, { description: newVal })
    }

    const handleCompletionToggle = () => {
        const newVal = !isCompleted
        setIsCompleted(newVal)
        onUpdate(task.id, { is_completed: newVal })
    }

    if (!task) {
        return (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-dim)' }}>
                Select a page to edit
            </div>
        )
    }

    return (
        /* Editor Scroll Container */
        <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '3rem 1rem', /* Reduced side padding for smaller screens */
        }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>

                {/* Top Actions */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '3rem',
                    alignItems: 'center',
                    opacity: 0.6,
                    fontSize: '0.85rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input
                            type="checkbox"
                            checked={isCompleted}
                            onChange={handleCompletionToggle}
                            id="task-complete"
                            style={{ width: '1rem', height: '1rem', cursor: 'pointer' }}
                        />
                        <label htmlFor="task-complete" style={{ cursor: 'pointer' }}>{isCompleted ? 'Completed' : 'Pending'}</label>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <span>Updated {new Date(task.updated_at || task.created_at).toLocaleDateString()}</span>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="danger"
                            style={{ border: 'none', padding: 0, background: 'transparent' }}
                        >
                            Delete
                        </button>
                    </div>
                </div>

                {/* Title */}
                <textarea
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="Untitled"
                    rows={1}
                    style={{
                        fontSize: '2.5rem',
                        fontWeight: '700',
                        border: 'none',
                        background: 'transparent',
                        padding: 0,
                        marginBottom: '1rem',
                        color: 'var(--color-text)',
                        outline: 'none',
                        width: '100%',
                        resize: 'none',
                        overflow: 'hidden',
                        lineHeight: 1.2,
                        fontFamily: 'inherit'
                    }}
                    onInput={(e) => {
                        e.target.style.height = 'auto'; // Reset height
                        e.target.style.height = `${e.target.scrollHeight}px`; // Set new height
                    }}
                />

                {/* Description */}
                <textarea
                    value={description}
                    onChange={handleDescriptionChange}
                    placeholder="Press '/' to add content..."
                    style={{
                        width: '100%',
                        minHeight: '60vh',
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--color-text)',
                        fontSize: '1rem',
                        lineHeight: '1.7',
                        resize: 'none',
                        outline: 'none',
                        fontFamily: 'var(--font-family)',
                        padding: 0
                    }}
                />
            </div>
        </div>
    )
}
