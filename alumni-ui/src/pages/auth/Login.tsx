import { useForm } from 'react-hook-form'
import { requestOtp } from '../../services/authService'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'


export default function Login() {
    const { register, handleSubmit, formState: { isSubmitting } } = useForm<{ contact: string }>()
    const navigate = useNavigate()
    const onSubmit = async (data: any) => {
        try {
            await requestOtp({ phoneOrEmail: data.contact })
            toast.success('OTP sent — check your phone or email')
            navigate('/verify-otp', { state: { phoneOrEmail: data.contact } })
        } catch (err: any) {
            toast.error(err?.response?.data?.message || 'Failed to send OTP')
        }
    }
    return (
        <div className="max-w-md mx-auto mt-20 bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold mb-4">Sign in / Register</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <input {...register('contact', { required: true })} placeholder="Phone or email" className="w-full p-3 border rounded" />
                <button disabled={isSubmitting} className="w-full p-3 bg-indigo-600 text-white rounded">
                    {isSubmitting ? 'Sending...' : 'Send OTP'}
                </button>
            </form>
        </div>
    )
}