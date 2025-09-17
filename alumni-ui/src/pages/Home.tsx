import { Link } from 'react-router-dom'


export default function Home() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
                <h1 className="text-4xl font-bold mb-4">Alumni Job Connect</h1>
                <p className="text-gray-700 mb-6">Instantly discover and register recent verified alumni, match with local employers, and manage job tracking — built for colleges with low tech capacity.</p>
                <div className="flex gap-3">
                    <Link to="/jobs" className="px-4 py-2 bg-indigo-600 text-white rounded">Browse Jobs</Link>
                    <Link to="/login" className="px-4 py-2 border rounded">Sign in / Register</Link>
                </div>
            </div>
            <div className="bg-white p-6 rounded shadow">
                <h3 className="font-semibold mb-2">Why this matters</h3>
                <ul className="text-gray-600 list-disc pl-5">
                    <li>Low-effort onboarding via OTP & WhatsApp</li>
                    <li>Automated credential checks and referrals</li>
                    <li>Zero manual tracking for colleges</li>
                </ul>
            </div>
        </div>
    )
}