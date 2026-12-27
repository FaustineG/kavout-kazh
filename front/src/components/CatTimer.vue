<template>
    <div class="timer">
        {{ label }}
        <span class="time">
            {{ timeDisplay }}
        </span>
    </div>
</template>

<script setup lang="ts">
import { formatMinutetoHoursAndMin } from '@/services/date';
import { computed } from 'vue';

const { time } = defineProps<{ label: string, time: number }>()

const timeDisplay = computed(() => formatMinutetoHoursAndMin(time))
</script>

<style scoped lang="scss">
.timer {

    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: small;

    .time {
        background-color: var(--bulma-primary-10);
        padding: 5px;
        border-radius: 50%;
    }
}
</style>