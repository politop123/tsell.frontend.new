<template>
  <div class="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg mx-auto w-full max-w-xl">
    <h2 class="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">Оплата</h2>

    <form @submit.prevent="submitForm">
      <!-- Поле для ввода имени -->
      <div class="mb-4">
        <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Имя на карте</label>
        <input v-model="paymentInfo.name" type="text" id="name" class="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent" required>
      </div>

      <!-- Поле для ввода номера карты -->
      <div class="mb-4">
        <label for="cardNumber" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Номер карты</label>
        <input v-model="paymentInfo.cardNumber" type="text" id="cardNumber" class="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent" required>
      </div>

      <!-- Поля для ввода срока действия и CVV -->
      <div class="flex space-x-4 mb-6">
        <div class="flex-1">
          <label for="expiryDate" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Срок действия</label>
          <input v-model="paymentInfo.expiryDate" type="text" id="expiryDate" class="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent" required placeholder="MM/YY">
        </div>
        <div class="flex-1">
          <label for="cvv" class="block text-sm font-medium text-gray-700 dark:text-gray-300">CVV</label>
          <input v-model="paymentInfo.cvv" type="text" id="cvv" class="w-full mt-1 p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent" required>
        </div>
      </div>

      <!-- Кнопки -->
      <div class="flex justify-between">
        <button @click="close" type="button" class="w-1/3 bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-500">Отмена</button>
        <button type="submit" class="w-2/3 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-500">Оплатить</button>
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
  // Валидация данных и их отправка
  emit('submit', paymentInfo.value);
};

const close = () => {
  emit('close');
};
</script>
