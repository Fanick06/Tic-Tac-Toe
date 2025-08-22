<script setup>
import jsPDF from 'jspdf'
import { ref, computed } from 'vue'

const props = defineProps({
  player1: Object,
  player2: Object,
  rounds: Number,
})

const emit = defineEmits(['reset'])

const board = ref(Array(9).fill(null))
const currentPlayer = ref(props.player1)
const winner = ref(null)
const currentRound = ref(1)
const movesCount = ref(0)

const score1 = ref(0)
const score2 = ref(0)

const isGameOver = computed(() => currentRound.value > props.rounds)

const handleMove = (index) => {
  if (!board.value[index] && !winner.value) {
    board.value[index] = currentPlayer.value.symbol
    movesCount.value++
    checkWinner()
    if (!winner.value) switchPlayer()
  }
}

const checkWinner = () => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ]

  for (const [a, b, c] of lines) {
    if (
      board.value[a] &&
      board.value[a] === board.value[b] &&
      board.value[a] === board.value[c]
    ) {
      winner.value = currentPlayer.value
      if (currentPlayer.value === props.player1) score1.value++
      else score2.value++
      return
    }
  }

  if (!board.value.includes(null)) {
    winner.value = 'draw'
  }
}

const switchPlayer = () => {
  currentPlayer.value =
    currentPlayer.value === props.player1 ? props.player2 : props.player1
}

// const nextRound = () => {
//   currentRound.value++
//   board.value = Array(9).fill(null)
//   winner.value = null
//   movesCount.value = 0
//   currentPlayer.value = props.player1
// }

const resetGame = () => {
  emit('reset')
}

const history = ref([])

const nextRound = () => {
  if (currentRound.value <= props.rounds) {
    history.value.push({
      round: currentRound.value,
      winner: winner.value === 'draw'
        ? 'Match nul'
        : `${winner.value.name} (${winner.value.symbol})`,
      moves: movesCount.value,
    })
  }

  currentRound.value++
  board.value = Array(9).fill(null)
  winner.value = null
  movesCount.value = 0
  currentPlayer.value = props.player1
}


const downloadPDF = () => {
  const doc = new jsPDF()

  doc.setFontSize(16)
  doc.text('Résumé de la partie Tic-Tac-Toe', 20, 20)

  doc.setFontSize(12)
  doc.text(`Joueur 1 : ${props.player1.name} (${props.player1.symbol})`, 20, 30)
  doc.text(`Joueur 2 : ${props.player2.name} (${props.player2.symbol})`, 20, 40)

  doc.text('Manches :', 20, 60)

  history.value.forEach((entry, i) => {
    const y = 70 + i * 10
    doc.text(`Manche ${entry.round} - Gagnant : ${entry.winner} - Coups : ${entry.moves}`, 20, y)
  })

  const totalP1 = history.value.filter(h => h.winner.includes(props.player1.name)).length
  const totalP2 = history.value.filter(h => h.winner.includes(props.player2.name)).length
  doc.text(`Score final : ${totalP1} - ${totalP2}`, 20, 80 + history.value.length * 10)

  doc.save('resume_tictactoe.pdf')
}

</script>

<template>
  <div class="w-full max-w-md mx-auto text-center p-4 transition-all duration-500 ease-out">
    <h2 class="text-2xl font-bold mb-3 text-indigo-700">
      Manche {{ currentRound }} / {{ rounds }}
    </h2>

    <p class="mb-4 text-lg text-gray-700" v-if="!isGameOver">
      <span v-if="!winner">🎯 Tour de : <strong>{{ currentPlayer.name }}</strong> ({{ currentPlayer.symbol }})</span>
      <span v-else-if="winner === 'draw'">🤝 Match nul !</span>
      <span v-else>🎉 <strong>{{ winner.name }}</strong> a gagné en {{ movesCount }} coups !</span>
    </p>

    <!-- Grille du jeu -->
    <div class="grid grid-cols-3 gap-2" v-if="!isGameOver">
      <button v-for="(cell, index) in board" :key="index"
        class="h-20 text-3xl bg-white rounded-lg shadow hover:bg-gray-100 transition disabled:opacity-50 flex items-center justify-center"
        @click="handleMove(index)" :disabled="cell || winner">
        {{ cell }}
      </button>
    </div>

    <!-- Bouton manche suivante -->
    <div v-if="winner && !isGameOver">
      <button class="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition" @click="nextRound">
        {{ currentRound < rounds ? 'Manche suivante' : 'Voir le résultat' }} </button>
    </div>

    <!-- Résumé final -->
    <div v-if="isGameOver" class="mt-8 space-y-4">
      <h3 class="text-2xl font-bold text-green-700">🎉 Fin de la partie</h3>

      <p class="text-lg text-gray-800">
        Score final : <strong>{{ player1.name }}</strong> {{ score1 }} - {{ score2 }} <strong>{{ player2.name
          }}</strong>
      </p>

      <p class="font-semibold text-gray-700">
        <span v-if="score1 > score2">{{ player1.name }} remporte la partie ! 🏆</span>
        <span v-else-if="score2 > score1">{{ player2.name }} remporte la partie ! 🏆</span>
        <span v-else>Match nul parfait ! 🤝</span>
      </p>

      <!-- Historique des manches -->
      <div v-if="history.length" class="mt-6">
        <h3 class="text-lg font-semibold mb-3">🗂️ Historique des manches</h3>
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-200 text-gray-700">
              <th class="py-2 px-3 border">Manche</th>
              <th class="py-2 px-3 border">Gagnant</th>
              <th class="py-2 px-3 border">Coups</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="entry in history" :key="entry.round" class="even:bg-gray-50">
              <td class="py-2 px-3 border text-center">{{ entry.round }}</td>
              <td class="py-2 px-3 border">{{ entry.winner }}</td>
              <td class="py-2 px-3 border text-center">{{ entry.moves }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Boutons finaux -->
      <div class="flex flex-col gap-3 items-center mt-6">
        <button class="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 transition"
          @click="resetGame">
          🔁 Rejouer
        </button>
        <button class="bg-rose-300 text-white px-5 py-2 rounded-lg hover:bg-rose-400 transition" @click="downloadPDF">
          📄 Télécharger le résumé
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>