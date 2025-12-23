import { defineStore } from 'pinia'

export let useTeamStore = defineStore('team', {
  state() {
    return {
      name: '',
      available_spots: 0,
      members: [],
    }
  },

  actions: {
    // fill() {
    //   import('@/json/teams.json').then((res) => {
    //     let data = res.default

    //     this.name = data.name
    //     this.available_spots = data.available_spots
    //     this.members = data.members

    //     this.$patch({
    //       name: data.name,
    //       available_spots: data.available_spots,
    //       members: data.members,
    //     })
    //   })
    // },
    async fill() {
      let response = await import('@/json/teams.json')

      this.$state = response.default
    },
  },
})
