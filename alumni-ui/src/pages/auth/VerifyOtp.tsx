

// FILE: src/pages/auth/VerifyOtp.tsx
import { useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { verifyOtp } from '../../services/authService'
import { useAuth } from '../../hooks/useAuth'
import toast from 'react-hot-toast'


export default function VerifyOtp() {
    const location = useLocation()
    const contact = (location.state as any)?.phoneOrEmail ?? ''
    const { register, handleSubmit, formState: { isSubmitting } } = useForm<{ otp: string }>()
    const { setUser } = useAuth()
    const navigate = useNavigate()
    const onSubmit = async (data: any) => {
        try {
            const res = await verifyOtp({ phoneOrEmail: contact, otp: data.otp })
            // expect res.user from backend
            setUser(res.user)
            toast.success('Welcome back!')
            navigate('/alumni/dashboard')
        } catch (err: any) {
            toast.error(err?.response?.data?.message || 'OTP verification failed')
        }
    }
    return (
        <div className="max-w-md mx-auto mt-20 bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold mb-4">Verify OTP</h2>
            <p className="text-sm mb-4 text-gray-600">We sent an OTP to <strong>{contact}</strong></p>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <input {...register('otp', { required: true })} placeholder="Enter OTP" className="w-full p-3 border rounded" />
                <button disabled={isSubmitting} className="w-full p-3 bg-indigo-600 text-white rounded">
                    {isSubmitting ? 'Verifying...' : 'Verify & Sign in'}
                </button>
            </form>
        </div>
    )
}