<script setup>
import { ref } from 'vue'

const name1 = ref('')
const name2 = ref('')
const symbol1 = ref('')
const symbol2 = ref('')
const rounds = ref(1)

const emojis = ['❌', '⭕', '🐱', '🐶', '🍕', '🚀', '🌟', '🦄', '🍩', '🐼']

const showEmoji1 = ref(false)
const showEmoji2 = ref(false)

const emit = defineEmits(['start'])

const handleStart = () => {
  emit('start', {
    player1: { name: name1.value, symbol: symbol1.value },
    player2: { name: name2.value, symbol: symbol2.value },
    rounds: rounds.value,
  })
}
</script>

<template>
    <div class="bg-white p-6 rounded-lg shadow-md w-full max-w-md mx-auto text-center space-y-6">
    <h2 class="text-2xl font-semibold">Paramètres du jeu</h2>

    <!-- Joueur 1 -->
    <input v-model="name1" placeholder="Nom du Joueur 1" class="w-full border rounded p-2" />

    <div class="relative">
      <p class="mb-1 font-medium">Emoji du Joueur 1 :</p>
      <button
        @click="showEmoji1 = !showEmoji1"
        class="w-full border rounded p-2 flex justify-between items-center bg-gray-100 hover:bg-gray-200"
      >
        <span>{{ symbol1 || 'Choisir un emoji' }}</span>
        <span>⬇️</span>
      </button>

      <div
        v-if="showEmoji1"
        class="absolute z-10 mt-1 w-full bg-white border rounded shadow-md max-h-40 overflow-y-auto grid grid-cols-5 gap-2 p-2"
      >
        <button
          v-for="emoji in emojis"
          :key="emoji + '-1'"
          class="text-2xl p-1 rounded hover:bg-gray-200"
          :class="{ 'opacity-30 cursor-not-allowed': symbol2 === emoji }"
          :disabled="symbol2 === emoji"
          @click="symbol1 = emoji; showEmoji1 = false"
        >
          {{ emoji }}
        </button>
      </div>
    </div>

    <!-- Joueur 2 -->
    <input v-model="name2" placeholder="Nom du Joueur 2" class="w-full border rounded p-2" />

    <div class="relative">
      <p class="mb-1 font-medium">Emoji du Joueur 2 :</p>
      <button
        @click="showEmoji2 = !showEmoji2"
        class="w-full border rounded p-2 flex justify-between items-center bg-gray-100 hover:bg-gray-200"
      >
        <span>{{ symbol2 || 'Choisir un emoji' }}</span>
        <span>⬇️</span>
      </button>

      <div
        v-if="showEmoji2"
        class="absolute z-10 mt-1 w-full bg-white border rounded shadow-md max-h-40 overflow-y-auto grid grid-cols-5 gap-2 p-2"
      >
        <button
          v-for="emoji in emojis"
          :key="emoji + '-2'"
          class="text-2xl p-1 rounded hover:bg-gray-200"
          :class="{ 'opacity-30 cursor-not-allowed': symbol1 === emoji }"
          :disabled="symbol1 === emoji"
          @click="symbol2 = emoji; showEmoji2 = false"
        >
          {{ emoji }}
        </button>
      </div>
    </div>

    <!-- Rounds -->
    <input
      v-model.number="rounds"
      type="number"
      min="1"
      class="w-full border rounded p-2"
      placeholder="Nombre de manches"
    />

    <!-- Bouton Start -->
    <button
      class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
      @click="handleStart"
      :disabled="!name1 || !name2 || !symbol1 || !symbol2 || symbol1 === symbol2"
    >
      Commencer la partie
    </button>
  </div>
</template>

<style scoped>

</style>