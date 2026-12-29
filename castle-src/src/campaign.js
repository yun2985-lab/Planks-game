// One solo campaign. Store terrain and game state in the same transaction.
// A tab can disappear before its last IndexedDB transaction commits.
const key = 'castle-exit-1';
function readExit() {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        if (!data?.at) return;
        if (data.state) {
            const bytes = atob(data.state.a);
            data.state.a = Uint8Array.from(bytes, c => c.charCodeAt(0)).buffer;
        }
        return data;
    } catch { return null; }
}
function writeExit(row) {
    try {
        if (!row.state) return localStorage.setItem(key,JSON.stringify(row));
        const bytes = new Uint8Array(row.state.a);
        let raw = '';
        for (let i = 0; i < bytes.length; i += 16384)
            raw += String.fromCharCode(...bytes.subarray(i, i+16384));
        localStorage.setItem(key,JSON.stringify({...row,state:{j:row.state.j,a:btoa(raw)}}));
    } catch { /* The regular IndexedDB checkpoint is still available. */ }
}
export function campaign(render, fail) {
    let db, row, pending, failed = false;
    const open = indexedDB.open('sandcastle-solo', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('runs');
    open.onerror = open.onblocked = fail;
    open.onsuccess = () => {
        db = open.result;
        db.onversionchange = () => { db.close(); db = null; fail(); };
        const get = db.transaction('runs').objectStore('runs').get('solo');
        get.onerror = fail;
        get.onsuccess = () => {
            const exit = readExit();
            row = exit && exit.at > (get.result?.at ?? 0) ? exit : get.result;
            render(row?.state ? row : null);
            if (exit && row === exit) persist(row);
        };
    };
    function persist(next) {
        pending = next;
        if (!db) return fail();
        try {
            const tx = db.transaction('runs','readwrite');
            tx.onabort = () => { if (pending === next) { failed = true; fail(); } };
            tx.oncomplete = () => {
                if (pending !== next) return;
                pending = null;
                failed = false;
                render(next.state ? next : null);
            };
            tx.objectStore('runs').put(next,'solo');
        } catch { failed = true; fail(); }
    }
    return {
        get current() { return row?.state ? row : null; },
        commit(next) {
            row = {...next, at: Math.max(Date.now(), (row?.at ?? 0)+1)};
            if (!next) writeExit(row);
            persist(row);
        },
        flush() { if (pending || failed) writeExit(row); }
    };
}
