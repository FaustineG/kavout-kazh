<template>
  <div class="cat">
    <div class="header">

      <h2 class="title">{{ cat.name }}</h2>
      <CatTimer v-if="state" label="total out" :time="state.stats?.['out'] ?? 0" />
    </div>
    <img :src="`./img/${cat.name}.jpg`" class="cat-photo" alt="cat" />
    <template v-if="state">
      <div>
        est
        <span class="info">{{ state.now.where_to }}</span>
      </div>

      <div>
        depuis <span class="info">{{ formatRelativeDate(state.now.timestamp) }}</span>
      </div>
    </template>

    <button class="button is-primary" @click.stop="openModal">MOVE THE CAT</button>
    <MoveCatModal v-if="isModalOpen" :cat="cat" @close="closeModal" @move="onMoveCat" />
  </div>
</template>

<script setup lang="ts">
import MoveCatModal from './MoveCatModal.vue'
import type { MoveCatPayload } from '@/models/action'
import type { Cat } from '@/models/cat'
import type { CatState } from '@/models/state'
import { getCatState } from '@/services/api'
import { formatRelativeDate } from '@/services/date'
import { onMounted, ref } from 'vue'
import CatTimer from './CatTimer.vue'

const { cat } = defineProps<{ cat: Cat }>()
const emits = defineEmits<{
  move: [cat_id: string, payload: MoveCatPayload];
  click: [cat_id: string];
}>()
const isModalOpen = ref(false)

const openModal = () => {
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

const onMoveCat = (payload: MoveCatPayload) => {
  emits('move', cat.cat_id, payload)
  closeModal()
}

const state = ref<CatState | null>()

onMounted(async () => {
  state.value = await getCatState(cat.cat_id)
})
</script>

<style lang="scss" scoped>
.cat {
  display: flex;
  flex-direction: column;
  align-items: center;

  .header {
    display: flex;
    align-items: center;
    gap: 1em;

    .title {
      margin-bottom: 10px;
    }
  }

  .cat-photo {
    width: 100px;
    border-radius: 50%;
  }

  .info {
    font-weight: bold;
  }
}
</style>
