/* @ts-self-types="./verticopolis_engine.d.ts" */

/**
 * One running simulation. Construct with `newGame`, `fromSave` or
 * `fromVctower`; drive it with the command methods; read it back with
 * `serialize` and the two hashed views.
 */
export class Engine {
    static __wrap(ptr) {
        const obj = Object.create(Engine.prototype);
        obj.__wbg_ptr = ptr;
        EngineFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        EngineFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_engine_free(ptr, 0);
    }
    /**
     * `addCar(id)`: JSON `{ ok, reason?, delta }`; the engine checks the car
     * limit and the balance and pays for the car itself. The id is typed
     * `number` but read raw (#923): anything but a whole JS number within
     * `Number.isSafeInteger` is refused with `INVALID_REQUEST`, never coerced.
     * @param {number} id
     * @returns {string}
     */
    addCar(id) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_addCar(this.__wbg_ptr, id);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `adjustRent(id, dir)`: the new rent, or null when nothing moved. Read
     * raw (#996): an id that is not a whole JS number within
     * `Number.isSafeInteger`, or a `dir` that is not exactly 1 or -1, is
     * refused with null.
     * @param {number} id
     * @param {number} dir
     * @returns {number | undefined}
     */
    adjustRent(id, dir) {
        const ret = wasm.engine_adjustRent(this.__wbg_ptr, id, dir);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * @returns {Float64Array}
     */
    adoptTdt() {
        const ret = wasm.engine_adoptTdt(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} owed
     * @param {number} dt_ms
     * @param {number} minutes_per_second
     * @param {boolean} steady_clock
     * @param {boolean} step
     * @returns {Float64Array}
     */
    advance(owed, dt_ms, minutes_per_second, steady_clock, step) {
        const ret = wasm.engine_advance(this.__wbg_ptr, owed, dt_ms, minutes_per_second, steady_clock, step);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {boolean} accept
     * @returns {Float64Array}
     */
    answerChoice(accept) {
        const ret = wasm.engine_answerChoice(this.__wbg_ptr, accept);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `applyRentBatch(kind, target, onlyDefaultPriced)` with the target as
     * JSON text (a number, `"default"` or `"noRate"`): the result counters
     * as JSON, or null when the batch does not apply: an unknown or unpriced
     * kind, a No Rate target off the ladder, or a target that is not
     * `"default"`, `"noRate"` or a finite number, as in TypeScript.
     * @param {string} kind
     * @param {string} target
     * @param {boolean} only_default_priced
     * @returns {string | undefined}
     */
    applyRentBatch(kind, target, only_default_priced) {
        const ptr0 = passStringToWasm0(target, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_applyRentBatch(this.__wbg_ptr, kind, ptr0, len0, only_default_priced);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    /**
     * `sim.autoBridge`.
     * @returns {boolean}
     */
    autoBridge() {
        const ret = wasm.engine_autoBridge(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The Auto-tune proposal for a shaft (`wasm_port_life.rs`): a keyed
     * object, read-only. `draft` is the dialog's working schedule in
     * `scheduleShaft`'s slots, or empty for none.
     * @param {number} id
     * @param {Float64Array} draft
     * @param {boolean} weekend_view
     * @returns {any}
     */
    autoTuneProposal(id, draft, weekend_view) {
        const ptr0 = passArrayF64ToWasm0(draft, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_autoTuneProposal(this.__wbg_ptr, id, ptr0, len0, weekend_view);
        return ret;
    }
    /**
     * `beginExtend(id)`: open an extend gesture on an elevator (#990), its
     * high-water mark starting at the shaft's span; any open gesture is
     * dropped first. False, with no gesture open, when `id` is not a whole
     * JS number or names no elevator. The id is read raw, as for `addCar`.
     * @param {number} id
     * @returns {boolean}
     */
    beginExtend(id) {
        const ret = wasm.engine_beginExtend(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * The bomb search while one runs, as JSON `{ deadline, sweeping,
     * searched, seq, lockdown }` (`sweeping` holds `{ floor, left, right }`
     * for each floor a guard is on, `searched` the floors already clear,
     * `lockdown` whether guards are still out so people and cars hold
     * still), or null. The bomb's hiding place stays out. A host reads it
     * when the frame's `bombSearchSeq` moves.
     * @returns {string | undefined}
     */
    bombSearch() {
        const ret = wasm.engine_bombSearch(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    bookExterminator() {
        const ret = wasm.engine_bookExterminator(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} kind
     * @param {number} floor
     * @param {number} x
     * @returns {Float64Array}
     */
    buildAt(kind, floor, x) {
        const ret = wasm.engine_buildAt(this.__wbg_ptr, kind, floor, x);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} kind
     * @param {number} x
     * @param {number} bottom
     * @param {number} top
     * @returns {Float64Array}
     */
    buildShaft(kind, x, bottom, top) {
        const ret = wasm.engine_buildShaft(this.__wbg_ptr, kind, x, bottom, top);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `buildSkyBridge(floor, x)` (Modern): lays the whole sky bridge a
     * click at the cell asks for, every missing tile of the gap between
     * two sky lobbies, or nothing, in look `look` (an index into the
     * catalog's `rules.skyBridge.looks`; the glass skywalk when omitted).
     * `[status, delta, tiles]`.
     * @param {number} floor
     * @param {number} x
     * @param {number} look
     * @returns {Float64Array}
     */
    buildSkyBridge(floor, x, look) {
        const ret = wasm.engine_buildSkyBridge(this.__wbg_ptr, floor, x, look);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `buildTransport(kind, x, bottom, top)`: JSON `{ ok, reason? }`. An
     * unknown kind is refused with "Unknown facility.".
     * @param {string} kind
     * @param {number} x
     * @param {number} bottom
     * @param {number} top
     * @returns {string}
     */
    buildTransport(kind, x, bottom, top) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.engine_buildTransport(this.__wbg_ptr, kind, x, bottom, top);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * `build(kind, floor, x)`: JSON `{ ok, reason? }`. An unknown kind is
     * refused with "Unknown facility.", as TypeScript's `build` does.
     * @param {string} kind
     * @param {number} floor
     * @param {number} x
     * @returns {string}
     */
    build(kind, floor, x) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.engine_build(this.__wbg_ptr, kind, floor, x);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * `callExterminator()`: JSON `{ ok, reason?, cost?, rooms? }`, the
     * TypeScript `ExterminatorResult`: `cost` and `rooms` ride on a booking
     * and on the "funds" refusal, the other refusals carry the reason alone.
     * @returns {string}
     */
    callExterminator() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_callExterminator(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `callFireRescue()`: the fire rescue offer, up again while a fire
     * burns. `[status, delta, cost]`.
     * @returns {Float64Array}
     */
    callFireRescue() {
        const ret = wasm.engine_callFireRescue(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `callInRansom()`: the ransom call the daily roll calls in, on the day
     * the host picks, answered with `answerChoice`. `[status, delta, cost]`.
     * @returns {Float64Array}
     */
    callInRansom() {
        const ret = wasm.engine_callInRansom(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `canBuild(kind, floor, x)`: JSON `{ ok, reason?, cost }`, the dry run
     * `build` makes first. When the placement fits, `cost` is its full
     * price: the facility (a lobby tile where there is no floor yet with
     * that floor), the floor tiles laid under a room, and the tiles
     * bridged to the tower when bridging is on; a "Not enough money."
     * refusal carries that same full price. Any other refusal (placement or
     * star gate) carries the reason `build` would give and the facility's
     * base price. An unknown kind answers the way TypeScript does, with
     * "Unknown facility." and a cost of 0.
     * @param {string} kind
     * @param {number} floor
     * @param {number} x
     * @returns {string}
     */
    canBuild(kind, floor, x) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_canBuild(this.__wbg_ptr, kind, floor, x);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} id
     * @param {boolean} add
     * @returns {Float64Array}
     */
    changeCars(id, add) {
        const ret = wasm.engine_changeCars(this.__wbg_ptr, id, add);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @param {number} tier
     * @param {number} screen
     * @returns {Float64Array}
     */
    changeFilm(id, tier, screen) {
        const ret = wasm.engine_changeFilm(this.__wbg_ptr, id, tier, screen);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {boolean} value
     * @returns {Float64Array}
     */
    chooseAutoBridge(value) {
        const ret = wasm.engine_chooseAutoBridge(this.__wbg_ptr, value);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @returns {boolean}
     */
    clearStops(id) {
        const ret = wasm.engine_clearStops(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * Changes whenever a completed trip contributes a commute sample.
     * @returns {number}
     */
    commuteStressRevision() {
        const ret = wasm.engine_commuteStressRevision(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * `crowd.commuteStressByFloor`: the per-origin-floor commute-stress
     * average as JSON `[[floor, seconds], ...]`, by floor. A save carries
     * it with the crowd; a save without one starts empty and fills as trips finish.
     * @returns {string}
     */
    commuteStress() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_commuteStress(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The ids of the transports behind one floor's congestion reading
     * (`Simulation::congestion_cause`), in the tower's transport order:
     * what the Traffic readout points at when the player taps it. Empty for
     * a floor with no reading and for one that is not a whole number. It
     * builds the reading, so it is a read for a tap, not a frame.
     * @param {number} floor
     * @returns {Float64Array}
     */
    congestionCause(floor) {
        const ret = wasm.engine_congestionCause(this.__wbg_ptr, floor);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    congestion() {
        const ret = wasm.engine_congestion(this.__wbg_ptr);
        return ret;
    }
    /**
     * `creative()`: whether this is a free-build tower.
     * @returns {boolean}
     */
    creative() {
        const ret = wasm.engine_creative(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {Float64Array}
     */
    crewCoverage() {
        const ret = wasm.engine_crewCoverage(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The crowd view's hash, as the lock records it.
     * @returns {string}
     */
    crowdDigest() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_crowdDigest(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The hashed crowd view (people, id source, rng), as canonical JSON.
     * @returns {string}
     */
    crowdView() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_crowdView(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} floor
     * @param {number} x
     * @param {boolean} bulldoze
     * @returns {Float64Array}
     */
    demolishTile(floor, x, bulldoze) {
        const ret = wasm.engine_demolishTile(this.__wbg_ptr, floor, x, bulldoze);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @param {boolean} bulldoze
     * @returns {Float64Array}
     */
    demolish(id, bulldoze) {
        const ret = wasm.engine_demolish(this.__wbg_ptr, id, bulldoze);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The facts behind the inspector's diagnostics for one unit, as JSON
     * text (`diagnostics::DiagnosticFacts`); TypeScript keeps the wording.
     * Undefined for an id that names no unit (a transport's, zero or a
     * negative one) and for a malformed one (fractional, not finite, past
     * the safe integers), read raw so it cannot wrap onto a real unit.
     * The read may fill the engine's caches, which sit outside the save; it
     * changes nothing in the game.
     * @param {number} id
     * @returns {string | undefined}
     */
    diagnosticFacts(id) {
        const ret = wasm.engine_diagnosticFacts(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    drainEvents() {
        const ret = wasm.engine_drainEvents(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The gameplay events emitted since the last drain, oldest first, as
     * JSON `[{ name, payload }]` (`src/gameplay/catalog.json`); the
     * buffer is empty afterwards.
     * @returns {string}
     */
    drainGameplayEvents() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_drainGameplayEvents(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    dropStops(id) {
        const ret = wasm.engine_dropStops(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The hourly elevator telemetry (`elevatorUtil`, `elevatorHourly`,
     * `elevatorOrigins`) as JSON; see `Simulation::telemetry_json`.
     * @returns {string}
     */
    elevatorTelemetry() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_elevatorTelemetry(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `emergencies()`: whether the daily roll can start a fire or call in a
     * bomb threat.
     * @returns {boolean}
     */
    emergencies() {
        const ret = wasm.engine_emergencies(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `sim.emit(text, kind)`: a log entry at the engine's clock.
     * @param {string} text
     * @param {string} kind
     */
    emit(text, kind) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.engine_emit(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * `endExtend()`: close the open extend gesture, if any.
     */
    endExtend() {
        wasm.engine_endExtend(this.__wbg_ptr);
    }
    /**
     * @returns {boolean}
     */
    evaluatedTower() {
        const ret = wasm.engine_evaluatedTower(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {number} i
     * @returns {string | undefined}
     */
    eventText(i) {
        const ret = wasm.engine_eventText(this.__wbg_ptr, i);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The tower as a binary `.vctower` file, stamped as `exportVctower`
     * stamps it; undefined, with the reason in `lastReason()`, on a refusal.
     * @param {string} app_version
     * @param {number} saved_at_ms
     * @returns {Uint8Array | undefined}
     */
    exportVctowerBytes(app_version, saved_at_ms) {
        const ptr0 = passStringToWasm0(app_version, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_exportVctowerBytes(this.__wbg_ptr, ptr0, len0, saved_at_ms);
        let v2;
        if (ret[0] !== 0) {
            v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    /**
     * @param {string} app_version
     * @param {number} saved_at_ms
     * @returns {string | undefined}
     */
    exportVctower(app_version, saved_at_ms) {
        const ptr0 = passStringToWasm0(app_version, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_exportVctower(this.__wbg_ptr, ptr0, len0, saved_at_ms);
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    expressStops(id) {
        const ret = wasm.engine_expressStops(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @param {boolean} up
     * @param {number} target_floor
     * @returns {Float64Array}
     */
    extendShaft(id, up, target_floor) {
        const ret = wasm.engine_extendShaft(this.__wbg_ptr, id, up, target_floor);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `extendTransport(id, end, targetFloor)`: JSON `{ ok, reason?, delta,
     * bottom, top, added }`, the floors billed past the high-water mark: the
     * open gesture's when `beginExtend` opened one on this shaft, the
     * shaft's span otherwise. Every argument is read raw (#923): an id or
     * floor that is not a whole JS number, or an `end` that is not exactly
     * `"up"` or `"down"`, is refused with `INVALID_REQUEST` and the shaft's
     * ends as they stand.
     * @param {number} id
     * @param {"up" | "down"} end
     * @param {number} target_floor
     * @returns {string}
     */
    extendTransport(id, end, target_floor) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_extendTransport(this.__wbg_ptr, id, end, target_floor);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Security's guards and the rescue helicopter answering a fire, as JSON
     * `{ floor, x, width, guards, helicopter, out, seq }` (`guards` in the
     * bomb search's guard shape, `right` the tile each fights from;
     * `helicopter` `{ called, arrive, sprayEnd, leave }` or null), or null
     * while nobody answers one. A host reads it when the frame's
     * `fireResponseSeq` moves.
     * @returns {string | undefined}
     */
    fireResponse() {
        const ret = wasm.engine_fireResponse(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The number of units on fire.
     * @returns {number}
     */
    fires() {
        const ret = wasm.engine_fires(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {Float64Array}
     */
    flipAutoBridge() {
        const ret = wasm.engine_flipAutoBridge(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The raw congestion ratio of one floor (0 for a floor with no reading
     * or one that is not a whole number): the value `hotspot` takes its peak
     * from.
     * @param {number} floor
     * @returns {number}
     */
    floorCongestion(floor) {
        const ret = wasm.engine_floorCongestion(this.__wbg_ptr, floor);
        return ret;
    }
    /**
     * Tooling only: whether `floor` carries a lobby.
     * @param {number} floor
     * @returns {boolean}
     */
    floorHasLobby(floor) {
        const ret = wasm.engine_floorHasLobby(this.__wbg_ptr, floor);
        return ret !== 0;
    }
    /**
     * `floorHeatmap(mode)`'s cells as JSON; a mode that is not one of the
     * four overlays is an error.
     * @param {string} mode
     * @returns {string}
     */
    floorHeatmap(mode) {
        let deferred3_0;
        let deferred3_1;
        try {
            const ptr0 = passStringToWasm0(mode, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.engine_floorHeatmap(this.__wbg_ptr, ptr0, len0);
            var ptr2 = ret[0];
            var len2 = ret[1];
            if (ret[3]) {
                ptr2 = 0; len2 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred3_0 = ptr2;
            deferred3_1 = len2;
            return getStringFromWasm0(ptr2, len2);
        } finally {
            wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
        }
    }
    /**
     * @param {number} seed
     * @param {number} mode
     * @param {number} calendar
     * @param {boolean} unbridged
     * @returns {Float64Array}
     */
    foundTower(seed, mode, calendar, unbridged) {
        const ret = wasm.engine_foundTower(this.__wbg_ptr, seed, mode, calendar, unbridged);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {boolean}
     */
    founder() {
        const ret = wasm.engine_founder(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The per-frame read model as one flat number array (see
     * `frame_view` for the layout): what the host reads every frame while
     * the engine runs the simulation.
     * @returns {Float64Array}
     */
    frameView() {
        const ret = wasm.engine_frameView(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `Simulation.deserialize(JSON.parse(text))`: a serialized game, migrated
     * and loaded, with a lone surrogate escape read as U+FFFD
     * (`load::parse_save_json`). Nothing else the import path does (the
     * founder mark) runs.
     * `markers`, when given, is JSON `{ lastHour, lastDay, lastQuarter,
     * lastMonth, extendGesture?, commuteStress? }`: the live engine's
     * boundary markers, open extend gesture `{ id, bottom, top }` (#990) and
     * commute-stress rows (#1083), which a save does not carry (a load
     * rebuilds the markers from the clock, a founded game keeps them unset
     * until the first boundary, and a load has no gesture and no averages),
     * so a shadow can start exactly where the live engine stands.
     * @param {string} text
     * @param {string | null} [markers]
     * @returns {Engine}
     */
    static fromSave(text, markers) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(markers) ? 0 : passStringToWasm0(markers, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.engine_fromSave(ptr0, len0, ptr1, len1);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Engine.__wrap(ret[0]);
    }
    /**
     * `fromVctower` for a file's bytes, which opens the binary `.vctower`
     * file (`VCTOWER2`) as well as the text one.
     * @param {Uint8Array} bytes
     * @param {string | null} [mode]
     * @returns {Engine}
     */
    static fromVctowerBytes(bytes, mode) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(mode) ? 0 : passStringToWasm0(mode, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.engine_fromVctowerBytes(ptr0, len0, ptr1, len1);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Engine.__wrap(ret[0]);
    }
    /**
     * The import path for a `.vctower` file: decode, migrate and load, then
     * mark a save from before 2.0 as a founder's tower. `mode`, when given,
     * overwrites the save's mode before loading, as a scenario start does.
     * @param {string} text
     * @param {string | null} [mode]
     * @returns {Engine}
     */
    static fromVctower(text, mode) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(mode) ? 0 : passStringToWasm0(mode, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.engine_fromVctower(ptr0, len0, ptr1, len1);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Engine.__wrap(ret[0]);
    }
    /**
     * How many gameplay events a full buffer has pushed out since this
     * engine was made (a host that drains every frame never sees one).
     * @returns {number}
     */
    gameplayEventsDropped() {
        const ret = wasm.engine_gameplayEventsDropped(this.__wbg_ptr);
        return ret;
    }
    /**
     * How many gameplay events wait for the next drain. A host reads it
     * before draining, so a batch whose text it cannot read is counted as
     * lost (the drain empties the buffer either way).
     * @returns {number}
     */
    gameplayEventsPending() {
        const ret = wasm.engine_gameplayEventsPending(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    generation() {
        const ret = wasm.engine_generation(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} mode
     * @returns {Float64Array}
     */
    heatCells(mode) {
        const ret = wasm.engine_heatCells(this.__wbg_ptr, mode);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Tooling only: the highest floor anything stands on.
     * @returns {number}
     */
    highestFloor() {
        const ret = wasm.engine_highestFloor(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Float64Array}
     */
    hotspot() {
        const ret = wasm.engine_hotspot(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `housekeepingCoverage()`, as JSON.
     * @returns {string}
     */
    housekeepingCoverage() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_housekeepingCoverage(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `economy.housekeepingReport()`: yesterday's shift result as JSON
     * `{ cleaned, leftover }`, or nothing (`undefined`) before the first
     * morning checkout.
     * @returns {string | undefined}
     */
    housekeepingReport() {
        const ret = wasm.engine_housekeepingReport(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Tooling only: whether a shaft or a stair reaches `floor` from the
     * ground lobby.
     * @param {number} floor
     * @returns {boolean}
     */
    isFloorServed(floor) {
        const ret = wasm.engine_isFloorServed(this.__wbg_ptr, floor);
        return ret !== 0;
    }
    /**
     * @param {number} id
     * @param {string} text
     * @returns {Float64Array}
     */
    labelUnit(id, text) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_labelUnit(this.__wbg_ptr, id, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * @returns {string | undefined}
     */
    lastReason() {
        const ret = wasm.engine_lastReason(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The closed code of the last refused tower file read or write, one of
     * `too_large`, `not_tower`, `damaged`, `newer_version`, `not_save`,
     * `unreadable`, `modern` or `refused`; undefined when the last one
     * worked. Only the file members set or clear it. Unlike `lastReason()`
     * it never quotes the file, so a host may send it as analytics (#2075).
     * @returns {string | undefined}
     */
    lastRefusalCode() {
        const ret = wasm.engine_lastRefusalCode(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {string} text
     * @returns {Float64Array}
     */
    loadSave(text) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_loadSave(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * @param {Uint8Array} bytes
     * @param {string} filename
     * @returns {Float64Array}
     */
    loadTdt(bytes, filename) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(filename, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.engine_loadTdt(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        var v3 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v3;
    }
    /**
     * `loadVctower` for a file's bytes: a binary file (`VCTOWER2`) is read as
     * it is, any other as its UTF-8 text.
     * @param {Uint8Array} bytes
     * @returns {Float64Array}
     */
    loadVctowerBytes(bytes) {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_loadVctowerBytes(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * @param {string} text
     * @returns {Float64Array}
     */
    loadVctower(text) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_loadVctower(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * `lobbyHeights()` (#308, #2068): every lobby hall taller than one
     * story, as flat `[floor, x0, x1, height, ...]` quads by floor and then
     * column, `x1` being the hall's last column. Neighboring halls of
     * different heights are separate quads; a one-story hall is in none.
     * Empty when no lobby is tall.
     * @returns {Float64Array}
     */
    lobbyHeights() {
        const ret = wasm.engine_lobbyHeights(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `lobbyRise(floor, x)` (#308, #2068): how many stories a lobby tile
     * laid at `(floor, x)` now rises, from the height set by
     * `setLobbyHeight` and the lobby already there: in Modern the hall it
     * is laid against, in Classic the floor's. What `quoteBuild` prices a
     * lobby tile at. 1 when either argument is not a whole number.
     * @param {number} floor
     * @param {number} x
     * @returns {number}
     */
    lobbyRise(floor, x) {
        const ret = wasm.engine_lobbyRise(this.__wbg_ptr, floor, x);
        return ret;
    }
    /**
     * @param {number} seq
     * @returns {Float64Array}
     */
    logAfter(seq) {
        const ret = wasm.engine_logAfter(this.__wbg_ptr, seq);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {string} text
     * @param {number} kind
     * @returns {Float64Array}
     */
    logLine(text, kind) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_logLine(this.__wbg_ptr, ptr0, len0, kind);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * The log entries emitted after `seq` (the `logSeq` the host last saw),
     * oldest first, as JSON `[{ seq, minute, text, kind }]`. The engine keeps
     * a ring of the last entries, so a host that falls further behind than
     * the ring gets the ring.
     * @param {number} seq
     * @returns {string}
     */
    logSince(seq) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_logSince(this.__wbg_ptr, seq);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} seq
     * @returns {string | undefined}
     */
    logText(seq) {
        const ret = wasm.engine_logText(this.__wbg_ptr, seq);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The loop's pass memos as `[lastHour, lastDay, lastMonth, lastQuarter]`,
     * the counterpart of `seedLoopMemos`. Tooling only: the gallery's handoff
     * carries a hosted tower's owed passes across the load that restarts it.
     * @returns {Float64Array}
     */
    loopMemos() {
        const ret = wasm.engine_loopMemos(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @param {number} floor
     * @param {boolean} stop
     * @returns {Float64Array}
     */
    markStop(id, floor, stop) {
        const ret = wasm.engine_markStop(this.__wbg_ptr, id, floor, stop);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {string}
     */
    mode() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_mode(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    money() {
        const ret = wasm.engine_money(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {string | null} [text]
     * @returns {Float64Array}
     */
    nameTower(text) {
        var ptr0 = isLikeNone(text) ? 0 : passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_nameTower(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * `Simulation.newGame(seed, mode, modernCalendar, startUnbridged)`; the
     * calendar defaults to the real-world one and the tower starts bridged,
     * as the TypeScript defaults do.
     * @param {number} seed
     * @param {string} mode
     * @param {string | null} [modern_calendar]
     * @param {boolean | null} [start_unbridged]
     * @returns {Engine}
     */
    static newGame(seed, mode, modern_calendar, start_unbridged) {
        const ptr0 = passStringToWasm0(mode, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(modern_calendar) ? 0 : passStringToWasm0(modern_calendar, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.engine_newGame(seed, ptr0, len0, ptr1, len1, isLikeNone(start_unbridged) ? 0xFFFFFF : start_unbridged ? 1 : 0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Engine.__wrap(ret[0]);
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    noRate(id) {
        const ret = wasm.engine_noRate(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The five onboarding facts as JSON.
     * @returns {string}
     */
    onboardingFacts() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_onboardingFacts(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    onboarding() {
        const ret = wasm.engine_onboarding(this.__wbg_ptr);
        return ret;
    }
    /**
     * `paintBrush(kind, floor, tiles)` with the tiles as JSON text: JSON
     * `{ placed, reason? }`, the floor and lobby brush (`brush.rs`) in one
     * call. Every argument is read raw, so a malformed brush is refused
     * with "That request is not valid." as TypeScript refuses it.
     * @param {string} kind
     * @param {number} floor
     * @param {string} tiles
     * @returns {string}
     */
    paintBrush(kind, floor, tiles) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_paintBrush(this.__wbg_ptr, kind, floor, tiles);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} kind
     * @param {number} floor
     * @param {Float64Array} tiles
     * @returns {Float64Array}
     */
    paintTiles(kind, floor, tiles) {
        const ptr0 = passArrayF64ToWasm0(tiles, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_paintTiles(this.__wbg_ptr, kind, floor, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * @returns {Float64Array}
     */
    parkingSet() {
        const ret = wasm.engine_parkingSet(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} spots
     * @returns {number}
     */
    parkingUsage(spots) {
        const ret = wasm.engine_parkingUsage(this.__wbg_ptr, spots);
        return ret;
    }
    /**
     * `peakCongestionHotspot()`: `{ ratio, floor }` as JSON.
     * @returns {string}
     */
    peakCongestionHotspot() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_peakCongestionHotspot(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The pending player choice as JSON `{ kind, cost, message }`, or null.
     * @returns {string | undefined}
     */
    pendingChoice() {
        const ret = wasm.engine_pendingChoice(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Person `id`'s trip (#2092) as the layout's `personCard` record: why
     * they are out, where the leg they are on began and ends, their wait,
     * and whether they gave up waiting to set out (`gaveUp`, #2188: then
     * the leg runs from where they stand back to where the trip began).
     * Empty for an id that names nobody now. Read only while a card is open.
     * @param {number} id
     * @returns {Float64Array}
     */
    personCard(id) {
        const ret = wasm.engine_personCard(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `tower.placeTransportDryRun(kind, x, bottom, top)`: whether
     * `validateTransport` accepts the shaft, read the same way.
     * @param {string} kind
     * @param {number} x
     * @param {number} bottom
     * @param {number} top
     * @returns {boolean}
     */
    placeTransportDryRun(kind, x, bottom, top) {
        const ret = wasm.engine_placeTransportDryRun(this.__wbg_ptr, kind, x, bottom, top);
        return ret !== 0;
    }
    /**
     * @param {number} floor
     * @param {number} x
     * @returns {boolean}
     */
    positionReachable(floor, x) {
        const ret = wasm.engine_positionReachable(this.__wbg_ptr, floor, x);
        return ret !== 0;
    }
    /**
     * `previewRentBatch(kind, target, onlyDefaultPriced)` with the target as
     * JSON text, as for `applyRentBatch`: the counters that call would
     * report, as JSON, with nothing written; null where it would not apply.
     * A kind that is not a string is an unknown kind, and the flag is read
     * by JavaScript truthiness, as TypeScript's `opts.onlyDefaultPriced` is.
     * @param {string} kind
     * @param {string} target
     * @param {boolean} only_default_priced
     * @returns {string | undefined}
     */
    previewRentBatch(kind, target, only_default_priced) {
        const ptr0 = passStringToWasm0(target, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_previewRentBatch(this.__wbg_ptr, kind, ptr0, len0, only_default_priced);
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    /**
     * `priceUnit(u, target)`: the new price, or null when not repriceable.
     * @param {number} id
     * @param {number} target
     * @returns {number | undefined}
     */
    priceUnit(id, target) {
        const ret = wasm.engine_priceUnit(this.__wbg_ptr, id, target);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * The stretch of floor the waiting line at elevator `shaft` on `floor`
     * covers, `[from, to]` in tiles with `from <= to`: from the shaft face
     * it starts at to the rider standing farthest from it. Lines run beside the
     * shaft across any shaft next to it, so this tells a frontend which
     * riders stand in which line. Empty when nobody waits there, the shaft
     * is not an elevator or the floor is not a whole number. One pass over
     * the crowd, so it is a read for a tap, not a frame.
     * @param {number} shaft
     * @param {number} floor
     * @returns {Float64Array}
     */
    queueLine(shaft, floor) {
        const ret = wasm.engine_queueLine(this.__wbg_ptr, shaft, floor);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    queueView() {
        const ret = wasm.engine_queueView(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} kind
     * @param {number} floor
     * @param {number} x
     * @returns {Float64Array}
     */
    quoteBuild(kind, floor, x) {
        const ret = wasm.engine_quoteBuild(this.__wbg_ptr, kind, floor, x);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} kind
     * @param {number} target
     * @param {boolean} only_default
     * @returns {Float64Array}
     */
    quoteRentBatch(kind, target, only_default) {
        const ret = wasm.engine_quoteRentBatch(this.__wbg_ptr, kind, target, only_default);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} kind
     * @param {number} x
     * @param {number} bottom
     * @param {number} top
     * @returns {Float64Array}
     */
    quoteShaft(kind, x, bottom, top) {
        const ret = wasm.engine_quoteShaft(this.__wbg_ptr, kind, x, bottom, top);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `quoteSkyBridge(floor, x)` (Modern): `[ok, cost, from, to]`, the
     * tiles `from..to` a click would lay and their full price, for the
     * tool's ghost; a refusal's text is `lastReason()`.
     * @param {number} floor
     * @param {number} x
     * @returns {Float64Array}
     */
    quoteSkyBridge(floor, x) {
        const ret = wasm.engine_quoteSkyBridge(this.__wbg_ptr, floor, x);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {number}
     */
    recyclingCapacity() {
        const ret = wasm.engine_recyclingCapacity(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Float64Array}
     */
    recyclingCard() {
        const ret = wasm.engine_recyclingCard(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {boolean}
     */
    recyclingDemandMet() {
        const ret = wasm.engine_recyclingDemandMet(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    recyclingFill() {
        const ret = wasm.engine_recyclingFill(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Float64Array}
     */
    redo() {
        const ret = wasm.engine_redo(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `removeCar(id)`: JSON `{ ok, reason?, delta }` with the half-back refund.
     * The id is read raw, as for `addCar` (#923).
     * @param {number} id
     * @returns {string}
     */
    removeCar(id) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_removeCar(this.__wbg_ptr, id);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `removeFacility(id, method)`: the player's sell or bulldoze of a unit
     * or shaft by id, paying the refund. JSON `{ ok, reason?, delta }`. Read
     * raw (#923): an id that is not a whole JS number or a method that is not
     * exactly `"sell"` or `"bulldoze"` is refused with `INVALID_REQUEST`.
     * @param {number} id
     * @param {"sell" | "bulldoze"} method
     * @returns {string}
     */
    removeFacility(id, method) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_removeFacility(this.__wbg_ptr, id, method);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} kind
     * @param {number} target
     * @param {boolean} only_default
     * @returns {Float64Array}
     */
    rentBatch(kind, target, only_default) {
        const ret = wasm.engine_rentBatch(this.__wbg_ptr, kind, target, only_default);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `rerollSubtype(id)`: the new subtype, or null.
     * @param {number} id
     * @returns {string | undefined}
     */
    rerollSubtype(id) {
        const ret = wasm.engine_rerollSubtype(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    rerollUnit(id) {
        const ret = wasm.engine_rerollUnit(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `resolveChoice(accept ? "accept" : "decline")`.
     * @param {boolean} accept
     */
    resolveChoice(accept) {
        wasm.engine_resolveChoice(this.__wbg_ptr, accept);
    }
    /**
     * @param {string} text
     * @returns {Float64Array}
     */
    restore(text) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_restore(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * `restyleSkyBridge(floor, x, look)` (Modern): dresses the whole sky
     * bridge at the cell in look `look`, an index into the catalog's
     * `rules.skyBridge.looks`. Free. `[status, delta]`.
     * @param {number} floor
     * @param {number} x
     * @param {number} look
     * @returns {Float64Array}
     */
    restyleSkyBridge(floor, x, look) {
        const ret = wasm.engine_restyleSkyBridge(this.__wbg_ptr, floor, x, look);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Tooling only: the room covering a tile (structure excluded),
     * serialized as the save would, or null.
     * @param {number} floor
     * @param {number} x
     * @returns {string | undefined}
     */
    roomAt(floor, x) {
        const ret = wasm.engine_roomAt(this.__wbg_ptr, floor, x);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The Map's Eval and Pricing read (#343 S7): one `roomTier` row (`id`,
     * `floor`, `x`, `evalTier`, `rentTier`) for each room that carries an
     * evaluation or a rent level, in the view's room order, with codes from
     * the layout's `evalTiers` and `rentTiers`. One pass over the rooms, so
     * S8 reads it only on the triggers the Map SPEC lists (the Cost bullet of
     * its S7 section), and not more than once a frame.
     * @returns {Float64Array}
     */
    roomTiers() {
        const ret = wasm.engine_roomTiers(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `serialize()` stamped with `savedAt` and `appVersion` (appended as the
     * last two keys, as `JSON.stringify` writes them), as UTF-8 bytes: what
     * the game stores for a save, without a JavaScript string in between.
     * @param {string} app_version
     * @param {number} saved_at_ms
     * @returns {Uint8Array}
     */
    saveBytes(app_version, saved_at_ms) {
        const ptr0 = passStringToWasm0(app_version, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_saveBytes(this.__wbg_ptr, ptr0, len0, saved_at_ms);
        var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v2;
    }
    /**
     * What moved in the save since the last sync: `{ units, rest }` as JSON
     * text (the changed unit records, and every other top-level key).
     * `undefined` when units were added, removed or reordered, or no full
     * save was taken yet: the host then takes a full one.
     * @returns {string | undefined}
     */
    saveDelta() {
        const ret = wasm.engine_saveDelta(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The advice and staging facts for a shaft (`wasm_port_life.rs`): a
     * keyed object, read-only. `draft` is the dialog's working schedule in
     * `scheduleShaft`'s slots, or empty for none.
     * @param {number} id
     * @param {Float64Array} draft
     * @param {boolean} weekend_view
     * @returns {any}
     */
    scheduleFacts(id, draft, weekend_view) {
        const ptr0 = passArrayF64ToWasm0(draft, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_scheduleFacts(this.__wbg_ptr, id, ptr0, len0, weekend_view);
        return ret;
    }
    /**
     * The rows and homes a named preset (`rush`, `balanced`, `feeder` or
     * `stage-up-tower`) sets for a shaft (`wasm_port_life.rs`): a keyed
     * object, read-only.
     * @param {number} id
     * @param {string} preset
     * @returns {any}
     */
    schedulePreset(id, preset) {
        const ptr0 = passStringToWasm0(preset, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_schedulePreset(this.__wbg_ptr, id, ptr0, len0);
        return ret;
    }
    /**
     * @param {number} id
     * @param {Float64Array} slots
     * @returns {Float64Array}
     */
    scheduleShaft(id, slots) {
        const ptr0 = passArrayF64ToWasm0(slots, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_scheduleShaft(this.__wbg_ptr, id, ptr0, len0);
        var v2 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v2;
    }
    /**
     * `sellAt(floor, x)`: whether a facility went. Read raw (#996): a floor
     * or column that is not a whole JS number within `Number.isSafeInteger`
     * is refused with `false`, never coerced.
     * @param {number} floor
     * @param {number} x
     * @returns {boolean}
     */
    sellAt(floor, x) {
        const ret = wasm.engine_sellAt(this.__wbg_ptr, floor, x);
        return ret !== 0;
    }
    /**
     * `serialize()`, byte for byte, which also becomes the base the next
     * `saveDelta` is taken against (#1045, `crate::save_delta`).
     * @returns {string}
     */
    serializeForSync() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_serializeForSync(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `serialize()` as JSON text.
     * @returns {string}
     */
    serialize() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_serialize(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} id
     * @returns {any}
     */
    serviceDiagnostics(id) {
        const ret = wasm.engine_serviceDiagnostics(this.__wbg_ptr, id);
        return ret;
    }
    /**
     * `sim.autoBridge = value`, the direct write an undo restore makes.
     * @param {boolean} value
     */
    setAutoBridge(value) {
        wasm.engine_setAutoBridge(this.__wbg_ptr, value);
    }
    /**
     * @param {boolean} on
     */
    setBackdrop(on) {
        wasm.engine_setBackdrop(this.__wbg_ptr, on);
    }
    /**
     * @param {number} tile
     * @param {number} floor
     * @param {number} zoom
     * @returns {Float64Array}
     */
    setCamera(tile, floor, zoom) {
        const ret = wasm.engine_setCamera(this.__wbg_ptr, tile, floor, zoom);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `setCreative(on)`: turns free building on or off.
     * @param {boolean} on
     * @returns {Float64Array}
     */
    setCreative(on) {
        const ret = wasm.engine_setCreative(this.__wbg_ptr, on);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `setEmergencies(on)`: turns random fires and bomb threats on or off.
     * @param {boolean} on
     * @returns {Float64Array}
     */
    setEmergencies(on) {
        const ret = wasm.engine_setEmergencies(this.__wbg_ptr, on);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `setExpressStops(id)`: whether the id names a shaft, as TypeScript's
     * answers; a shaft's stops are rebuilt, an unknown id (or any id while a
     * bomb search locks edits) changes nothing.
     * @param {number} id
     * @returns {boolean}
     */
    setExpressStops(id) {
        const ret = wasm.engine_setExpressStops(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * `setFilmPolicy(id, policy)`: the policy stored, or null.
     * @param {number} id
     * @param {string} policy
     * @returns {string | undefined}
     */
    setFilmPolicy(id, policy) {
        const ptr0 = passStringToWasm0(policy, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_setFilmPolicy(this.__wbg_ptr, id, ptr0, len0);
        let v2;
        if (ret[0] !== 0) {
            v2 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v2;
    }
    /**
     * @param {number} id
     * @param {number} policy
     * @param {number} screen
     * @returns {Float64Array}
     */
    setFilm(id, policy, screen) {
        const ret = wasm.engine_setFilm(this.__wbg_ptr, id, policy, screen);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The editor's rename of a unit.
     * @param {number} id
     * @param {string} label
     * @returns {boolean}
     */
    setLabel(id, label) {
        const ptr0 = passStringToWasm0(label, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_setLabel(this.__wbg_ptr, id, ptr0, len0);
        return ret !== 0;
    }
    /**
     * `setLobbyHeight(height)` (#308): the height, 1 to 3 stories, that a
     * floor's first lobby tile rises to from now on, where the mode lets
     * that floor's lobby rise. Every later `buildAt`, `paintTiles` and
     * `quoteBuild` uses it; a floor that holds a lobby keeps its own
     * height. A height that is not a whole number counts as 1.
     * @param {number} height
     */
    setLobbyHeight(height) {
        wasm.engine_setLobbyHeight(this.__wbg_ptr, height);
    }
    /**
     * `setNoRate(id)`: whether the unit is now off the market. The id is
     * read raw (#996), as for `sellAt`.
     * @param {number} id
     * @returns {boolean}
     */
    setNoRate(id) {
        const ret = wasm.engine_setNoRate(this.__wbg_ptr, id);
        return ret !== 0;
    }
    /**
     * @param {number} floor_lo
     * @param {number} floor_hi
     * @param {number} x_lo
     * @param {number} x_hi
     */
    setPeopleWindow(floor_lo, floor_hi, x_lo, x_hi) {
        wasm.engine_setPeopleWindow(this.__wbg_ptr, floor_lo, floor_hi, x_lo, x_hi);
    }
    /**
     * @param {number} id
     * @param {number} target
     * @returns {Float64Array}
     */
    setRent(id, target) {
        const ret = wasm.engine_setRent(this.__wbg_ptr, id, target);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `Tower.setSchedule(id, schedule)` with the schedule as JSON text. The
     * id is read raw (#996): one that is not a whole JS number within
     * `Number.isSafeInteger` is refused with `false` before the text is read.
     * @param {number} id
     * @param {string} schedule
     * @returns {boolean}
     */
    setSchedule(id, schedule) {
        const ptr0 = passStringToWasm0(schedule, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_setSchedule(this.__wbg_ptr, id, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * `tower.setStop(id, floor, stop)`: whether the stop is set. Read raw
     * (#996): an id or floor that is not a whole JS number within
     * `Number.isSafeInteger`, or a `stop` that is not a JS boolean, is
     * refused with `false`.
     * @param {number} id
     * @param {number} floor
     * @param {boolean} stop
     * @returns {boolean}
     */
    setStop(id, floor, stop) {
        const ret = wasm.engine_setStop(this.__wbg_ptr, id, floor, stop);
        return ret !== 0;
    }
    /**
     * @param {number} id
     * @param {number} price
     * @returns {Float64Array}
     */
    setTicketPrice(id, price) {
        const ret = wasm.engine_setTicketPrice(this.__wbg_ptr, id, price);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `tower.towerName = name`; null clears it, as the host's `undefined`
     * leaves the key out of the save.
     * @param {string | null} [name]
     */
    setTowerName(name) {
        var ptr0 = isLikeNone(name) ? 0 : passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.engine_setTowerName(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * `sim.view = view`, the camera a save carries, as JSON text (null clears).
     * @param {string | null} [view]
     */
    setView(view) {
        var ptr0 = isLikeNone(view) ? 0 : passStringToWasm0(view, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        const ret = wasm.engine_setView(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    shaftCard(id) {
        const ret = wasm.engine_shaftCard(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    shaftSchedule(id) {
        const ret = wasm.engine_shaftSchedule(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * `skyBridgeLooks()`: every sky bridge as `[floor, from, to, look]`,
     * four numbers each, `from..to` its columns and `look` an index into the
     * catalog's `rules.skyBridge.looks`. Read once per layout change.
     * @returns {Float64Array}
     */
    skyBridgeLooks() {
        const ret = wasm.engine_skyBridgeLooks(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    startExtend(id) {
        const ret = wasm.engine_startExtend(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The state view's hash, as the lock records it.
     * @returns {string}
     */
    stateDigest() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_stateDigest(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The hashed state view: the saved game minus prose, as canonical JSON.
     * @returns {string}
     */
    stateView() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_stateView(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Everything the stats screen reads beyond `stats()`, as JSON.
     * @returns {string}
     */
    statsReport() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_statsReport(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {Float64Array}
     */
    statsSheet() {
        const ret = wasm.engine_statsSheet(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    statsStrip() {
        const ret = wasm.engine_statsStrip(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @param {number} dir
     * @returns {Float64Array}
     */
    stepRent(id, dir) {
        const ret = wasm.engine_stepRent(this.__wbg_ptr, id, dir);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    stopExtend() {
        const ret = wasm.engine_stopExtend(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * Tooling only: the kind of the structure tile (a floor or a lobby) at
     * a tile, or null.
     * @param {number} floor
     * @param {number} x
     * @returns {string | undefined}
     */
    structureKindAt(floor, x) {
        const ret = wasm.engine_structureKindAt(this.__wbg_ptr, floor, x);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {Float64Array}
     */
    tdtExport() {
        const ret = wasm.engine_tdtExport(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {Uint8Array | undefined}
     */
    tdtFile() {
        const ret = wasm.engine_tdtFile(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The file name a `.TDT` export of this tower downloads as: A to Z and
     * 0 to 9 from its name, upper-cased and cut to 8 characters, and
     * `TOWER1.TDT` for a name with none or a DOS device name (#1676).
     * @returns {string}
     */
    tdtFilename() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_tdtFilename(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {number} i
     * @returns {string | undefined}
     */
    tdtNote(i) {
        const ret = wasm.engine_tdtNote(this.__wbg_ptr, i);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {string | undefined}
     */
    tdtTowerName() {
        const ret = wasm.engine_tdtTowerName(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {number} dt_minutes
     */
    tick(dt_minutes) {
        wasm.engine_tick(this.__wbg_ptr, dt_minutes);
    }
    /**
     * `toggleAutoBridge()`: the preference after the flip.
     * @returns {boolean}
     */
    toggleAutoBridge() {
        const ret = wasm.engine_toggleAutoBridge(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The tower's name, or undefined when it has none (the save then leaves
     * the key out). Read on a new engine; `setTowerName` is how it changes.
     * @returns {string | undefined}
     */
    towerName() {
        const ret = wasm.engine_towerName(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {bigint}
     */
    towerSignature() {
        const ret = wasm.engine_towerSignature(this.__wbg_ptr);
        return BigInt.asUintN(64, ret);
    }
    /**
     * `stats()`: the HUD strip's counters, as JSON.
     * @returns {string}
     */
    towerStats() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_towerStats(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The shaft covering a tile, serialized as the save would, or null.
     * @param {number} floor
     * @param {number} x
     * @returns {string | undefined}
     */
    transportAt(floor, x) {
        const ret = wasm.engine_transportAt(this.__wbg_ptr, floor, x);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The transport inspector and editor card for shaft `id`, as JSON, or null.
     * @param {number} id
     * @returns {string | undefined}
     */
    transportDetail(id) {
        const ret = wasm.engine_transportDetail(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Tooling only: shaft `id` serialized as the save would, or null.
     * @param {number} id
     * @returns {string | undefined}
     */
    transportRecord(id) {
        const ret = wasm.engine_transportRecord(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {string} label
     */
    undoCapture(label) {
        const ptr0 = passStringToWasm0(label, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.engine_undoCapture(this.__wbg_ptr, ptr0, len0);
    }
    undoClear() {
        wasm.engine_undoClear(this.__wbg_ptr);
    }
    /**
     * @returns {boolean}
     */
    undoCommit() {
        const ret = wasm.engine_undoCommit(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {Float64Array}
     */
    undoDepths() {
        const ret = wasm.engine_undoDepths(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    undoDiscard() {
        wasm.engine_undoDiscard(this.__wbg_ptr);
    }
    /**
     * @returns {string | undefined}
     */
    undoNotice() {
        const ret = wasm.engine_undoNotice(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {string}
     */
    undoSignature() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_undoSignature(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {Float64Array}
     */
    undo() {
        const ret = wasm.engine_undo(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The unit covering a tile, serialized as the save would, or null.
     * @param {number} floor
     * @param {number} x
     * @returns {string | undefined}
     */
    unitAt(floor, x) {
        const ret = wasm.engine_unitAt(this.__wbg_ptr, floor, x);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    unitCard(id) {
        const ret = wasm.engine_unitCard(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The unit inspector and editor card for unit `id`, as JSON, or null.
     * @param {number} id
     * @returns {string | undefined}
     */
    unitDetail(id) {
        const ret = wasm.engine_unitDetail(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {number} id
     * @returns {Float64Array}
     */
    unitFacts(id) {
        const ret = wasm.engine_unitFacts(this.__wbg_ptr, id);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} id
     * @returns {string | undefined}
     */
    unitLabel(id) {
        const ret = wasm.engine_unitLabel(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {number} since
     * @returns {Float64Array}
     */
    unitMetaChanged(since) {
        const ret = wasm.engine_unitMetaChanged(this.__wbg_ptr, since);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @param {number} since
     * @returns {string}
     */
    unitMetaSince(since) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_unitMetaSince(this.__wbg_ptr, since);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Tooling only: unit `id` serialized as the save would, or null.
     * @param {number} id
     * @returns {string | undefined}
     */
    unitRecord(id) {
        const ret = wasm.engine_unitRecord(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {number} id
     * @returns {string | undefined}
     */
    unitSubtype(id) {
        const ret = wasm.engine_unitSubtype(this.__wbg_ptr, id);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * `tower.validateTransport(kind, x, bottom, top)`: JSON `{ ok, reason? }`,
     * nothing written. An unknown kind is refused with "Unknown facility."; a
     * coordinate that is not a whole JS number within `Number.isSafeInteger`
     * is refused with `INVALID_REQUEST`, never coerced (#923).
     * @param {string} kind
     * @param {number} x
     * @param {number} bottom
     * @param {number} top
     * @returns {string}
     */
    validateTransport(kind, x, bottom, top) {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_validateTransport(this.__wbg_ptr, kind, x, bottom, top);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {boolean} full
     * @returns {Float64Array}
     */
    viewFrame(full) {
        const ret = wasm.engine_viewFrame(this.__wbg_ptr, full);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * @returns {string}
     */
    viewLayout() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.engine_viewLayout(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {Float64Array}
     */
    viewStructure() {
        const ret = wasm.engine_viewStructure(this.__wbg_ptr);
        var v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        return v1;
    }
    /**
     * The camera the save carries, as JSON text, or undefined when there is
     * none. Read on a new engine; `setView` is how it changes.
     * @returns {string | undefined}
     */
    view() {
        const ret = wasm.engine_view(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * `walkwayTop(kind, x, bottom, top)` (#308, #2068): the top a
     * stairway or escalator at column `x` asked for from `bottom` to `top`
     * is built to. Out of a tall lobby a one-story flight climbs the whole
     * lobby (in Modern, the hall under the flight), so the build preview
     * draws the flight a click would place. `top` for any other kind or
     * span, or when an argument is not a whole number or a known kind.
     * @param {number} kind
     * @param {number} x
     * @param {number} bottom
     * @param {number} top
     * @returns {number}
     */
    walkwayTop(kind, x, bottom, top) {
        const ret = wasm.engine_walkwayTop(this.__wbg_ptr, kind, x, bottom, top);
        return ret;
    }
}
if (Symbol.dispose) Engine.prototype[Symbol.dispose] = Engine.prototype.free;

/**
 * Every price, size and build rule a frontend shows, resolved for `mode`
 * (`classic` or `modern`), as canonical JSON in the shape of the `Catalog`
 * type (declared in `src/catalog/catalogTypes.ts`, read through `readCatalog`
 * in `src/engineBinding/catalog.ts`; see `verticopolis_engine::catalog`). It needs
 * no running game.
 * @param {string} mode
 * @returns {string}
 */
export function catalog(mode) {
    let deferred3_0;
    let deferred3_1;
    try {
        const ptr0 = passStringToWasm0(mode, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.catalog(ptr0, len0);
        var ptr2 = ret[0];
        var len2 = ret[1];
        if (ret[3]) {
            ptr2 = 0; len2 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * `encodeVctower(saveJson, appVersion, savedAtMs)`: the `.vctower` file
 * text for a serialized game (what `serialize` returns), stamped the way
 * `SaveGame.export` stamps it (`load::stamp_save`). Text that is not JSON,
 * a save that is not a tower, a time no `Date` holds, a build name that
 * reads as before 2.0 (which would mark the tower as a founder's) and a
 * save whose JSON passes 32 MiB (more than a reader will hold) are
 * JavaScript errors. A lone surrogate escape reads as U+FFFD
 * (`load::parse_save_json`).
 * @param {string} save_json
 * @param {string} app_version
 * @param {number} saved_at_ms
 * @returns {string}
 */
export function encodeVctower(save_json, app_version, saved_at_ms) {
    let deferred4_0;
    let deferred4_1;
    try {
        const ptr0 = passStringToWasm0(save_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(app_version, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.encodeVctower(ptr0, len0, ptr1, len1, saved_at_ms);
        var ptr3 = ret[0];
        var len3 = ret[1];
        if (ret[3]) {
            ptr3 = 0; len3 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred4_0 = ptr3;
        deferred4_1 = len3;
        return getStringFromWasm0(ptr3, len3);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * Which engine this is and which contracts it speaks, as canonical JSON in
 * the shape of `verticopolis_engine::identity::identity`: the record's
 * schema, the crate's name and version, the save version it writes and the
 * oldest it loads, the frame layout version, the catalog version with each
 * mode's digest, and the conformance lock digest. It needs no running game
 * and holds no build hash: a hash of the sources cannot be compiled into
 * them, so the served package's `BUILD.json` records it.
 * @returns {string}
 */
export function engineIdentity() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.engineIdentity();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * `exportTdt(saveJson)`: the `.TDT` bytes for a serialized game (what
 * `serialize` returns). A tower the format cannot hold is a JavaScript error
 * with the player-readable message.
 * @param {string} save_json
 * @returns {Uint8Array}
 */
export function exportTdt(save_json) {
    const ptr0 = passStringToWasm0(save_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.exportTdt(ptr0, len0);
    if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
    }
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
}

/**
 * `importTdt(bytes, filename)`: a 1994 `.TDT` file as JSON text
 * `{ "save": <serialized game>, "warnings": [...] }`, where `save` is what
 * `fromSave` takes. A file that cannot be read is a JavaScript error with
 * the player-readable message.
 * @param {Uint8Array} bytes
 * @param {string} filename
 * @returns {string}
 */
export function importTdt(bytes, filename) {
    let deferred4_0;
    let deferred4_1;
    try {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(filename, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.importTdt(ptr0, len0, ptr1, len1);
        var ptr3 = ret[0];
        var len3 = ret[1];
        if (ret[3]) {
            ptr3 = 0; len3 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred4_0 = ptr3;
        deferred4_1 = len3;
        return getStringFromWasm0(ptr3, len3);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
            const v = arg0;
            const ret = typeof(v) === 'boolean' ? v : undefined;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        },
        __wbg___wbindgen_is_falsy_16bd49b68658263e: function(arg0) {
            const ret = !arg0;
            return ret;
        },
        __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_parse_0c8f8a9a0c4a685a: function(arg0, arg1) {
            const ret = JSON.parse(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            const offset = table.grow(4);
            table.set(0, undefined);
            table.set(offset + 0, undefined);
            table.set(offset + 1, null);
            table.set(offset + 2, true);
            table.set(offset + 3, false);
        },
    };
    return {
        __proto__: null,
        "./verticopolis_engine_bg.js": import0,
    };
}

const EngineFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_engine_free(ptr, 1));

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    return decodeText(ptr >>> 0, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF64ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 8, 8) >>> 0;
    getFloat64ArrayMemory0().set(arg, ptr / 8);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedFloat64ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('verticopolis_engine_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
