<template>
  <div>
    <h1>
      Pokédex
    </h1>
    <input
      type="text"
      v-model="search"
      @keydown.enter="fetchPokemon"
    >
    <div>
      <h2>
        {{ pokemon.name }}
      </h2>
      <img :src="pokemon.image">
    </div>
  </div>
</template>

<script>
import { pokemonService } from './services/pokemon.service';

export default {
  data() {
    return {
      search: '',
      pokemon: {
        name: '',
        image: ''
      }
    }
  },

  methods: {
    async fetchPokemon() {
      this.pokemon = await pokemonService.get(this.search);

      if (this.pokemon.name) {
        this.search = ''
      }

    }
  }
}
</script>