import { defineStore, acceptHMRUpdate } from 'pinia'
import Livro from 'src/services/livros'

export const useLivrosStore = defineStore('livro', {
  state: () => ({
    livros: [],
  }),

  actions: {
    async getLivros() {
      try {
        this.livros = await Livro.getLivros()
      } catch (err) {
        console.error("Erro ao carregar livros:", err)
      }
    },

    async postLivro(novoLivro) {
      try {
        await Livro.postLivro(novoLivro)
        await this.getLivros()
      } catch (err) {
        console.error("Erro ao adicionar livro:", err)
      }
    },

    async putLivro(id, livroEditado) {
      try {
        await Livro.putLivro(id, livroEditado)
        await this.getLivros()
      } catch (err) {
        console.error("Erro ao editar livro:", err)
      }
    },

    async deleteLivro(id) {
      try {
        await Livro.deleteLivro(id)
        await this.getLivros()
      } catch (err) {
        console.error("Erro ao excluir livro:", err)
      }
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useLivrosStore, import.meta.hot))
}