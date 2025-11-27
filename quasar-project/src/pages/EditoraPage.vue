<template>
  <q-page class="bg-grey-1 q-pa-md">

    <div class="text-center text-bold text-brown-10 text-h6 q-mb-md">
      TELA DE EDITORAS
    </div>

    <q-card flat bordered class="q-pa-md bg-white shadow-1 card-editoras">

      <div class="row justify-between items-center q-mb-md">
        <div class="text-h6 text-brown-10 text-bold">Cadastro de Editoras</div>
        <q-btn label="NOVA" color="brown-6" class="text-white" @click="abrirModalCriar" />
      </div>

      <q-table
        flat
        bordered
        :rows="editoraStore.editoras"
        :columns="colunas"
        row-key="id"
        hide-bottom
        class="tabela-editoras"
      >
        <template v-slot:body="props">
          <q-tr :props="props" class="linha">
            <q-td>{{ props.row.nome }}</q-td>
            <q-td class="text-center">{{ props.row.cnpj }}</q-td>

            <!-- AÇÕES -->
            <q-td class="text-center">
              <q-btn
                flat dense round color="blue"
                icon="edit"
                @click="abrirModalEditar(props.row)"
              />
              <q-btn
                flat dense round color="red"
                icon="delete"
                @click="confirmarDelete(props.row)"
              />
            </q-td>
          </q-tr>
        </template>
      </q-table>
    </q-card>

    <q-dialog v-model="modalAberto">
      <q-card style="min-width:350px; border-radius:10px;">
        <q-card-section class="bg-brown-6 text-white text-center text-bold">
          {{ editando ? 'Editar Editora' : 'Nova Editora' }}
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="form.nome" label="Nome da Editora" outlined dense />

          <q-input
            v-model="form.cnpj"
            label="CNPJ"
            outlined dense
            mask="##.###.###/####-##"
            placeholder="00.000.000/0000-00"
          />
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
          <q-btn label="Salvar" color="brown-6" class="text-white" @click="salvar" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="modalDelete">
      <q-card style="min-width:300px">
        <q-card-section class="text-h6">
          Confirmar Exclusão
        </q-card-section>

        <q-card-section>
          Tem certeza que deseja excluir <b>{{ editoraSelecionada?.nome }}</b>?
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey" v-close-popup />
          <q-btn label="Excluir" color="red" @click="deletar" />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useEditoraStore } from '../stores/editora-store'

const editoraStore = useEditoraStore()

const modalAberto = ref(false)
const modalDelete = ref(false)
const editando = ref(false)

const editoraSelecionada = ref(null)

const form = ref({
  nome: '',
  cnpj: ''
})

onMounted(() => {
  editoraStore.getEditoras()
})

const colunas = [
  { name: 'nome', label: 'Nome', align: 'left', field: 'nome' },
  { name: 'cnpj', label: 'CNPJ', align: 'center', field: 'cnpj' },
  { name: 'acoes', label: 'Ações', align: 'center' }
]

function abrirModalCriar() {
  form.value = { nome: '', cnpj: '' }
  editando.value = false
  modalAberto.value = true
}

function abrirModalEditar(editora) {
  form.value = { ...editora }
  editando.value = true
  modalAberto.value = true
}

function salvar() {
  if (!form.value.nome || !form.value.cnpj) {
    alert("Preencha todos os campos!")
    return
  }

  if (editando.value) {
    editoraStore.putEditora(form.value.id, form.value)
  } else {
    editoraStore.postEditora(form.value)
  }

  modalAberto.value = false
}

function confirmarDelete(editora) {
  editoraSelecionada.value = editora
  modalDelete.value = true
}

function deletar() {
  editoraStore.deleteEditora(editoraSelecionada.value.id)
  modalDelete.value = false
}
</script>

<style scoped>
.card-editoras { max-width: 900px; margin: 0 auto; border: 2px solid #b58c64; border-radius: 8px; }
.tabela-editoras { border: 2px solid #b58c64; border-radius: 8px; overflow: hidden; }
.linha { border-bottom: 1px solid #b58c64; }
.q-td { font-weight: bold; color: #4e3a1f; font-size: 15px; }
.q-table th { background-color: #e9dac2; color: #4e3a1f; font-weight: bold; }
</style>