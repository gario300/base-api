/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    register: typeof routes['auth.register']
    login: typeof routes['auth.login']
    logout: typeof routes['auth.logout']
    me: typeof routes['auth.me']
  }
  passwordResets: {
    forgotPassword: typeof routes['password_resets.forgot_password']
    resetPassword: typeof routes['password_resets.reset_password']
  }
}
