import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import stringHelpers from '@adonisjs/core/helpers/string'
import mail from '@adonisjs/mail/services/main'
import { DateTime } from 'luxon'

export default class PasswordResetsController {
  async forgotPassword({ request, response }: HttpContext) {
    const email = request.input('email')

    const user = await User.findBy('email', email)
    if (!user) {
      // Even if user is not found, we don't leak this info
      return response.ok({ message: 'If the email exists, a recovery link has been sent' })
    }

    // Generate token
    const token = stringHelpers.generateRandom(32)
    
    user.resetPasswordToken = token
    user.resetPasswordExpires = DateTime.now().plus({ hours: 1 })
    await user.save()

    // Send email
    await mail.send((message) => {
      message
        .to(user.email)
        .subject('Password Reset')
        .html(`
          <h1>Reset Password</h1>
          <p>You requested a password reset.</p>
          <p>Use the following token to reset your password: <strong>${token}</strong></p>
          <p>This token is valid for 1 hour.</p>
        `)
    })

    return response.ok({ message: 'If the email exists, a recovery link has been sent' })
  }

  async resetPassword({ request, response }: HttpContext) {
    const { token, newPassword } = request.only(['token', 'newPassword'])

    if (!token || !newPassword) {
      return response.badRequest({ message: 'Token and new password are required' })
    }

    const user = await User.findBy('resetPasswordToken', token)

    if (!user) {
      return response.badRequest({ message: 'Invalid or expired token' })
    }

    if (user.resetPasswordExpires && user.resetPasswordExpires < DateTime.now()) {
      return response.badRequest({ message: 'Invalid or expired token' })
    }

    // Update password
    user.password = newPassword
    user.resetPasswordToken = null
    user.resetPasswordExpires = null
    await user.save()

    // Optionally revoke all existing access tokens so the user has to login again
    // await User.accessTokens.delete(user) 

    return response.ok({ message: 'Password has been reset successfully' })
  }
}
