<template>
  <UiLoader v-if="isLoading" />
  <div class="cats" v-else>
    <CatStateComponent v-for="cat in cats" :key="cat.cat_id" :cat="cat" :state="states[cat.cat_id]" @move="onMoveCat" />
  </div>
  <SwitchButton v-if="cats.length === 2" :disabled="isSwitchDisabled" @click="onSwitchCats" />
</template>

<script setup lang="ts">
import CatStateComponent from '@/components/CatState.vue'
import SwitchButton from '@/components/SwitchButton.vue'
import UiLoader from '@/components/UiLoader.vue'
import type { MoveCatPayload } from '@/models/action'
import type { Cat } from '@/models/cat'
import type { CatState } from '@/models/state'
import { getCats, getCatState, moveCat, switchCats } from '@/services/api'
import { useUser } from '@/services/user'
import { computed, onMounted, ref } from 'vue'

const cats = ref<Cat[]>([])
const states = ref<{ [id: string]: CatState }>({})
const isLoading = ref(false)
const { currentUser, loadUserLocal } = useUser()

const loadCats = async () => {
  console.log('LOAD CATS')
  isLoading.value = true
  try {
    cats.value = await getCats()
    cats.value.map(async cat => {
      const state = await getCatState(cat.cat_id)
      states.value[cat.cat_id] = (state)
    })
  } finally {
    isLoading.value = false
  }
}

onMounted(loadCats)

const onMoveCat = async (cat_id: string, payload: MoveCatPayload) => {
  console.log('MOVE CAT', payload)
  try {
    await moveCat(cat_id, {
      where_to: payload.where_to,
      by_user: payload.by_user,
      timestamp: payload.timestamp
    })
    await loadCats()
  } catch (e) {
    console.error(e)
  }
}

const onSwitchCats = async () => {
  if (currentUser.value === '') {
    await loadUserLocal()
  }
  try {
    await switchCats({
      cats: cats.value,
      by_user: currentUser.value
    })
    await loadCats()
  } catch (e) {
    console.error(e)
  }
}
const isSwitchDisabled = computed(() => !Object.values(states.value).every(state => state.now.where_to === 'in' || state.now.where_to === 'out'))

</script>

<style lang="scss" scoped>
.cats {
  display: flex;
  flex-direction: column;
  gap: 2em;
  height: 100%;
  justify-content: center;
}
</style>
