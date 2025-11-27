<template>
  <q-page class="bg-grey-1 q-pa-md">

    <div class="text-center text-bold text-brown-10 text-h6 q-mb-md">
      TELA DE EMPRÉSTIMOS
    </div>

    <q-card flat bordered class="q-pa-md bg-white shadow-1 card-emprestimos">

      <div class="row justify-between items-center q-mb-md">
        <div class="text-h6 text-brown-10 text-bold">Cadastro de Empréstimos</div>
        <q-btn label="NOVO" color="brown-6" class="text-bold text-white" @click="abrirModalNovo" />
      </div>

      <q-table
        flat
        bordered
        :rows="emprestimosFormatados"
        :columns="colunas"
        row-key="id"
        hide-bottom
        class="tabela-emprestimos"
      >
        <template v-slot:body="props">
          <q-tr :props="props">

            <q-td>{{ props.row.id }}</q-td>
            <q-td class="text-center">{{ props.row.usuario }}</q-td>
            <q-td class="text-center">{{ props.row.livro }}</q-td>
            <q-td class="text-center">{{ props.row.data_emprestimo }}</q-td>
            <q-td class="text-center">{{ props.row.data_devolucao }}</q-td>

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
      <q-card style="min-width: 380px; border-radius: 10px;">
        <q-card-section class="bg-brown-6 text-white text-center text-bold">
          {{ editando ? 'Editar Empréstimo' : 'Novo Empréstimo' }}
        </q-card-section>

        <q-card-section class="q-gutter-md">

          <q-select
            v-model="form.usuarioId"
            :options="opcoesUsuarios"
            label="Usuário"
            outlined
            dense
            emit-value
            map-options
          />

          <q-select
            v-model="form.livroId"
            :options="opcoesLivros"
            label="Livro"
            outlined
            dense
            emit-value
            map-options
          />

          <q-input
            v-model="form.data_emprestimo"
            label="Data de Empréstimo"
            outlined dense mask="##/##/####"
          />
          <q-input
            v-model="form.data_devolucao"
            label="Data de Devolução"
            outlined dense mask="##/##/####"
          />

        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
          <q-btn label="Salvar" color="brown-6" class="text-white" @click="salvar" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="modalExcluir">
      <q-card class="q-pa-md" style="min-width: 300px;">
        <div class="text-center text-h6 q-mb-md">
          Tem certeza que deseja excluir este empréstimo?
        </div>

        <div class="row justify-around">
          <q-btn flat label="Cancelar" color="grey-7" v-close-popup />
          <q-btn flat label="Excluir" color="red" @click="excluir" />
        </div>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEmprestimoStore } from '../stores/emprestimo-store'
import { useUsuarioStore } from '../stores/usuario-store'
import { useLivrosStore } from '../stores/livro-store'

const emprestimoStore = useEmprestimoStore()
const usuarioStore = useUsuarioStore()
const livroStore = useLivrosStore()

const modalAberto = ref(false)
const modalExcluir = ref(false)

const editando = ref(false)
const idEditando = ref(null)

const form = ref({
  usuarioId: null,
  livroId: null,
  data_emprestimo: '',
  data_devolucao: ''
})

onMounted(() => {
  emprestimoStore.getEmprestimos()
  usuarioStore.getUsuarios()
  livroStore.getLivros()
})

const colunas = [
  { name: 'id', label: 'ID', align: 'center', field: 'id' },
  { name: 'usuario', label: 'Usuário', align: 'center', field: 'usuario' },
  { name: 'livro', label: 'Livro', align: 'center', field: 'livro' },
  { name: 'data_emprestimo', label: 'Empréstimo', align: 'center', field: 'data_emprestimo' },
  { name: 'data_devolucao', label: 'Devolução', align: 'center', field: 'data_devolucao' },
  { name: 'acoes', label: 'Ações', align: 'center' }
]

const emprestimosFormatados = computed(() => {
  return emprestimoStore.emprestimos.map(e => {
    const user = usuarioStore.usuarios.find(u => u.id == e.usuarioId)
    const livro = livroStore.livros.find(l => l.id == e.livroId)

    return {
      ...e,
      usuario: user ? user.nome : 'Não encontrado',
      livro: livro ? livro.nome : 'Não encontrado',
      data_emprestimo: formatarData(e.data_emprestimo),
      data_devolucao: formatarData(e.data_devolucao),
    }
  })
})

function formatarData(data) {
  if (!data) return ''
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}

const opcoesUsuarios = computed(() =>
  usuarioStore.usuarios.map(u => ({ label: u.nome, value: u.id }))
)

const opcoesLivros = computed(() =>
  livroStore.livros.map(l => ({ label: l.nome, value: l.id }))
)

function abrirModalNovo() {
  editando.value = false
  form.value = {
    usuarioId: null,
    livroId: null,
    data_emprestimo: '',
    data_devolucao: ''
  }
  modalAberto.value = true
}

function abrirModalEditar(e) {
  editando.value = true
  idEditando.value = e.id

  form.value = {
    usuarioId: e.usuarioId,
    livroId: e.livroId,
    data_emprestimo: formatarData(e.data_emprestimo),
    data_devolucao: formatarData(e.data_devolucao)
  }

  modalAberto.value = true
}

function salvar() {
  const f = form.value

  const [d1, m1, a1] = f.data_emprestimo.split('/')
  const [d2, m2, a2] = f.data_devolucao.split('/')

  const payload = {
    usuarioId: f.usuarioId,
    livroId: f.livroId,
    data_emprestimo: `${a1}-${m1}-${d1}`,
    data_devolucao: `${a2}-${m2}-${d2}`
  }

  if (editando.value) {
    emprestimoStore.putEmprestimo(idEditando.value, payload)
  } else {
    emprestimoStore.postEmprestimo(payload)
  }

  modalAberto.value = false
}

function confirmarExclusao(id) {
  idEditando.value = id
  modalExcluir.value = true
}

function excluir() {
  emprestimoStore.deleteEmprestimo(idEditando.value)
  modalExcluir.value = false
}
</script>

<style scoped>
.card-emprestimos {
  max-width: 900px;
  margin: 0 auto;
  border: 2px solid #b58c64;
  border-radius: 8px;
}
.tabela-emprestimos {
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