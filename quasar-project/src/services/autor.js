import { api } from 'boot/axios'

export default class Autor {

  static async getAutor() {
    return new Promise((res, rej) => {
      api.get('/autor')
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async postAutor(data) {
    return new Promise((res, rej) => {
      api.post('/autor', data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async putAutor(id, data) {
    return new Promise((res, rej) => {
      api.put(`/autor/${id}`, data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async deleteAutor(id) {
    return new Promise((res, rej) => {
      api.delete(`/autor/${id}`)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }
}
    