/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.register': {
    methods: ["POST"],
    pattern: '/api/v1/register',
    tokens: [{"old":"/api/v1/register","type":0,"val":"api","end":""},{"old":"/api/v1/register","type":0,"val":"v1","end":""},{"old":"/api/v1/register","type":0,"val":"register","end":""}],
    types: placeholder as Registry['auth.register']['types'],
  },
  'auth.login': {
    methods: ["POST"],
    pattern: '/api/v1/login',
    tokens: [{"old":"/api/v1/login","type":0,"val":"api","end":""},{"old":"/api/v1/login","type":0,"val":"v1","end":""},{"old":"/api/v1/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/api/v1/logout',
    tokens: [{"old":"/api/v1/logout","type":0,"val":"api","end":""},{"old":"/api/v1/logout","type":0,"val":"v1","end":""},{"old":"/api/v1/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.logout']['types'],
  },
  'auth.me': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/me',
    tokens: [{"old":"/api/v1/me","type":0,"val":"api","end":""},{"old":"/api/v1/me","type":0,"val":"v1","end":""},{"old":"/api/v1/me","type":0,"val":"me","end":""}],
    types: placeholder as Registry['auth.me']['types'],
  },
  'password_resets.forgot_password': {
    methods: ["POST"],
    pattern: '/api/v1/forgot-password',
    tokens: [{"old":"/api/v1/forgot-password","type":0,"val":"api","end":""},{"old":"/api/v1/forgot-password","type":0,"val":"v1","end":""},{"old":"/api/v1/forgot-password","type":0,"val":"forgot-password","end":""}],
    types: placeholder as Registry['password_resets.forgot_password']['types'],
  },
  'password_resets.reset_password': {
    methods: ["POST"],
    pattern: '/api/v1/reset-password',
    tokens: [{"old":"/api/v1/reset-password","type":0,"val":"api","end":""},{"old":"/api/v1/reset-password","type":0,"val":"v1","end":""},{"old":"/api/v1/reset-password","type":0,"val":"reset-password","end":""}],
    types: placeholder as Registry['password_resets.reset_password']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
