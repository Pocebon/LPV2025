<template>
  <q-page class="bg-grey-1 q-pa-lg">

    <div class="text-h5 text-weight-bold text-brown q-mb-md">
      Tela Inicial
    </div>

    <div class="row q-col-gutter-md">

      <div class="col-12 col-md-6">
        <q-card class="q-pa-md bg-white shadow-2">
          <div class="text-subtitle1 text-weight-bold">Livros Existentes</div>
          <div class="row items-center q-mt-md">
            <div class="text-h4 text-brown text-weight-bold q-mr-md">
              {{ totalLivros }}
            </div>
            <q-icon name="menu_book" color="brown" size="32px" />
          </div>
        </q-card>

        <q-card class="q-pa-md bg-white shadow-2 q-mt-md">
          <div class="text-subtitle1 text-weight-bold">
            Livros Emprestados Agora
          </div>
          <div class="row items-center q-mt-md">
            <div class="text-h4 text-brown text-weight-bold q-mr-md">
              {{ totalEmprestados }}
            </div>
            <q-icon name="local_library" color="brown" size="32px" />
          </div>
        </q-card>
      </div>

      <div class="col-12 col-md-6">
        <q-card class="q-pa-md bg-white shadow-2">
          <div class="text-subtitle1 text-weight-bold text-center q-mb-sm">
            Últimos Livros Adicionados
          </div>

          <div
            v-for="liv in ultimosLivros"
            :key="liv.id"
            class="q-mb-sm"
          >
            <q-btn
              :label="liv.nome"
              color="brown-6"
              class="full-width"
              flat
              style="background-color: #c69c6d; font-weight: bold;"
            />
          </div>

          <div v-if="ultimosLivros.length === 0" class="text-center text-grey">
            Nenhum livro cadastrado
          </div>

        </q-card>
      </div>

    </div>

    <div class="row q-col-gutter-md q-mt-lg">

      <div class="col-12 col-md-6">
        <q-card class="q-pa-md bg-white shadow-2">
          <div class="text-subtitle1 text-weight-bold text-center q-mb-sm">
            Usuários Cadastrados
          </div>

          <div v-for="u in usuariosRecentes" :key="u.id" class="q-mb-sm">
            <q-btn
              :label="u.nome"
              color="brown-6"
              class="full-width"
              flat
              style="background-color: #c69c6d; font-weight: bold;"
            />
          </div>

          <div v-if="usuariosRecentes.length === 0" class="text-center text-grey">
            Nenhum usuário cadastrado
          </div>
        </q-card>
      </div>

      <!-- Gráfico (falso por enquanto) -->
      <div class="col-12 col-md-6 flex flex-center">
        <q-card class="q-pa-md bg-white shadow-2" style="width: 100%; text-align: center;">
          <div class="text-subtitle1 text-weight-bold q-mb-md">
            Distribuição do acervo por editora
          </div>

          <img
            :src="graficoEditora"
            alt="Gráfico"
            style="max-width: 250px; margin: auto;"
          />

          <div class="text-caption q-mt-sm">
          </div>
        </q-card>
      </div>

    </div>

  </q-page>
</template>

<script setup>
import { onMounted, computed } from "vue"

import { useLivrosStore } from "../stores/livro-store"
import { useEmprestimoStore } from "../stores/emprestimo-store"
import { useUsuarioStore } from "../stores/usuario-store"
import { useEditoraStore } from "../stores/editora-store"

// Stores
const livroStore = useLivrosStore()
const emprestimoStore = useEmprestimoStore()
const usuarioStore = useUsuarioStore()
const editoraStore = useEditoraStore()

// Carregar dados
onMounted(() => {
  livroStore.getLivros()
  emprestimoStore.getEmprestimos()
  usuarioStore.getUsuarios()
  editoraStore.getEditoras()
})

const totalLivros = computed(() => livroStore.livros.length)

const totalEmprestados = computed(() => emprestimoStore.emprestimos.length)

const ultimosLivros = computed(() => {
  return [...livroStore.livros]
    .slice(-4)
    .reverse()
})

const usuariosRecentes = computed(() => {
  return [...usuarioStore.usuarios]
    .slice(-4)
    .reverse()
})

const graficoEditora = computed(() => {
  const counts = {}

  livroStore.livros.forEach(l => {
    counts[l.editoraId] = (counts[l.editoraId] || 0) + 1
  })

  const labels = []
  const data = []

  editoraStore.editoras.forEach(ed => {
    labels.push(ed.nome)
    data.push(counts[ed.id] || 0)
  })

  return `https://quickchart.io/chart?c={
    type:'pie',
    data:{
      labels:${JSON.stringify(labels)},
      datasets:[{data:${JSON.stringify(data)}}]
    }
  }`
})
</script>

<style scoped>
.text-brown {
  color: #7B4B28;
}
</style>
