<script setup lang="ts">
import TeamHeader from '@/components/Teams/TeamHeader.vue'
import TeamMember from '@/components/Teams/TeamMember.vue'
import { useTeamStore } from '@/stores/TeamStore'

let teams = useTeamStore()
teams.fill()
</script>

<template>
  <div style="display: grid; place-items: center; height: 100vh">
    <div>
      <TeamHeader :teams="teams" />
      <table style="border: 1px solid black; margin-top: 1rem">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <TeamMember
            v-for="team in teams.members"
            :key="team.name"
            :name="team.name"
            :email="team.email"
            :status="team.status"
          />
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" v-show="teams.members.length == teams.available_spots">
              There are no remaining team spots. Upgrade to add more
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>
