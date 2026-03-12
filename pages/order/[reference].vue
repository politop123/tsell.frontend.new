<template>

  <SupportBlock/>

  <div v-if="themeStore.pageLoader">
    <NotFound/>
  </div>
  <div v-else>
    <div
        :style="{opacity: isPaymentLoader ? '0.5' : '1'}"
        class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 pt-2">
      <div class="w-full p-8">
        <div v-if="themeStore.pageLoader">
          <OrderFormSkeleton/>
        </div>
        <div v-else>
          <h2 class="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-gray-100">{{ $t('$APP.ORDER_DATA') }}</h2>
          <Form class="mt-5" @submit="onSubmit">
            <div class="mb-4">
              <label for="name" class="block text-xl text-gray-700 dark:text-gray-300">{{ $t('$APP.CLIENT_NAME') }} <sup class="text-gray-700 dark:text-gray-300 font-bold">*</sup></label>
              <Field :rules="rules.titleRule"
                     v-bind:placeholder="$t('$APP.CLIENT_NAME')"
                     name="name"
                     type="text"
                     class="w-full mt-1 p-3 text-xl border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"/>
              <ErrorMessage class="text-gray-700 dark:text-gray-300 font-bold" name="name" />
            </div>

            <div class="mb-4">
              <label for="email" class="block text-xl text-gray-700 dark:text-gray-300">{{ $t('$APP.EMAIL') }} <sup class="text-gray-700 dark:text-gray-300 font-bold">*</sup></label>
              <Field :rules="rules.emailRule"
                     v-bind:placeholder="$t('$APP.EMAIL')"
                     name="email"
                     type="email"
                     class="w-full mt-1 p-3 text-xl border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"/>
              <ErrorMessage class="text-gray-700 dark:text-gray-300 font-bold" name="email" />
            </div>

            <div class="flex space-x-4 mb-6">
              <div class="flex-1">
                <label for="phone" class="block text-xl text-gray-700 dark:text-gray-300">{{ $t('$APP.PHONE') }} <sup class="text-gray-700 dark:text-gray-300 font-bold">*</sup></label>
                <Field :rules="rules.phoneRule"
                       placeholder="380xxxxxxxxx"
                       name="phone"
                       type="tel"
                       v-maska="'380#########'"
                       class="w-full mt-1 p-3 text-xl border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"/>
                <ErrorMessage class="text-gray-700 dark:text-gray-300 font-bold" name="phone" />
              </div>
            </div>

            <div v-if="isPromoFieldVisible" class="mb-4">
              <label for="promo_code" class="block text-xl text-gray-700 dark:text-gray-300">{{ $t('$APP.PROMO_CODE') }}</label>
              <input
                  id="promo_code"
                  v-model="promoCode"
                  :placeholder="$t('$APP.PROMO_CODE_PLACEHOLDER')"
                  type="text"
                  autocomplete="off"
                  class="w-full mt-1 p-3 text-xl border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  @blur="handlePromoBlur"
              />

              <p v-if="promoStatus === 'checking'" class="mt-2 text-sm font-medium text-gray-600 dark:text-gray-300">
                {{ $t('$APP.PROMO_CODE_CHECKING') }}
              </p>
              <p v-else-if="promoStatus === 'invalid'" class="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                {{ promoError || $t('$APP.PROMO_CODE_INVALID') }}
              </p>
              <p v-else-if="promoStatus === 'error'" class="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                {{ promoError || $t('$APP.PROMO_CODE_CHECK_ERROR') }}
              </p>
              <div
                  v-else-if="promoStatus === 'valid'"
                  class="mt-3 rounded-lg border border-gray-300 bg-gray-100 p-3 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              >
                <p class="font-semibold">{{ $t('$APP.PROMO_CODE_VALID') }}</p>
                <p>{{ $t('$APP.DISCOUNT_PERCENT') }}: {{ promoDiscountPercent }}%</p>
                <p>{{ $t('$APP.TOTAL_WITH_DISCOUNT') }}: {{ paymentTotal }} {{ event.currency }}</p>
              </div>
            </div>

            <div class="mb-4">
              <div class="flex items-center mb-2">
                <Field
                    name="terms"
                    type="checkbox"
                    class="mr-2"
                    :rules="rules.termsRules"
                    :value="true"
                    v-model="rulesAccept"
                />
                <label for="terms" class="text-gray-700" v-if="gtmId == 'GTM-KS5P8FQ'">
                  Я приймаю <a :href="`/rules/azp`" class="text-black dark:text-white underline underline-offset-4" target="_blank">договір публічної оферти</a> та <a :href="`/rules/${$i18n.locale}`" class="text-black dark:text-white underline underline-offset-4" target="_blank">{{ $t('$APP.RULES1') }}</a>
                </label>
                <label for="terms" class="text-gray-700" v-else>
                  {{ $t('$APP.ME_ACCEPT') }} <a :href="`/rules/${$i18n.locale}`" class="text-black dark:text-white underline underline-offset-4" target="_blank">{{ $t('$APP.RULES') }}</a>
                </label>
              </div>
              <ErrorMessage class="text-gray-700 dark:text-gray-300 font-bold" name="terms"/>
            </div>

            <div class="flex justify-between">
              <button
                  :style="{ opacity: isPaymentLoader ? '0.5' : '1' }"
                  :disabled="isPaymentLoader"
                  type="submit"
                  class="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 px-6 mt-5 rounded-lg flex items-center justify-center gap-2"
              >
                <span>
                  {{ $t('$APP.PAYMENT') }}: {{ paymentTotal }} {{ event.currency }} ({{ currentExpired }})
                </span>
                <div v-if="gtmId == 'GTM-KS5P8FQ'" class="flex items-center gap-2">
                  <img src="@/public/master.png" class="h-5">
                  <img src="@/public/visa.png" class="h-5">
                </div>
              </button>

            </div>
          </Form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted, ref, watch} from "vue";
import {useClientAuthStore} from "~/store/client_auth";
import {useEventStore} from "~/store/event";
import {useCartStore} from "~/store/cart";
import { Form, Field } from 'vee-validate';
import * as yup from "yup";
import {useOrderStore} from "~/store/order";
import {useThemeStore} from "~/store/theme";
import OrderFormSkeleton from "~/components/skeleton/OrderFormSkeleton.vue";
import { vMaska } from "maska/vue"
import NotFound from "~/components/helpers/404.vue"

definePageMeta({
  layout: 'event'
});

const store = useClientAuthStore();
const eventStore = useEventStore();
const cartStore = useCartStore();
const orderStore = useOrderStore();
const route = useRoute();
const themeStore = useThemeStore();
const translate = useI18n();

const { setLocale } = useI18n();

const rulesAccept = ref(false);
const currentExpired = ref();
const isPaymentLoader = ref(false);
const promoCode = ref('');
const promoStatus = ref<'idle' | 'checking' | 'valid' | 'invalid' | 'error'>('idle');
const promoError = ref('');
const promoDiscountPercent = ref(0);
const validatedPromoCode = ref('');
let expiredInterval: ReturnType<typeof setInterval> | null = null;

const eventReference = computed(() => String(route.params.reference || ''));
const clientToken = computed(() => store.getToken(eventReference.value));

const event = computed(() => {
  return eventStore.getOne();
});

const isPromoFieldVisible = computed(() => Boolean(event.value?.is_promo_field_show));
const cartTotal = computed(() => Number(cartStore.getTotalSum() || 0));
const discountAmount = computed(() => {
  if (promoStatus.value !== 'valid') {
    return 0;
  }

  return Math.round((cartTotal.value * promoDiscountPercent.value) / 100);
});
const paymentTotal = computed(() => {
  return Math.max(0, cartTotal.value - discountAmount.value);
});

const gtmId = eventStore.getGtmId();

function getNormalizedPromoCode() {
  return promoCode.value.trim();
}

function resetPromoState() {
  promoStatus.value = 'idle';
  promoError.value = '';
  promoDiscountPercent.value = 0;
  validatedPromoCode.value = '';
}

async function validatePromoCode() {
  if (!isPromoFieldVisible.value) {
    resetPromoState();
    return true;
  }

  const normalizedPromoCode = getNormalizedPromoCode();

  if (!normalizedPromoCode) {
    resetPromoState();
    return true;
  }

  promoStatus.value = 'checking';
  promoError.value = '';

  try {
    const data = await orderStore.checkPromoCode({
      event_reference: eventReference.value,
      client_token: clientToken.value,
      promo_code: normalizedPromoCode,
    });

    if (data?.success) {
      promoStatus.value = 'valid';
      promoDiscountPercent.value = Number(data.discount_percent || 0);
      validatedPromoCode.value = normalizedPromoCode;
      return true;
    }

    promoStatus.value = 'invalid';
    promoError.value = translate.t('$APP.PROMO_CODE_INVALID');
    promoDiscountPercent.value = 0;
    validatedPromoCode.value = '';
    return false;
  } catch (error) {
    promoStatus.value = 'error';
    promoError.value = translate.t('$APP.PROMO_CODE_CHECK_ERROR');
    promoDiscountPercent.value = 0;
    validatedPromoCode.value = '';
    return false;
  }
}

async function handlePromoBlur() {
  await validatePromoCode();
}

watch(promoCode, (nextValue) => {
  if (nextValue.trim() === validatedPromoCode.value) {
    return;
  }

  promoStatus.value = 'idle';
  promoError.value = '';
  promoDiscountPercent.value = 0;
  validatedPromoCode.value = '';
});

watch(isPromoFieldVisible, (isVisible) => {
  if (isVisible) {
    return;
  }

  promoCode.value = '';
  resetPromoState();
});

const onSubmit = async (e: any) => {
  if (isPaymentLoader.value) {
    return;
  }

  isPaymentLoader.value = true;

  try {
    const normalizedPromoCode = isPromoFieldVisible.value ? getNormalizedPromoCode() : '';

    if (normalizedPromoCode) {
      const isPromoValid = await validatePromoCode();

      if (!isPromoValid) {
        return;
      }
    } else {
      resetPromoState();
    }

    const params = {
      name: e.name,
      email: e.email,
      phone: e.phone,
      client_token: clientToken.value,
      event_reference: eventReference.value,
      promo_code: normalizedPromoCode || null,
    }

    const response = await orderStore.createOrder(params);
    const data = response.data;

    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'ecommerce': null });

      const cartItems = cartStore.getCartItems();

      window.dataLayer.push({
        'event': 'purchase',
        'ecommerce': {
          'transaction_id': data.transaction_id || Math.random().toString(36).substring(2, 15),
          'value': paymentTotal.value,
          'currency': 'UAH',
          'items': cartItems.map(item => ({
            'item_name': item.title,
            'item_id': item.reference,
            'price': item.price,
            'item_category': 'Тариф',
            'quantity': item.quantity,
          }))
        }
      });
    }

    window.location.href = data.payment_link;
  } catch (error) {
    console.error(error);
  } finally {
    isPaymentLoader.value = false;
  }
}

const rules = {
  titleRule: yup.string()
      .required(
      translate.t('$APP.FIELD_REQUIRED')
      )
      .max(80, translate.t('$APP.MAX_SYMBOLS')),
  emailRule: yup.string()
      .email(translate.t('$APP.NEED_EMAIL'))
      .required(translate.t('$APP.FIELD_REQUIRED'))
      .max(80, translate.t('$APP.SYMBOL_LIMIT_REACH')),
  phoneRule: yup.string()
      .required(translate.t('$APP.FIELD_REQUIRED'))
      .max(18, translate.t('$APP.SYMBOL_LIMIT_REACH')),
  termsRules: yup
      .boolean()
      .oneOf([true],translate.t('$APP.NEED_ACCEPT_RULES')),
};

onMounted(async () => {

  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'ecommerce': null });

    const cartItems = cartStore.getCartItems();

    window.dataLayer.push({
      'event': 'begin_checkout',
      'ecommerce': {
        'items': cartItems.map(tariff => ({
          'item_name': tariff.title,
          'item_id': tariff.reference,
          'price': tariff.price,
          'item_category': 'Тариф',
          'quantity': tariff.quantity,
        }))
      }
    });
  }

  await themeStore.findOne({
    eventReference: eventReference.value,
  });

  setLocale(themeStore.getLanguage());

  await eventStore.findOne({
    clientToken: clientToken.value,
    eventReference: eventReference.value,
  });

  await cartStore.requestCurrentCart({
    client_token: clientToken.value,
    event_reference: eventReference.value,
  });

  expiredInterval = setInterval(() => {
    const cartExpiredTime = cartStore.getExpiredAt();

    const currentTime = Date.now();
    const timeLeft = cartExpiredTime * 1000 - currentTime;

    if (cartStore.getTotalSum() > 0 && timeLeft <= 0) {

      const params = {
        clientToken: clientToken.value,
        eventReference: eventReference.value,
      }

      cartStore.syncExpiredCart(params);
    }

    if (timeLeft <= 0) {
      currentExpired.value = "--:--";
    } else {
      const minutes = Math.floor(timeLeft / 1000 / 60);
      const seconds = Math.floor((timeLeft / 1000) % 60);

      currentExpired.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
  }, 1000);
});

onBeforeUnmount(() => {
  if (expiredInterval) {
    clearInterval(expiredInterval);
  }
});

</script>
