import { Link } from 'react-router-dom'


export default function JobCard({ job }: { job: any }) {
    return (
        <div className="bg-white p-4 rounded shadow">
            <h3 className="text-lg font-semibold">{job.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{job.location} • {job.type ?? 'Full-time'}</p>
            <p className="mt-3 text-gray-700 line-clamp-3">{job.description}</p>
            <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-600">{job.requiredSkills?.join ? job.requiredSkills.join(', ') : job.required_skills}</div>
                <Link to={`/jobs/${job.id}`} className="text-indigo-600 text-sm">View</Link>
            </div>
        </div>
    )
}