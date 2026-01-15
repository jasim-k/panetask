
import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function TaskInput({ onTaskAdded }) {
    const [title, setTitle] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!title.trim()) return

        setLoading(true)
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('User not logged in')

            const { data, error } = await supabase
                .from('tasks')
                .insert([{ title: title.trim(), user_id: user.id }])
                .select()

            if (error) throw error

            setTitle('')
            if (onTaskAdded) onTaskAdded(data[0])
        } catch (error) {
            console.error('Error adding task:', error.message)
            alert('Error adding task')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={loading}
                    autoFocus
                />
                <button type="submit" className="primary" disabled={loading || !title.trim()}>
                    {loading ? 'Adding...' : 'Add'}
                </button>
            </div>
        </form>
    )
}
