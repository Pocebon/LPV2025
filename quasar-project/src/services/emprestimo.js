import { api } from 'boot/axios'

export default class Emprestimo {

  static async getEmprestimo() {
    return new Promise((resolve, reject) => {
      api.get('/emprestimo')
        .then(response => resolve(response.data))
        .catch(err => reject(err.response))
    })
  }

  static async postEmprestimo(data) {
    return new Promise((resolve, reject) => {
      api.post('/emprestimo', data)
        .then(response => resolve(response.data))
        .catch(err => reject(err.response))
    })
  }

  static async putEmprestimo(id, data) {
    return new Promise((resolve, reject) => {
      api.put(`/emprestimo/${id}`, data)
        .then(response => resolve(response.data))
        .catch(err => reject(err.response))
    })
  }

  static async deleteEmprestimo(id) {
    return new Promise((resolve, reject) => {
      api.delete(`/emprestimo/${id}`)
        .then(response => resolve(response.data))
        .catch(err => reject(err.response))
    })
  }
}
