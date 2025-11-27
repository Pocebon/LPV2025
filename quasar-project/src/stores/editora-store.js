import { defineStore, acceptHMRUpdate } from 'pinia'
import Editora from 'src/services/editora'

export const useEditoraStore = defineStore('editora', {
  state: () => ({
    editoras: [],
  }),

  actions: {
    async getEditoras() {
      try {
        this.editoras = await Editora.getEditora()
      } catch (err) {
        console.error("Erro ao carregar editoras:", err)
      }
    },

    async postEditora(editora) {
      try {
        await Editora.postEditora(editora)
        await this.getEditoras()
      } catch (err) {
        console.error("Erro ao adicionar editora:", err)
      }
    },

    async putEditora(id, editoraEditada) {
      try {
        await Editora.putEditora(id, editoraEditada)
        await this.getEditoras()
      } catch (err) {
        console.error("Erro ao editar editora:", err)
      }
    },

    async deleteEditora(id) {
      try {
        await Editora.deleteEditora(id)
        await this.getEditoras()
      } catch (err) {
        console.error("Erro ao excluir editora:", err)
      }
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useEditoraStore, import.meta.hot))
}