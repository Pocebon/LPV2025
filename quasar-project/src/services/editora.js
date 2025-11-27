import { api } from 'boot/axios'

export default class Editora {

  static async getEditora() {
    return new Promise((res, rej) => {
      api.get('/editora')
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async postEditora(data) {
    return new Promise((res, rej) => {
      api.post('/editora', data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async putEditora(id, data) {
    return new Promise((res, rej) => {
      api.put(`/editora/${id}`, data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async deleteEditora(id) {
    return new Promise((res, rej) => {
      api.delete(`/editora/${id}`)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }
}
