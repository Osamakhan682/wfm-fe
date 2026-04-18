import { forgotPasswordInput, loginInput, resetPasswordInput } from "@/app/ts-types/auth";
import Base from "./base";


class Auth extends Base<loginInput, null> {
    login = async (url: string, variables: loginInput) => {
        return this.http<loginInput>(url, 'post', variables);
    }
    getUsers = async (url: string) => {
        return this.http(url, 'get');
    }
    forgotPassword = async (url: string, variables: forgotPasswordInput) => {
        return this.http<forgotPasswordInput>(url, 'post', variables);
    }
    resetPassword = async (url: string, variables: resetPasswordInput) => {
        return this.http<resetPasswordInput>(url, 'post', variables);
    }
}

export default new Auth();