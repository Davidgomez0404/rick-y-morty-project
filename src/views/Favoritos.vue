<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { auth, db } from '../firebase'
import { signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

const router = useRouter()
const favoritos = ref([])

async function cargarFavoritos() {
  if (!auth.currentUser) {
    router.push('/login')
    return
  }

  try {
    const userRef = doc(db, 'users', auth.currentUser.uid)
    const docSnap = await getDoc(userRef)

    if (docSnap.exists()) {
      favoritos.value = docSnap.data().favoritos || []
    } else {
      favoritos.value = []
    }
  } catch (error) {
    console.error('Error al cargar favoritos:', error)
  }
}

onMounted(() => {
  cargarFavoritos()
})

async function logout() {
  try {
    await signOut(auth)
    router.push('/personajes')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white p-6">
    <h1 class="text-2xl mb-4">
      Hola, {{ auth.currentUser?.email }}
    </h1>

    <router-link to="/personajes" class="underline text-blue-400">
      Volver a personajes
    </router-link>

    <ul class="mt-4">
      <li
        v-for="f in favoritos"
        :key="f.id"
        class="bg-gray-800 p-2 mb-2 rounded flex items-center"
      >
        ⭐ {{ f.name }}
      </li>
      <li v-if="favoritos.length === 0" class="text-gray-400 mt-2">
        No tienes favoritos todavía
      </li>
    </ul>

    <button
      @click="logout"
      class="mt-6 bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition-colors"
    >
      Cerrar sesión
    </button>
  </div>
</template>
