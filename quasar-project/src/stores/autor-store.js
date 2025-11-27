import { defineStore, acceptHMRUpdate } from 'pinia'
import Autor from 'src/services/autor'

export const useAutorStore = defineStore('autor', {
  state: () => ({
    autores: [],
  }),

  actions: {
    async getAutores() {
      try {
        this.autores = await Autor.getAutor()
      } catch (err) {
        console.error("Erro ao carregar autores:", err)
      }
    },

    async postAutor(autor) {
      try {
        await Autor.postAutor(autor)
        await this.getAutores()
      } catch (err) {
        console.error("Erro ao adicionar autor:", err)
      }
    },

    async putAutor(id, autorEditado) {
      try {
        await Autor.putAutor(id, autorEditado)
        await this.getAutores()
      } catch (err) {
        console.error("Erro ao editar autor:", err)
      }
    },

    async deleteAutor(id) {
      try {
        await Autor.deleteAutor(id)
        await this.getAutores()
      } catch (err) {
        console.error("Erro ao excluir autor:", err)
      }
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAutorStore, import.meta.hot))
}