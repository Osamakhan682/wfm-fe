import Auth from '@/app/repositories/auth';
import { useMutation } from '@tanstack/react-query'
import { loginInput } from '@/app/ts-types/auth';
import { AUTH_ENDPOINTS } from '@utils/api/auth-endpoints'
import toast from 'react-hot-toast'

export const useLoginUserMutation = () => {

    return useMutation({
        mutationFn: (variables: loginInput) => {
            return Auth.login(AUTH_ENDPOINTS.LOGIN, variables);
        },
        onError: (error: any) => {
            const errorMessage = error?.response?.data?.message || error.message || 'Login failed';
            toast.error(errorMessage);
        },
    })
}