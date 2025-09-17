// FILE: src/pages/jobs/JobDetails.tsx
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from '@tanstack/react-query'
import { getJob } from '../../services/jobService'
import { applyToJob } from '../../services/applicationService'
import { useAuth } from '../../hooks/useAuth'
import toast from 'react-hot-toast'


export default function JobDetails() {
    const { id } = useParams()
    const { data: job, isLoading } = useQuery(['job', id], () => getJob(Number(id)))
    const { user } = useAuth()
    const mutation = useMutation(() => applyToJob(Number(id), { alumniId: user?.id }), {
        onSuccess: () => toast.success('Application submitted'),
        onError: () => toast.error('Failed to apply')
    })
    if (isLoading) return <div>Loading...</div>
    if (!job) return <div>Not found</div>
    return (
        <div className="bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold">{job.title}</h2>
            <p className="text-gray-700 mt-2">{job.description}</p>
            <div className="mt-4">
                <button onClick={() => mutation.mutate()} className="px-4 py-2 bg-indigo-600 text-white rounded" disabled={mutation.isLoading}>
                    {mutation.isLoading ? 'Applying...' : 'Apply'}
                </button>
            </div>
        </div>
    )
}