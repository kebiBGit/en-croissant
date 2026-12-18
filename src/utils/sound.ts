import { convertFileSrc } from "@tauri-apps/api/core";
import { resolveResource } from "@tauri-apps/api/path";
import { platform } from "@tauri-apps/plugin-os";
import { getDefaultStore } from "jotai";
import { commands } from "@/bindings/generated";
import { soundCollectionAtom, soundVolumeAtom } from "@/state/atoms";

const POOL_SIZE = 5;
const audioPool = Array.from({ length: POOL_SIZE }, () => new Audio());
let poolIndex = 0;

let soundServerPort: number | null = null;
const soundUrlCache = new Map<string, string[]>();

function isLinux(): boolean {
    try {
        return platform() === "linux";
    } catch {
        return false;
    }
}

let lastTime = 0;
<<<<<<< HEAD
// returns the sound type based on moves i.e. check, capture, castles and checkmate
=======
type SoundType = "Move" | "Capture" | "Check" | "Castles" | "Checkmate";

>>>>>>> master
export function getSoundType(
    capture: boolean,
    check: boolean,
    castles = false,
    checkmate = false,
<<<<<<< HEAD
): string {
=======
): SoundType {
>>>>>>> master
    if (checkmate) {
        return "Checkmate";
    }
    if (castles) {
        return "Castles";
    }
    if (check) {
        return "Check";
    }
    if (capture) {
        return "Capture";
    }
    return "Move";
}
<<<<<<< HEAD
=======

export function getSoundTypes(type: SoundType, capture = false): SoundType[] {
    const fallback = capture ? "Capture" : "Move";
    switch (type) {
        case "Checkmate":
            return ["Checkmate", "Check", fallback];
        case "Check":
            return ["Check", fallback];
        case "Castles":
            return [type, "Move"];
        default:
            return [type];
    }
}
>>>>>>> master

async function getSoundServerPort(): Promise<number> {
    if (soundServerPort !== null) {
        return soundServerPort;
    }
    const result = await commands.getSoundServerPort();
    if (result.status === "ok") {
        soundServerPort = result.data;
        return soundServerPort;
    }
    throw new Error("Failed to get sound server port");
}

export function playSound(capture: boolean, check: boolean, castles = false, checkmate = false) {
    // only play at most 1 sound every 75ms
    const now = Date.now();
    if (now - lastTime < 75) {
        return;
    }
    lastTime = now;

    const store = getDefaultStore();
    const collection = store.get(soundCollectionAtom);
    const volume = store.get(soundVolumeAtom);

    const type = getSoundType(capture, check, castles, checkmate);
<<<<<<< HEAD
    const fallbackType = type === "Checkmate" ? "Check" : type === "Castles" ? "Move" : null;
=======
    const soundTypes = getSoundTypes(type, capture);
>>>>>>> master

    const cacheKey = `${collection}/${soundTypes.join("/")}`;

    const playWithUrls = (urls: string[]) => {
        const [url, ...fallbackUrls] = urls;
        if (!url) {
            console.error(`No sound resources available for ${collection}/${type}`);
            return;
        }

<<<<<<< HEAD
    const playWithUrl = (url: string, fallbackUrl?: string) => {
=======
>>>>>>> master
        const player = audioPool[poolIndex];
        poolIndex = (poolIndex + 1) % POOL_SIZE;

        player.src = url;
        player.volume = volume;
        player.play().catch((error) => {
<<<<<<< HEAD
            if (fallbackUrl) {
                playWithUrl(fallbackUrl);
=======
            if (fallbackUrls.length > 0) {
                playWithUrls(fallbackUrls);
>>>>>>> master
            } else {
                console.error("Audio playback error:", error);
            }
        });
    };

    if (isLinux()) {
        getSoundServerPort()
            .then((port) => {
<<<<<<< HEAD
                const url = `http://127.0.0.1:${port}/${collection}/${type}.mp3`;
                const fallbackUrl = fallbackType
                    ? `http://127.0.0.1:${port}/${collection}/${fallbackType}.mp3`
                    : undefined;
                playWithUrl(url, fallbackUrl);
=======
                const urls = soundTypes.map(
                    (soundType) => `http://127.0.0.1:${port}/${collection}/${soundType}.mp3`,
                );
                playWithUrls(urls);
>>>>>>> master
            })
            .catch((error) => {
                console.error("Failed to load sound server:", error);
            });
    } else {
<<<<<<< HEAD
        const path = `sound/${collection}/${type}.mp3`;
        const fallbackPath = fallbackType ? `sound/${collection}/${fallbackType}.mp3` : undefined;

=======
>>>>>>> master
        if (soundUrlCache.has(cacheKey)) {
            playWithUrls(soundUrlCache.get(cacheKey)!);
            return;
        }

<<<<<<< HEAD
                if (fallbackPath) {
                    resolveResource(fallbackPath)
                        .then((fallbackFilePath) =>
                            playWithUrl(assetUrl, convertFileSrc(fallbackFilePath)),
                        )
                        .catch(() => playWithUrl(assetUrl));
                } else {
                    playWithUrl(assetUrl);
                }
            })
            .catch((error) => {
                if (fallbackPath) {
                    resolveResource(fallbackPath)
                        .then((filePath) => playWithUrl(convertFileSrc(filePath)))
                        .catch((error) =>
                            console.error("Failed to resolve sound resource:", error),
                        );
                } else {
                    console.error("Failed to resolve sound resource:", error);
                }
            });
=======
        const resolveSoundUrls = async () => {
            const urls: string[] = [];
            let lastError: unknown;

            for (const soundType of soundTypes) {
                try {
                    const filePath = await resolveResource(`sound/${collection}/${soundType}.mp3`);
                    urls.push(convertFileSrc(filePath));
                } catch (error) {
                    lastError = error;
                }
            }

            if (urls.length === 0) {
                console.error("Failed to resolve sound resources:", lastError);
                return;
            }

            soundUrlCache.set(cacheKey, urls);
            playWithUrls(urls);
        };
        void resolveSoundUrls();
>>>>>>> master
    }
}
