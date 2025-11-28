import { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/user/info',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: {
          name: 'Admin User',
          roles: ['admin']
        },
      }
    },
  },
] as MockMethod[]