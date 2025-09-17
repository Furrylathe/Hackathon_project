import { useQuery } from '@tanstack/react-query'
import { getJobs } from '../../services/jobService'
import JobCard from '../../components/domain/JobCard.tsx'


export default function JobsList() {
    const { data, isLoading, error } = useQuery(['jobs'], getJobs)
    if (isLoading) return <div>Loading jobs...</div>
    if (error) return <div>Error loading jobs</div>
    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">Jobs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.isArray(data) && data.length ? data.map((job: any) => <JobCard key={job.id} job={job} />) : <div>No jobs found</div>}
            </div>
        </div>
    )
}