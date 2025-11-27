import { api } from 'boot/axios'

export default class Usuario {

  static async getUsuario() {
    return new Promise((res, rej) => {
      api.get('/usuario')
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async postUsuario(data) {
    return new Promise((res, rej) => {
      api.post('/usuario', data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async putUsuario(id, data) {
    return new Promise((res, rej) => {
      api.put(`/usuario/${id}`, data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async deleteUsuario(id) {
    return new Promise((res, rej) => {
      api.delete(`/usuario/${id}`)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

}
