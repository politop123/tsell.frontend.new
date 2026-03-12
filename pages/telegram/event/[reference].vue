<template>
  <div class="telegram-container">
    <div v-if="eventStore.isSaleActive">
      <div
          v-for="tariff in event.tariffs"
          :key="tariff.reference"
          class="p-2"
      >
        <div
            v-if="eventStore.isTariffSaleActive(tariff.reference)"
            class="mx-auto dark:bg-gray-900 bg-white overflow-hidden mt-5 p-5"
        >
          <div class="dark:bg-gray-900 bg-white p-4">
            <h2 class="dark:text-white text-gray-900 text-2xl font-bold mb-2">
              {{ $t('$APP.TARIFF') }}: {{ tariff.title }}
            </h2>
            <p class="dark:text-white text-gray-900 text-xl font-bold mb-2">
              {{ tariff.price }} {{ event.currency }}
            </p>
            <p class="dark:text-white text-gray-400 mb-4">
              {{ tariff.description }}
            </p>

            <div class="flex items-center justify-between">
              <button
                  @click="removeFromCart(tariff)"
                  :style="{ opacity: cartStore.cartTariffLoaderExist(tariff.reference) ? '0.5' : '1' }"
                  :disabled="cartStore.cartTariffLoaderExist(tariff.reference)"
                  class="h-12 w-12 bg-red-600 text-white font-bold py-1 px-3 rounded-3xl"
              >-</button>

              <img
                  v-if="cartStore.cartTariffLoaderExist(tariff.reference)"
                  width="50"
                  src="/loader2.svg"
              />

              <input
                  v-else
                  :value="cartStore.getTariffQty(tariff.reference)"
                  readonly
                  class="h-12 w-12 text-center bg-gray-100 text-black font-bold rounded-lg mx-2"
              />

              <button
                  @click="addToCart(tariff)"
                  :style="{ opacity: cartStore.cartTariffLoaderExist(tariff.reference) ? '0.5' : '1' }"
                  :disabled="cartStore.cartTariffLoaderExist(tariff.reference)"
                  class="h-12 w-12 bg-green-700 hover:bg-green-400 text-white font-bold py-1 px-3 rounded-3xl"
              >+</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
        v-if="cartStore.getTotalSum() > 0"
        class="fixed bottom-0 left-0 right-0 py-4 dark:bg-gray-900 bg-white"
    >
      <div class="container mx-auto px-4 text-center">
        <button
            v-if="eventStore.isSaleActive"
            @click="submitOrder"
            class="w-full bg-purple-700 hover:bg-purple-400 text-white font-bold py-3 px-6 rounded-lg"
        >
          {{ $t('$APP.NEXT') }}: {{ cartStore.getTotalSum() }} {{ event.currency }}
        </button>

        <button
            v-else
            class="w-full bg-purple-700 opacity-50 text-white font-bold py-3 px-6 rounded-lg"
            disabled
        >
          {{ $t('$APP.EVENT_SALE_NOT_AVAILABLE') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';

import { useClientAuthStore } from '~/store/client_auth';
import { useThemeStore }     from '~/store/theme';
import { useEventStore }     from '~/store/event';
import { useCartStore }      from '~/store/cart';
import { useTelegramStore }  from '~/store/telegram';
import { useOrderStore }     from '~/store/order';

const route         = useRoute();
const { setLocale } = useI18n();

const store         = useClientAuthStore();
const themeStore    = useThemeStore();
const eventStore    = useEventStore();
const cartStore     = useCartStore();
const telegramStore = useTelegramStore();
const orderStore    = useOrderStore();

const event         = computed(() => eventStore.getOne());

async function init() {
  let token = store.getToken(route.params.reference as string);

  await themeStore.findOne({ eventReference: route.params.reference as string });

  if (!token) {
    const { data } = await store.requestToken({
      event_reference: route.params.reference as string,
    });
    token = data.token;
    store.setToken(token, route.params.reference as string);
  }

  setLocale(themeStore.getLanguage());

  await eventStore.findOne({
    clientToken   : token,
    eventReference: route.params.reference as string,
  });

  await cartStore.requestCurrentCart({
    client_token   : token,
    event_reference: route.params.reference as string,
  });

  await telegramStore.setChatId({
    chat_id        : route.query.chat_id as string,
    client_token   : token,
    event_reference: route.params.reference as string,
  });
}

let orderSent = false;

async function submitOrder() {
  if (orderSent) return;

  console.log(orderSent);

  orderSent = true;


  const tgUser  = window.Telegram?.WebApp?.initDataUnsafe.user ?? {};


  console.log(tgUser);

  const fullName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ') || '-';

  console.log(fullName);

  await orderStore.createOrder({
    name            : fullName,
    email           : 'test@test.com',
    phone           : route.query.phone     as string | undefined,
    chat_id         : route.query.chat_id   as string | undefined,
    client_token    : store.getToken(route.params.reference as string),
    event_reference : route.params.reference as string,
  });

  window.Telegram?.WebApp?.close();
}

async function addToCart(tariff: any) {
  cartStore.addTariffCartLoader(tariff.reference);
  const params = {
    client_token    : store.getToken(route.params.reference as string),
    tariff_reference: tariff.reference,
  };
  await cartStore.addToCart(params);
  await cartStore.requestCurrentCart({ ...params, event_reference: route.params.reference });
  cartStore.removeTariffCartLoader(tariff.reference);
}

async function removeFromCart(tariff: any) {
  cartStore.addTariffCartLoader(tariff.reference);
  const params = {
    client_token    : store.getToken(route.params.reference as string),
    tariff_reference: tariff.reference,
  };
  await cartStore.removeFromCart(params);
  await cartStore.requestCurrentCart({ ...params, event_reference: route.params.reference });
  cartStore.removeTariffCartLoader(tariff.reference);
}

onMounted(init);
</script>
