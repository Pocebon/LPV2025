import { api } from 'boot/axios'

export default class Livro {

  static async getLivros() {
    return new Promise((res, rej) => {
      api.get('/livro')
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async postLivro(data) {
    return new Promise((res, rej) => {
      api.post('/livro', data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async putLivro(id, data) {
    return new Promise((res, rej) => {
      api.put(`/livro/${id}`, data)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

  static async deleteLivro(id) {
    return new Promise((res, rej) => {
      api.delete(`/livro/${id}`)
        .then(response => res(response.data))
        .catch(err => rej(err.response))
    })
  }

}
