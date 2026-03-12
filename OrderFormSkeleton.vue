<template>
  <div class="bg-white rounded-2xl shadow-md p-5 mt-6 mx-auto w-full max-w-md">
    <h2 class="text-xl font-bold text-gray-900 mb-1">
      Потрібна технічна підтримка?
    </h2>
    <a
        :href="FULL_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-3 text-blue-600 hover:text-blue-800 font-medium text-lg transition"
    >
      Напишіть нам у Telegram
      <svg class="w-6 h-6" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="120" cy="120" r="120" fill="#229ED9"/>
        <path d="M178 69.5L40.5 116.5C34.5 118.5 34.5 122.5 39.5 124L78 136.5L165.5 83C168.5 81.5 171 82.5 169 84.5L97 148.5V180.5C97 183.5 98.5 184.5 101 183.5L117 170.5L144.5 191C147.5 193.5 150.5 192 151.5 188.5L180.5 74.5C181.5 70.5 179.5 68.5 178 69.5Z" fill="white"/>
      </svg>
    </a>
  </div>
</template>




<script setup lang="ts">

import {useClientAuthStore} from "~/store/client_auth";

const config = useRuntimeConfig()
const route = useRoute();

const store = useClientAuthStore()

const BOT_URL = config.public.SUPPORT_BOT_URL as string

const clientId = store.getClientId(route.params.reference)

const FULL_URL = `${BOT_URL}?start=${clientId}`

</script>
