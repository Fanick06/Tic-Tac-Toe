<script setup>

</script>

<template>


  <div
    class="min-h-screen bg-gradient-to-tr from-indigo-100 via-white to-pink-100 flex flex-col items-center justify-center text-center px-4 animate-fadeIn"
  >
    <!-- Emoji animé -->
    <div class="text-7xl mb-6 animate-spin duration-[6000ms]">🎲</div>

    <!-- Titre principal stylé -->
    <h1
      class="text-5xl sm:text-6xl md:text-7xl font-extrabold text-gray-800 mb-4 drop-shadow-lg tracking-tight"
    >
      TicTacToe
    </h1>

    <!-- Sous-titre -->
    <p class="text-gray-600 text-lg sm:text-xl mb-8">
      Le duel ultime entre amis, version fun ✨
    </p>

    <!-- Bouton -->
    <RouterLink
      to="/home"
      class="bg-indigo-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-xl hover:bg-indigo-700 transition-all duration-300 hover:scale-105"
    >
      ▶️ Commencer
    </RouterLink>
  </div>
</template>

<style scoped></style>