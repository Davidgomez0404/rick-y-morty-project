<script setup>
import { ref } from 'vue'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

async function login() {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push('/favoritos')
  } catch (e) {
    error.value = 'Email o contraseña incorrectos'
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-blue-500">
    <div class="bg-white p-8 rounded w-full max-w-md">
      <h1 class="text-2xl font-bold mb-4 text-center">Login</h1>

      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="w-full mb-3 p-2 border rounded"
      />

      <input
        v-model="password"
        type="password"
        placeholder="Contraseña"
        class="w-full mb-3 p-2 border rounded"
      />

      <p v-if="error" class="text-red-500 mb-2">{{ error }}</p>

      <button
        @click="login"
        class="w-full bg-blue-500 text-white py-2 rounded"
      >
        Entrar
      </button>

      <div class="text-center mt-4 text-sm">
        <router-link to="/register" class="underline text-blue-500">
          Crear cuenta
        </router-link>
        <br />
        <router-link to="/personajes" class="underline text-gray-500">
          Volver a personajes
        </router-link>
      </div>
    </div>
  </div>
</template>