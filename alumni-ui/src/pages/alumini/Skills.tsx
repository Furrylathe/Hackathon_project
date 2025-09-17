import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getMySkills, addSkill } from '../../services/skillService'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'


export default function Skills() {
    const qc = useQueryClient()
    const { data, isLoading } = useQuery(['my-skills'], getMySkills)
    const mutation = useMutation((payload: { name: string }) => addSkill(payload), {
        onSuccess: () => { qc.invalidateQueries(['my-skills']); toast.success('Skill added') }
    })
    const { register, handleSubmit, reset } = useForm<{ name: string }>()
    const onSubmit = (d: any) => { mutation.mutate({ name: d.name }); reset() }
    if (isLoading) return <div>Loading...</div>
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
                <input {...register('name', { required: true })} placeholder="Add skill (e.g. Java)" className="p-2 border rounded" />
                <button className="px-3 py-2 bg-indigo-600 text-white rounded">Add</button>
            </form>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                {Array.isArray(data) && data.map((s: any) => <div key={s.id} className="bg-gray-100 p-2 rounded text-sm">{s.name}</div>)}
            </div>
        </div>
    )
}