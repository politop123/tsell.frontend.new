import { ref } from "vue";

const showLoader = ref(true);

export function useGlobalLoader() {
    return {
        showLoader,
        hideLoader: () => (showLoader.value = false),
        showLoaderAgain: () => (showLoader.value = true),
    };
}
