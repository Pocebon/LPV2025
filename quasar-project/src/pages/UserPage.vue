<template>
  <q-page class="bg-grey-1 q-pa-md">

    <div class="text-center text-bold text-brown-10 text-h6 q-mb-md">
      TELA DE USUÁRIOS
    </div>

    <q-card flat bordered class="q-pa-md bg-white shadow-1 card-usuarios">

      <div class="row justify-between items-center q-mb-md">
        <div class="text-h6 text-brown-10 text-bold">Cadastro de Usuários</div>
        <q-btn label="NOVO" color="brown-6" class="text-bold text-white" @click="abrirModalNovo" />
      </div>

      <q-table
        flat
        bordered
        :rows="usuariosFormatados"
        :columns="colunas"
        row-key="id"
        hide-bottom
        class="tabela-usuarios"
      >
        <template v-slot:body="props">
          <q-tr :props="props" class="linha">

            <q-td key="nome">{{ props.row.nome }}</q-td>
            <q-td key="cpf" class="text-center">{{ props.row.cpf }}</q-td>
            <q-td key="data_nascimento" class="text-center">{{ props.row.data_nascimento }}</q-td>

            <q-td key="acoes" class="text-center">

              <q-btn
                flat dense icon="edit" color="blue"
                @click="abrirModalEditar(props.row)"
              />

              <q-btn
                flat dense icon="delete" color="red"
                @click="confirmarDelete(props.row)"
              />

            </q-td>
          </q-tr>
        </template>
      </q-table>
    </q-card>

    <q-dialog v-model="modalNovo">
      <q-card style="min-width: 350px">
        <q-card-section class="bg-brown-6 text-white text-center text-bold">
          Novo Usuário
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="formUsuario.nome" label="Nome" outlined dense />
          <q-input v-model="formUsuario.cpf" label="CPF" outlined dense mask="###.###.###-##" />
          <q-input
            v-model="formUsuario.data_nascimento"
            label="Data de Nascimento"
            outlined dense mask="##/##/####"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn label="Salvar" color="brown-6" class="text-white" @click="salvarNovoUsuario" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="modalEditar">
      <q-card style="min-width: 350px">
        <q-card-section class="bg-blue-8 text-white text-center text-bold">
          Editar Usuário
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="formUsuario.nome" label="Nome" outlined dense />
          <q-input v-model="formUsuario.cpf" label="CPF" outlined dense mask="###.###.###-##" />
          <q-input
            v-model="formUsuario.data_nascimento"
            label="Data de Nascimento"
            outlined dense mask="##/##/####"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn label="Salvar" color="blue-8" class="text-white" @click="salvarEdicao" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="modalDelete">
      <q-card style="min-width: 300px">
        <q-card-section class="text-h6">
          Confirmar Exclusão
        </q-card-section>

        <q-card-section>
          Tem certeza que deseja excluir o usuário:
          <b>{{ usuarioSelecionado?.nome }}</b>?
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" v-close-popup />
          <q-btn label="Excluir" color="red" @click="deletarUsuario" />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useUsuarioStore } from '../stores/usuario-store'

const usuarioStore = useUsuarioStore()

const modalNovo = ref(false)
const modalEditar = ref(false)
const modalDelete = ref(false)

const usuarioSelecionado = ref(null)

const formUsuario = ref({
  nome: '',
  cpf: '',
  data_nascimento: ''
})

onMounted(() => {
  usuarioStore.getUsuarios()
})

const usuariosFormatados = computed(() => {
  return usuarioStore.usuarios.map(u => ({
    ...u,
    data_nascimento: formatarData(u.data_nascimento)
  }))
})

function formatarData(data) {
  if (!data) return ''
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

function desformatarData(data) {
  const [dia, mes, ano] = data.split('/')
  return `${ano}-${mes}-${dia}`
}

const colunas = [
  { name: 'nome', label: 'Nome', align: 'left', field: 'nome' },
  { name: 'cpf', label: 'CPF', align: 'center', field: 'cpf' },
  { name: 'data_nascimento', label: 'Data de Nascimento', align: 'center', field: 'data_nascimento' },
  { name: 'acoes', label: 'Ações', align: 'center' }
]

function abrirModalNovo() {
  formUsuario.value = { nome: '', cpf: '', data_nascimento: '' }
  modalNovo.value = true
}

function salvarNovoUsuario() {
  const payload = {
    nome: formUsuario.value.nome,
    cpf: formUsuario.value.cpf,
    data_nascimento: desformatarData(formUsuario.value.data_nascimento)
  }

  usuarioStore.postUsuario(payload)
  modalNovo.value = false
}

function abrirModalEditar(usuario) {
  usuarioSelecionado.value = usuario
  formUsuario.value = {
    nome: usuario.nome,
    cpf: usuario.cpf,
    data_nascimento: formatarData(usuario.data_nascimento)
  }
  modalEditar.value = true
}

function salvarEdicao() {
  const payload = {
    nome: formUsuario.value.nome,
    cpf: formUsuario.value.cpf,
    data_nascimento: desformatarData(formUsuario.value.data_nascimento)
  }

  usuarioStore.putUsuario(usuarioSelecionado.value.id, payload)
  modalEditar.value = false
}

function confirmarDelete(usuario) {
  usuarioSelecionado.value = usuario
  modalDelete.value = true
}

function deletarUsuario() {
  usuarioStore.deleteUsuario(usuarioSelecionado.value.id)
  modalDelete.value = false
}
</script>

<style scoped>
.card-usuarios {
  max-width: 800px;
  margin: 0 auto;
  border: 2px solid #b58c64;
  border-radius: 8px;
}
.tabela-usuarios {
  border: 2px solid #b58c64;
  border-radius: 8px;
}
.linha {
  border-bottom: 1px solid #b58c64;
}
</style>