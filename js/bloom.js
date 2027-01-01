// Bloom filter state, shared by the demo page and the console
const Bloom = (() => {
    const SIZE = 64;
    const HASHES = 3;
    const bits = new Array(SIZE).fill(false);
    const added = new Set();
    let probe = [];
    let message = "The filter is empty. Add a word, then check another.";

    // FNV-1a with a different seed for each hash function
    function hash(word, seed) {
        let h = 2166136261 ^ seed;
        for (let i = 0; i < word.length; i++)
            h = Math.imul(h ^ word.charCodeAt(i), 16777619);

        return (h >>> 0) % SIZE;
    }

    function run(action, raw) {
        const word = raw.trim().toLowerCase();
        if (!word)
            return "Type a word first.";

        probe = [];
        for (let s = 0; s < HASHES; s++)
            probe.push(hash(word, s * 7919));


        let text;
        if (action === "add") {
            added.add(word);
            probe.forEach((p) => {
                bits[p] = true;
            });
            text = `Added "${word}".`;
        } else if (!probe.every((p) => bits[p]))
            text = `"${word}" is definitely not in the set.`;
        else if (added.has(word))
            text = `"${word}" is probably in the set, and you did add it.`;
        else
            text = `False positive. "${word}" was never added, but all its bits are set.`;

        const risk = Math.pow(bits.filter(Boolean).length / SIZE, HASHES) * 100;
        message = `${text} Bits ${probe.join(", ")}. False positive chance is now ${risk.toFixed(1)}%.`;
        return message;
    }

    return { run, view: () => ({ bits, probe, message }) };
})();
