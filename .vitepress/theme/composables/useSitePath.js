import { computed } from 'vue';
import { useData, useRoute } from 'vitepress';

export function useSitePath() {
    const { site } = useData();
    const route = useRoute();

    return computed(() => {
        const base = site.value.base.replace(/\/$/, '');
        const path = route.path;
        if (base && path === base) return '/';
        return base && path.startsWith(`${base}/`) ? path.slice(base.length) : path;
    });
}
