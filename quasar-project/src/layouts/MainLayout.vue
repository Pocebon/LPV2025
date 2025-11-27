<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-brown-5 text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="toggleLeftDrawer" class="q-mr-sm" />
        <q-toolbar-title>Biblioteca</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      class="drawer bg-brown-3 text-white"
      :width="160"
    >

      <div class="logo-container">
        <img src="~assets/logo-horus.png" alt="Horus" class="logo-img" />
      </div>

      <q-list class="text-center q-pa-sm">

        <q-item clickable v-ripple to="/app/user" class="menu-item">
          <q-item-section avatar><q-icon name="person" color="white" /></q-item-section>
          <q-item-section class="text-white">Usuário</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/app/emprestimo" class="menu-item">
          <q-item-section avatar><q-icon name="swap_vert" color="white" /></q-item-section>
          <q-item-section class="text-white">Empréstimos</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/app/autor" class="menu-item">
          <q-item-section avatar><q-icon name="edit" color="white" /></q-item-section>
          <q-item-section class="text-white">Autor</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/app/editora" class="menu-item">
          <q-item-section avatar><q-icon name="library_books" color="white" /></q-item-section>
          <q-item-section class="text-white">Editora</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/app/livro" class="menu-item">
          <q-item-section avatar><q-icon name="book" color="white" /></q-item-section>
          <q-item-section class="text-white">Livros</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/app/dashboard" class="menu-item">
          <q-item-section avatar><q-icon name="home" color="white" /></q-item-section>
          <q-item-section class="text-white">Dashboard</q-item-section>
        </q-item>

      </q-list>

      <div class="logout-container">
        <q-btn
          to="/"
          color="brown-7"
          class="full-width text-white"
          icon="logout"
          label="Sair"
        />
      </div>

    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
const leftDrawerOpen = ref(true)
function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

<style scoped>
.drawer {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow-y: hidden;
}

.logo-container {
  display: flex;
  justify-content: center;
  background-color: #ff7b00;
  padding: 10px 0;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}
.logo-img {
  width: 80px;
}

.menu-item {
  background-color: #b48a5a;
  margin: 6px 0;
  border-radius: 6px;
  transition: background-color 0.2s;
}
.menu-item:hover {
  background-color: #cfa977;
}

.logout-container {
  position: absolute;
  bottom: 15px;
  left: 10px;
  right: 10px;
}
</style>