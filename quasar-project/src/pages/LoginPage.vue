<template>
  <q-page class="flex flex-center bg-white">
    <div
      class="row items-center justify-center q-pa-xl"
      style="width: 100%; max-width: 1000px;"
    >
      <div class="col-12 col-md-6 flex flex-center">
        <q-img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bG9naW58ZW58MHx8MHx8fDA%3D&w=1000&q=80"
          style="border-radius: 16px; width: 100%; max-width: 500px; height: 300px; object-fit: cover;"
        />
      </div>

      <div class="col-12 col-md-6 q-pa-lg flex flex-center column">
        <div class="q-pa-md" style="width: 100%; max-width: 320px;">
          <div class="text-h6 text-center q-mb-md">LOGIN</div>

          <q-input
            v-model="username"
            label="Usuário"
            outlined
            dense
            bg-color="grey-3"
          />

          <q-input
            v-model="password"
            label="Senha"
            type="password"
            outlined
            dense
            bg-color="grey-3"
          />

          <q-btn
            label="Entrar"
            color="brown"
            class="full-width q-mt-md"
            style="font-weight: bold; background-color: #7B4B28;"
            @click="login"
          />

          <div class="q-mt-xl flex flex-center">
            <q-img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Horus_eye.svg/120px-Horus_eye.svg.png"
              style="width: 80px;"
              spinner-color="brown"
            />
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
//import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'

//const $q = useQuasar()
const router = useRouter()

const username = ref('')
const password = ref('')

const login = () => {
router.push('/app/dashboard')
}
</script>

<style scoped>
@media (max-width: 768px) {
  .row {
    flex-direction: column;
  }
}
</style>
