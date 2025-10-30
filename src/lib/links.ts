const REPETITION = 10

const _links = [
    "https://www.tiktok.com/@didof.dev",
    "https://www.linkedin.com/in/didof/",
    "https://x.com/did0f",
    "https://github.com/didof",
    "https://www.youtube.com/@didof_dev",
    "https://didof.substack.com/"
];

export const links = Array.from({ length: REPETITION }, () => _links).flat();