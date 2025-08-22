<script setup>
import { ref } from 'vue'
import PlayerSetup from '../components/PlayerSetup.vue'
import GameBoard from '../components/GameBoard.vue'

const gameStarted = ref(false)
const player1 = ref({})
const player2 = ref({})
const rounds = ref(1)

const handleStart = ({ player1: p1, player2: p2, rounds: r }) => {
  player1.value = p1
  player2.value = p2
  rounds.value = r
  gameStarted.value = true
}

const handleReset = () => {
  gameStarted.value = false
}
</script>

<template>
   <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
    <h1 class="text-3xl font-bold mb-6">Tic-Tac-Toe</h1>

    <div v-if="!gameStarted" class="transition-all duration-500 ease-in-out w-full">
      <PlayerSetup @start="handleStart" />
    </div>

    <div v-else class="transition-all duration-500 ease-in-out w-full">
      <GameBoard
        :player1="player1"
        :player2="player2"
        :rounds="rounds"
        @reset="handleReset"
      />
    </div>
  </div>


  
</template>
