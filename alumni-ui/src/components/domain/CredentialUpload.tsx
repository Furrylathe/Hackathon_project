import { useDropzone } from 'react-dropzone'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { uploadCredential } from '../../services/credentialService'
import toast from 'react-hot-toast'


export default function CredentialUpload() {
    const qc = useQueryClient()
    const mutation = useMutation((file: File) => {
        const fd = new FormData()
        fd.append('file', file)
        return uploadCredential(fd)
    }, {
        onSuccess: () => {
            toast.success('Uploaded')
            qc.invalidateQueries(['credentials'])
        },
        onError: () => toast.error('Upload failed')
    })


    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length) mutation.mutate(acceptedFiles[0])
    }, [])


    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, multiple: false, accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg'] } })


    return (
        <div {...getRootProps()} className="border-dashed border-2 border-gray-200 p-6 text-center rounded cursor-pointer">
            <input {...getInputProps()} />
            {isDragActive ? <p>Drop the file here ...</p> : <p>Drag 'n' drop credential (PDF / image) here, or click to select</p>}
            {mutation.isLoading && <p className="text-sm text-gray-500 mt-2">Uploading...</p>}
        </div>
    )
}