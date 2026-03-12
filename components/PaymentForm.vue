<template>
  <div class="surface-card mx-auto w-full max-w-xl p-8">
    <h2 class="mb-6 text-center text-2xl font-bold">Оплата</h2>

    <form @submit.prevent="submitForm" class="space-y-4">
      <div>
        <label for="name" class="block text-sm font-medium">Имя на карте</label>
        <input v-model="paymentInfo.name" type="text" id="name" class="mono-input mt-1" required>
      </div>

      <div>
        <label for="cardNumber" class="block text-sm font-medium">Номер карты</label>
        <input v-model="paymentInfo.cardNumber" type="text" id="cardNumber" class="mono-input mt-1" required>
      </div>

      <div class="flex space-x-4">
        <div class="flex-1">
          <label for="expiryDate" class="block text-sm font-medium">Срок действия</label>
          <input v-model="paymentInfo.expiryDate" type="text" id="expiryDate" class="mono-input mt-1" required placeholder="MM/YY">
        </div>
        <div class="flex-1">
          <label for="cvv" class="block text-sm font-medium">CVV</label>
          <input v-model="paymentInfo.cvv" type="text" id="cvv" class="mono-input mt-1" required>
        </div>
      </div>

      <div class="flex justify-between gap-3 pt-2">
        <button @click="close" type="button" class="mono-btn-muted w-1/3">Отмена</button>
        <button type="submit" class="mono-btn w-2/3">Оплатить</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  currentExpired: String,
});

const emit = defineEmits(['close', 'submit']);

const paymentInfo = ref({
  name: '',
  cardNumber: '',
  expiryDate: '',
  cvv: '',
});

const submitForm = () => {
  emit('submit', paymentInfo.value);
};

const close = () => {
  emit('close');
};
</script>
