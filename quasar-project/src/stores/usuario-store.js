import { defineStore, acceptHMRUpdate } from 'pinia'
import Usuario from 'src/services/usuario'

export const useUsuarioStore = defineStore('usuario', {
  state: () => ({
    usuarios: [],
  }),

  actions: {
    async getUsuarios() {
      try {
        this.usuarios = await Usuario.getUsuario()
      } catch (err) {
        console.error("Erro ao carregar usuários:", err)
      }
    },

    async postUsuario(usuario) {
      try {
        await Usuario.postUsuario(usuario)
        await this.getUsuarios()
      } catch (err) {
        console.error("Erro ao adicionar usuário:", err)
      }
    },

    async putUsuario(id, usuarioEditado) {
      try {
        await Usuario.putUsuario(id, usuarioEditado)
        await this.getUsuarios()
      } catch (err) {
        console.error("Erro ao editar usuário:", err)
      }
    },

    async deleteUsuario(id) {
      try {
        await Usuario.deleteUsuario(id)
        await this.getUsuarios()
      } catch (err) {
        console.error("Erro ao excluir usuário:", err)
      }
    },
  },
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUsuarioStore, import.meta.hot))
}