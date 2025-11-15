
const UNLOCK_KEY = 'aiArchVizUnlocked_v1';
const USAGE_KEY_PREFIX = 'aiArchVizUsage_';
const UNLOCK_CODE = '086864';

const getTodayKey = (): string => {
    const today = new Date();
    return `${USAGE_KEY_PREFIX}${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
};

export const isUnlocked = (): boolean => {
    try {
        return localStorage.getItem(UNLOCK_KEY) === 'true';
    } catch {
        return false;
    }
};

export const attemptUnlock = (code: string): boolean => {
    if (code.trim() === UNLOCK_CODE) {
        try {
            localStorage.setItem(UNLOCK_KEY, 'true');
            return true;
        } catch {
            return false;
        }
    }
    return false;
};

export const getDailyUsage = (): number => {
    if (isUnlocked()) {
        return 0; // Unlocked users have no limit
    }
    try {
        const usage = localStorage.getItem(getTodayKey());
        return usage ? parseInt(usage, 10) : 0;
    } catch {
        return 1; // Assume limit reached if there's an error reading localStorage
    }
};

export const canGenerate = (): boolean => {
    if (isUnlocked()) {
        return true;
    }
    return getDailyUsage() < 1;
};

export const recordGeneration = (): void => {
    if (isUnlocked()) {
        return; // Don't track usage for unlocked users
    }
    try {
        const todayKey = getTodayKey();
        const currentUsage = getDailyUsage();
        localStorage.setItem(todayKey, (currentUsage + 1).toString());
    } catch (error) {
        console.error("Failed to record generation in localStorage:", error);
    }
};
