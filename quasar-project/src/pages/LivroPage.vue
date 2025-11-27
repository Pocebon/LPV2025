<template>
  <q-page class="bg-grey-1 q-pa-md">

    <div class="text-center text-bold text-brown-10 text-h6 q-mb-md">
      TELA DE LIVROS
    </div>

    <q-card flat bordered class="q-pa-md bg-white shadow-1 card-livros">
      <div class="row justify-between items-center q-mb-md">
        <div class="text-h6 text-brown-10 text-bold">Cadastro de Livros</div>
        <q-btn label="NOVO" color="brown-6" class="text-bold text-white" @click="abrirModalNovo" />
      </div>

      <q-table
        flat
        bordered
        :rows="livrosFormatados"
        :columns="colunas"
        row-key="id"
        hide-bottom
        class="tabela-livros"
      >
        <template v-slot:body="props">
          <q-tr :props="props">

            <q-td>{{ props.row.nome }}</q-td>
            <q-td class="text-center">{{ props.row.ano }}</q-td>
            <q-td class="text-center">{{ props.row.autor }}</q-td>
            <q-td class="text-center">{{ props.row.editora }}</q-td>
            <q-td class="text-center">{{ props.row.disponivel }}</q-td>
            <q-td class="text-center">{{ props.row.prateleira }}</q-td>
            <q-td class="text-center">{{ props.row.estante }}</q-td>

            <q-td class="text-center">

              <q-btn
                flat round dense icon="edit"
                color="blue"
                @click="abrirModalEditar(props.row)"
              />

              <q-btn
                flat round dense icon="delete"
                color="red"
                @click="confirmarExclusao(props.row.id)"
              />

            </q-td>

          </q-tr>
        </template>
      </q-table>
    </q-card>

    <q-dialog v-model="modalAberto" persistent>
      <q-card style="min-width: 420px; border-radius: 10px;">
        <q-card-section class="bg-brown-6 text-white text-center text-bold">
          {{ editando ? 'Editar Livro' : 'Novo Livro' }}
        </q-card-section>

        <q-card-section class="q-gutter-md">

          <q-input v-model="livroForm.nome" label="Nome do Livro" outlined dense />

          <q-input
            v-model.number="livroForm.ano"
            label="Ano"
            outlined
            dense
            type="number"
          />

          <q-select
            v-model="livroForm.autorId"
            :options="autorOptions"
            label="Autor"
            outlined
            dense
            emit-value
            map-options
          />

          <q-select
            v-model="livroForm.editoraId"
            :options="editoraOptions"
            label="Editora"
            outlined
            dense
            emit-value
            map-options
          />

          <q-toggle
            v-model="livroForm.disponivel"
            label="Disponível"
            color="green"
          />

          <q-input v-model="livroForm.prateleira" label="Prateleira" outlined dense />
          <q-input v-model="livroForm.estante" label="Estante" outlined dense />

        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
          <q-btn label="Salvar" color="brown-6" class="text-white" @click="salvarLivro" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="modalExcluir">
      <q-card>
        <q-card-section class="text-h6 text-center">
          Tem certeza que deseja excluir este livro?
        </q-card-section>

        <q-card-actions align="around">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
          <q-btn flat label="Excluir" color="red" @click="excluirLivro" />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useLivrosStore } from '../stores/livro-store'
import { useAutorStore } from '../stores/autor-store'
import { useEditoraStore } from '../stores/editora-store'

const livroStore = useLivrosStore()
const autorStore = useAutorStore()
const editoraStore = useEditoraStore()

const modalAberto = ref(false)
const modalExcluir = ref(false)

const editando = ref(false)
const idEditando = ref(null)

const livroForm = ref({
  nome: '',
  ano: '',
  autorId: null,
  editoraId: null,
  disponivel: true,
  prateleira: '',
  estante: ''
})

/* CARREGAR DADOS */
onMounted(() => {
  livroStore.getLivros()
  autorStore.getAutores()
  editoraStore.getEditoras()
})

const colunas = [
  { name: 'nome', label: 'Nome', align: 'left', field: 'nome' },
  { name: 'ano', label: 'Ano', align: 'center', field: 'ano' },
  { name: 'autor', label: 'Autor', align: 'center', field: 'autor' },
  { name: 'editora', label: 'Editora', align: 'center', field: 'editora' },
  { name: 'disponivel', label: 'Disponível', align: 'center', field: 'disponivel' },
  { name: 'prateleira', label: 'Prateleira', align: 'center', field: 'prateleira' },
  { name: 'estante', label: 'Estante', align: 'center', field: 'estante' },
  { name: 'acoes', label: 'Ações', align: 'center' }
]

const livrosFormatados = computed(() => {
  return livroStore.livros.map(l => {
    const autor = autorStore.autores.find(a => a.id == l.autorId)
    const editora = editoraStore.editoras.find(e => e.id == l.editoraId)

    return {
      ...l,
      autor: autor ? autor.nome : "—",
      editora: editora ? editora.nome : "—",
      disponivel: l.disponivel ? "Sim" : "Não"
    }
  })
})

const autorOptions = computed(() =>
  autorStore.autores.map(a => ({ label: a.nome, value: a.id }))
)

const editoraOptions = computed(() =>
  editoraStore.editoras.map(e => ({ label: e.nome, value: e.id }))
)

function abrirModalNovo() {
  editando.value = false
  livroForm.value = {
    nome: '',
    ano: '',
    autorId: null,
    editoraId: null,
    disponivel: true,
    prateleira: '',
    estante: ''
  }
  modalAberto.value = true
}

function abrirModalEditar(livro) {
  editando.value = true
  idEditando.value = livro.id
  livroForm.value = { ...livro }
  modalAberto.value = true
}

function salvarLivro() {
  if (editando.value) {
    livroStore.putLivro(idEditando.value, livroForm.value)
  } else {
    livroStore.postLivro(livroForm.value)
  }
  modalAberto.value = false
}

function confirmarExclusao(id) {
  idEditando.value = id
  modalExcluir.value = true
}

function excluirLivro() {
  livroStore.deleteLivro(idEditando.value)
  modalExcluir.value = false
}
</script>

<style scoped>
.card-livros {
  max-width: 900px;
  margin: 0 auto;
  border: 2px solid #b58c64;
  border-radius: 8px;
}
.tabela-livros {
  border: 2px solid #b58c64;
  border-radius: 8px;
  overflow: hidden;
}
.q-table th {
  background-color: #e9dac2;
  color: #4e3a1f;
  font-weight: bold;
}
.q-td {
  font-weight: bold;
  color: #4e3a1f;
}
</style>