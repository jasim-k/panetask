
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useTasks(session) {
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Fetch tasks on mount
    useEffect(() => {
        if (!session) {
            setTasks([])
            setLoading(false)
            return
        }

        const fetchTasks = async () => {
            setLoading(true)
            try {
                const { data, error } = await supabase
                    .from('tasks')
                    .select('*')
                    .order('updated_at', { ascending: false }) // Most recently updated top

                if (error) throw error
                setTasks(data || [])
            } catch (err) {
                console.error('Error fetching tasks:', err)
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchTasks()
    }, [session])

    // Create Task
    const createTask = async (title = 'Untitled') => {
        try {
            const { data, error } = await supabase
                .from('tasks')
                .insert([{ title, user_id: session.user.id }])
                .select()
                .single()

            if (error) throw error
            setTasks([data, ...tasks])
            return data
        } catch (err) {
            console.error('Error creating task:', err)
            throw err
        }
    }

    // Update Task (Immediate local update, Debounced remote update handled by component or here?)
    // For Notion-like feel, we usually debounce in the component or use a specific debounce utility.
    // Here we'll expose a direct update function, and let the UI handle the debounce timing to avoid race conditions in the hook state.
    const updateTask = async (id, updates) => {
        // Optimistic update
        setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))

        try {
            const { error } = await supabase
                .from('tasks')
                .update({ ...updates, updated_at: new Date().toISOString() })
                .eq('id', id)

            if (error) throw error
        } catch (err) {
            console.error('Error updating task:', err)
            // Revert optimistic update if needed, but for now we log
        }
    }

    // Delete Task
    const deleteTask = async (id) => {
        // Optimistic delete
        setTasks(prev => prev.filter(t => t.id !== id))

        try {
            const { error } = await supabase
                .from('tasks')
                .delete()
                .eq('id', id)

            if (error) throw error
        } catch (err) {
            console.error('Error deleting task:', err)
            // Revert logic would go here
        }
    }

    return {
        tasks,
        loading,
        error,
        createTask,
        updateTask,
        deleteTask
    }
}
