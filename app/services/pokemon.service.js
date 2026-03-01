export const pokemonService = {
    async get(name) {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

        if (response.ok) {
            const result = await response.json();
            
            return {
                name: result.name,
                image: result.sprites.front_default
            }
        }

        return {
            name: '',
            image: ''
        }
    }
}