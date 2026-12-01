/*
 * CONTACT IMMINENT
 * Controller Input Foundation
 * Development target: v0.11.6.151
 */
(function () {
    'use strict';

    const profiles = {
        rg556Xbox: {
            A: 1, B: 0, X: 3, Y: 2,
            L1: 4, R1: 5, L2: 6, R2: 7,
            SELECT: 8, START: 9,
            L3: 10, R3: 11,
            UP: 12, DOWN: 13,
            LEFT: 14, RIGHT: 15
        },
        rg556Nintendo: {
            A: 0, B: 1, X: 2, Y: 3,
            L1: 4, R1: 5, L2: 6, R2: 7,
            SELECT: 8, START: 9,
            L3: 10, R3: 11,
            UP: 12, DOWN: 13,
            LEFT: 14, RIGHT: 15
        },
        standard: {
            A: 0, B: 1, X: 2, Y: 3,
            L1: 4, R1: 5, L2: 6, R2: 7,
            SELECT: 8, START: 9,
            L3: 10, R3: 11,
            UP: 12, DOWN: 13,
            LEFT: 14, RIGHT: 15
        }
    };

    const state = {
        connected: false,
        id: null,
        index: null,
        profile: null,
        left: { x: 0, y: 0 },
        right: { x: 0, y: 0 },
        buttons: {},
        pressed: {},
        released: {}
    };

    const settings = {
        enabled: true,
        profile: 'auto',
        leftDeadzone: 0.20,
        rightDeadzone: 0.30,
        buttonThreshold: 0.50
    };

    let previous = {};
    let activeKey = null;
    let armed = false;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function stick(x, y, deadzone) {
        x = Number.isFinite(x) ? x : 0;
        y = Number.isFinite(y) ? y : 0;

        const magnitude = Math.hypot(x, y);
        const dz = clamp(deadzone, 0, 0.95);

        if (magnitude <= dz) {
            return { x: 0, y: 0 };
        }

        const scaled = clamp(
            (magnitude - dz) / (1 - dz), 0, 1
        );

        return {
            x: x / magnitude * scaled,
            y: y / magnitude * scaled
        };
    }

    function resolveProfile(pad) {
        if (profiles[settings.profile]) {
            return settings.profile;
        }

        if (/retrogame_joypad/i.test(pad.id)) {
            return 'rg556Xbox';
        }

        if (pad.mapping === 'standard') {
            return 'standard';
        }

        return null;
    }

    function reset() {
        state.connected = false;
        state.id = null;
        state.index = null;
        state.profile = null;
        state.left = { x: 0, y: 0 };
        state.right = { x: 0, y: 0 };
        state.buttons = {};
        state.pressed = {};
        state.released = {};
        previous = {};
        activeKey = null;
        armed = false;
    }

    function poll() {
        if (!settings.enabled ||
            document.hidden ||
            typeof navigator.getGamepads !== 'function') {
            reset();
            return state;
        }

        const pads = Array.from(navigator.getGamepads())
            .filter(p => p && p.connected);

        const pad = pads.find(p =>
            p.index === state.index
        ) || pads[0];

        if (!pad) {
            reset();
            return state;
        }

        const profile = resolveProfile(pad);
        const key = pad.id + ':' + pad.index + ':' + profile;

        if (key !== activeKey) {
            reset();
            activeKey = key;
        }

        state.connected = true;
        state.id = pad.id;
        state.index = pad.index;
        state.profile = profile;

        if (!profile) {
            return state;
        }

        const map = profiles[profile];
        const rg556 = profile === 'rg556Xbox' ||
                      profile === 'rg556Nintendo';

        const leftDeadzone = rg556
            ? Math.max(settings.leftDeadzone, 0.35)
            : settings.leftDeadzone;

        const rightDeadzone = settings.rightDeadzone;

        const left = stick(
            pad.axes[0], pad.axes[1],
            leftDeadzone
        );

        const right = stick(
            pad.axes[2], pad.axes[3],
            rightDeadzone
        );

        const current = {};

        Object.keys(map).forEach(name => {
            const button = pad.buttons[map[name]];
            current[name] = Boolean(
                button && (
                    button.pressed ||
                    button.value >= settings.buttonThreshold
                )
            );
        });

        state.pressed = {};
        state.released = {};

        if (!armed) {
            const neutral =
                Math.hypot(left.x, left.y) === 0 &&
                Math.hypot(right.x, right.y) === 0 &&
                !Object.values(current).some(Boolean);

            if (neutral) armed = true;

            previous = current;
            return state;
        }

        state.left = left;
        state.right = right;

        Object.keys(map).forEach(name => {
            state.pressed[name] =
                current[name] && !previous[name];

            state.released[name] =
                !current[name] && Boolean(previous[name]);
        });

        state.buttons = current;
        previous = current;

        return state;
    }

    window.addEventListener(
        'gamepaddisconnected', reset
    );

    window.addEventListener('blur', reset);

    document.addEventListener(
        'visibilitychange', reset
    );

    window.CIController = {
        poll,
        reset,
        state,
        settings,
        profiles
    };
})();