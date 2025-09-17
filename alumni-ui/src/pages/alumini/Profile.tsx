// import CredentialUpload from '../../components/domain/CredentialUpload'
import CredentialUpload from '../../components/domain/CredentialUpload'
import { useAuth } from '../../hooks/useAuth'


export default function Profile() {
    const { user } = useAuth()
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 bg-white p-6 rounded shadow">
                <h3 className="font-semibold mb-2">Profile</h3>
                <div className="text-sm text-gray-700">
                    <div><strong>Name: </strong>{user?.fullName || '-'}</div>
                    <div><strong>Email: </strong>{user?.email || '-'}</div>
                    <div><strong>Phone: </strong>{user?.phone || '-'}</div>
                </div>
            </div>
            <div className="md:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="font-semibold mb-4">Credentials</h3>
                    <CredentialUpload />
                </div>
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="font-semibold mb-4">Skills</h3>
                    <a href="/alumni/skills" className="text-indigo-600">Manage skills</a>
                </div>
            </div>
        </div>
    )
}