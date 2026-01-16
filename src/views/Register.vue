<script setup>
import { ref } from 'vue'
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'
import { auth } from '../firebase'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const message = ref('')
const error = ref('')
const router = useRouter()

async function register() {
  try {
    const cred = await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    await sendEmailVerification(cred.user)

    message.value = 'Te hemos enviado un correo para verificar tu cuenta'
    error.value = ''

    setTimeout(() => {
      router.push('/login')
    }, 3000)

  } catch (e) {
    error.value = 'Error al registrarse'
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-green-500">
    <div class="bg-white p-8 rounded w-full max-w-md">
      <h1 class="text-2xl font-bold mb-4 text-center">Registro</h1>

      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="w-full mb-3 p-2 border rounded"
      />

      <input
        v-model="password"
        type="password"
        placeholder="Contraseña (mín. 6)"
        class="w-full mb-3 p-2 border rounded"
      />

      <p v-if="error" class="text-red-500 mb-2">{{ error }}</p>
      <p v-if="message" class="text-green-500 mb-2">{{ message }}</p>

      <button
        @click="register"
        class="w-full bg-green-500 text-white py-2 rounded"
      >
        Registrarse
      </button>

      <div class="text-center mt-4 text-sm">
        <router-link to="/login" class="underline text-blue-500">
          Ya tengo cuenta
        </router-link>
        <br />
        <router-link to="/personajes" class="underline text-gray-500">
          Volver a personajes
        </router-link>
      </div>
    </div>
  </div>
</template>
