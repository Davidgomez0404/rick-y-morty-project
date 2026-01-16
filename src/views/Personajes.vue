<script setup>
import { ref, onMounted } from 'vue'
import { auth, db } from '../firebase'
import { useRouter } from 'vue-router'
import { doc, getDoc, setDoc, arrayUnion } from 'firebase/firestore'

const router = useRouter()
const personajes = ref([])

onMounted(async () => {
  try {
    const res = await fetch('https://rickandmortyapi.com/api/character')
    const data = await res.json()
    personajes.value = data.results
  } catch (error) {
    console.error('Error cargando personajes:', error)
  }
})

async function addFavorito(p) {
  if (!auth.currentUser) {
    alert('Debes iniciar sesión')
    router.push('/login')
    return
  }

  try {
    const userRef = doc(db, 'users', auth.currentUser.uid)
    const docSnap = await getDoc(userRef)
    const favoritosActuales = docSnap.exists() ? docSnap.data().favoritos || [] : []

 
  

    await setDoc(userRef, {
      favoritos: arrayUnion({
        id: p.id,
        name: p.name,
        image: p.image,
        status: p.status,
        gender: p.gender
      })
    }, { merge: true })

    alert(`${p.name} añadido a favoritos`)
    router.push('/favoritos')

  } catch (error) {
    console.error('Error añadiendo favorito:', error)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white p-6">
    <h1 class="text-2xl mb-4">Personajes de Rick & Morty</h1>

    <router-link to="/login" class="underline text-blue-400">
      Ir al login
    </router-link>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
      <div
        v-for="p in personajes"
        :key="p.id"
       
      >
        <img :src="p.image" :alt="p.name" class="w-full rounded mb-2" />
        <h2 class="text-lg font-bold">{{ p.name }}</h2>
        <p>Estado: {{ p.status }}</p>
        <p>Género: {{ p.gender }}</p>
        <button
          @click="addFavorito(p)"
          class="mt-2 bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded transition-colors w-full"
        >
          Añadir a favoritos
        </button>
      </div>
    </div>
  </div>
</template>
