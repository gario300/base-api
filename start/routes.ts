/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'

const AuthController = () => import('#controllers/auth_controller')
const PasswordResetsController = () => import('#controllers/password_resets_controller')

router.get('/', () => {
  return { hello: 'world' }
})

router.group(() => {
  // Authentication
  router.post('register', [AuthController, 'register'])
  router.post('login', [AuthController, 'login'])
  router.post('logout', [AuthController, 'logout']).use(middleware.auth())
  router.get('me', [AuthController, 'me']).use(middleware.auth())

  // Password Reset
  router.post('forgot-password', [PasswordResetsController, 'forgotPassword'])
  router.post('reset-password', [PasswordResetsController, 'resetPassword'])
}).prefix('api/v1')
