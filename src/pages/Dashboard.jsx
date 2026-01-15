
import { useState, useEffect } from 'react'
import { useTasks } from '../hooks/useTasks'
import Sidebar from '../components/Sidebar'
import TaskEditor from '../components/TaskEditor'

export default function Dashboard({ session }) {
    const { tasks, loading, createTask, updateTask, deleteTask } = useTasks(session)
    const [selectedTaskId, setSelectedTaskId] = useState(null)

    // Auto-select first task
    useEffect(() => {
        if (!loading && tasks.length > 0 && !selectedTaskId) {
            setSelectedTaskId(tasks[0].id)
        }
    }, [loading, tasks, selectedTaskId])

    const handleSelectTask = (id) => {
        setSelectedTaskId(id)
    }

    const handleCreateTask = async () => {
        const newTask = await createTask()
        if (newTask) {
            setSelectedTaskId(newTask.id)
        }
    }

    const selectedTask = tasks.find(t => t.id === selectedTaskId)

    if (loading) {
        return (
            <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-dim)' }}>
                Loading
            </div>
        )
    }

    return (
        /* Main Layout Container: 100% Height, Flex Row */
        <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>

            {/* Sidebar: Fixed Width, Flex Column */}
            <div style={{
                width: 'var(--sidebar-width)',
                minWidth: 'var(--sidebar-width)',
                borderRight: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: 'var(--color-bg)',
                height: '100%'
            }}>
                <Sidebar
                    tasks={tasks}
                    selectedTaskId={selectedTaskId}
                    onSelectTask={handleSelectTask}
                    onCreateTask={handleCreateTask}
                />
            </div>

            {/* Editor: Flex Grow, Hidden Overflow (Scroll inside) */}
            <main style={{
                flex: 1,
                minWidth: 0, /* CSS Grid/Flex fix for overflowing content */
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                backgroundColor: 'var(--color-bg)'
            }}>
                <TaskEditor
                    task={selectedTask}
                    onUpdate={updateTask}
                    onDelete={deleteTask}
                />
            </main>
        </div>
    )
}
