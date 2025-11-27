<template>
  <q-page class="bg-grey-1 q-pa-md">

    <div class="text-center text-bold text-brown-10 text-h6 q-mb-md">
      TELA DE AUTORES
    </div>

    <q-card flat bordered class="q-pa-md bg-white shadow-1 card-autores">

      <div class="row justify-between items-center q-mb-md">
        <div class="text-h6 text-brown-10 text-bold">Cadastro de Autores</div>
        <q-btn label="NOVO" color="brown-6" class="text-bold text-white" @click="abrirModalNovo" />
      </div>

      <q-table
        flat bordered
        :rows="autorStore.autores"
        :columns="colunas"
        row-key="id"
        hide-bottom
        class="tabela-autores"
      >
        <template v-slot:body="props">
          <q-tr :props="props" class="linha">
            <q-td key="nome" class="text-left">{{ props.row.nome }}</q-td>
            <q-td key="nacionalidade" class="text-center">{{ props.row.nacionalidade }}</q-td>
            <q-td key="data_nascimento" class="text-center">
              {{ formatarData(props.row.data_nascimento) }}
            </q-td>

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
      <q-card style="min-width: 350px; border-radius: 10px;">
        <q-card-section class="bg-brown-6 text-white text-center text-bold">
          Novo Autor
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="formAutor.nome" label="Nome" outlined dense />
          <q-input v-model="formAutor.nacionalidade" label="Nacionalidade" outlined dense />
          <q-input
            v-model="formAutor.data_nascimento"
            label="Data de Nascimento"
            mask="##/##/####"
            placeholder="dd/mm/aaaa"
            outlined dense
          />
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
          <q-btn label="Salvar" color="brown-6" class="text-white" @click="salvarNovoAutor" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="modalEditar">
      <q-card style="min-width: 350px; border-radius: 10px;">
        <q-card-section class="bg-blue-8 text-white text-center text-bold">
          Editar Autor
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="formAutor.nome" label="Nome" outlined dense />
          <q-input v-model="formAutor.nacionalidade" label="Nacionalidade" outlined dense />
          <q-input
            v-model="formAutor.data_nascimento"
            label="Data de Nascimento"
            mask="##/##/####"
            placeholder="dd/mm/aaaa"
            outlined dense
          />
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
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
          Tem certeza que deseja excluir o autor:
          <b>{{ autorSelecionado?.nome }}</b>?
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey" v-close-popup />
          <q-btn label="Excluir" color="red" @click="deletarAutor" />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAutorStore } from '../stores/autor-store'

const autorStore = useAutorStore()

const modalNovo = ref(false)
const modalEditar = ref(false)
const modalDelete = ref(false)

const autorSelecionado = ref(null)

const formAutor = ref({
  nome: '',
  nacionalidade: '',
  data_nascimento: ''
})

onMounted(() => {
  autorStore.getAutores()
})

const colunas = [
  { name: 'nome', label: 'Nome', align: 'left', field: 'nome' },
  { name: 'nacionalidade', label: 'Nacionalidade', align: 'center', field: 'nacionalidade' },
  { name: 'data_nascimento', label: 'Nascimento', align: 'center', field: 'data_nascimento' },
  { name: 'acoes', label: 'Ações', align: 'center' }
]

function formatarData(data) {
  if (!data) return ''
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

function abrirModalNovo() {
  formAutor.value = { nome: '', nacionalidade: '', data_nascimento: '' }
  modalNovo.value = true
}

function salvarNovoAutor() {
  const [d, m, y] = formAutor.value.data_nascimento.split('/')
  const autor = {
    nome: formAutor.value.nome,
    nacionalidade: formAutor.value.nacionalidade,
    data_nascimento: `${y}-${m}-${d}`
  }

  autorStore.postAutor(autor)
  modalNovo.value = false
}

function abrirModalEditar(autor) {
  autorSelecionado.value = autor
  formAutor.value = {
    nome: autor.nome,
    nacionalidade: autor.nacionalidade,
    data_nascimento: formatarData(autor.data_nascimento)
  }
  modalEditar.value = true
}

function salvarEdicao() {
  const [d, m, y] = formAutor.value.data_nascimento.split('/')
  const autorEditado = {
    nome: formAutor.value.nome,
    nacionalidade: formAutor.value.nacionalidade,
    data_nascimento: `${y}-${m}-${d}`
  }

  autorStore.putAutor(autorSelecionado.value.id, autorEditado)
  modalEditar.value = false
}

function confirmarDelete(autor) {
  autorSelecionado.value = autor
  modalDelete.value = true
}

function deletarAutor() {
  autorStore.deleteAutor(autorSelecionado.value.id)
  modalDelete.value = false
}
</script>

<style scoped>
.card-autores {
  max-width: 900px;
  margin: 0 auto;
  border: 2px solid #b58c64;
  border-radius: 8px;
}

.tabela-autores {
  border: 2px solid #b58c64;
  border-radius: 8px;
  overflow: hidden;
}

.linha {
  border-bottom: 1px solid #b58c64;
}

.q-td {
  font-weight: bold;
  color: #4e3a1f;
}

.q-table th {
  background-color: #e9dac2;
  color: #4e3a1f;
  font-weight: bold;
}
</style>
