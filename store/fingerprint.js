import { ref } from "vue";
import { defineStore } from 'pinia';
import axios from "axios";

export const useFingerPrintStore = defineStore('fingerprint', () => {
    const auth_token = ref(null);

    function getFingerprint() {
        return localStorage.getItem(`fingerprint`) ?? auth_token.value;
    }

    function setFingerprint(fingerprint) {
        auth_token.value = fingerprint;
        localStorage.setItem(`fingerprint`, fingerprint);
    }

    return { getFingerprint, setFingerprint};
});
