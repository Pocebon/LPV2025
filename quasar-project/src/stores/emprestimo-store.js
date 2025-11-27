import { defineStore, acceptHMRUpdate } from 'pinia'
import Emprestimo from 'src/services/emprestimo'

export const useEmprestimoStore = defineStore('emprestimo', {
  state: () => ({
    emprestimos: [],
  }),

  actions: {
    async getEmprestimos() {
      try {
        this.emprestimos = await Emprestimo.getEmprestimo()
      } catch (err) {
        console.error("Erro ao carregar emprestimos:", err)
      }
    },

    async postEmprestimo(novoEmprestimo) {
      try {
        await Emprestimo.postEmprestimo(novoEmprestimo)
        await this.getEmprestimos()
      } catch (err) {
        console.error("Erro ao adicionar emprestimo:", err)
      }
    },

    async putEmprestimo(id, emprestimoEditado) {
      try {
        await Emprestimo.putEmprestimo(id, emprestimoEditado)
        await this.getEmprestimos()
      } catch (err) {
        console.error("Erro ao editar emprestimo:", err)
      }
    },

    async deleteEmprestimo(id) {
      try {
        await Emprestimo.deleteEmprestimo(id)
        await this.getEmprestimos()
      } catch (err) {
        console.error("Erro ao excluir emprestimo:", err)
      }
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useEmprestimoStore, import.meta.hot))
}