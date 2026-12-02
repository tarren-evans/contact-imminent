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

    const CONFIG_KEY = 'ci.controller.config.v1';

    const profileNames = Object.keys(profiles);
    const buttonNames = Object.keys(profiles.standard);

    function defaults(profile) {
        return {
            leftDeadzone: profile === 'standard' ? .20 : .35,
            rightDeadzone: .30,
            leftSensitivity: 1,
            rightSensitivity: 1,
            buttons: {...profiles[profile]}
        };
    }

    function normalizeProfile(profile,value) {
        const base = defaults(profile);
        const v = value || {};

        for (const key of ['leftDeadzone','rightDeadzone']) {
            if (Number.isFinite(v[key])) {
                base[key] = clamp(v[key],.05,.50);
            }
        }

        for (const key of ['leftSensitivity','rightSensitivity']) {
            if (Number.isFinite(v[key])) {
                base[key] = clamp(v[key],.50,1.50);
            }
        }

        const mapping = v.buttons || {};
        const values = buttonNames.map(name => mapping[name]);

        if (
            values.every(n =>
                Number.isInteger(n) && n >= 0 && n <= 15
            ) &&
            new Set(values).size === buttonNames.length
        ) {
            base.buttons = Object.fromEntries(
                buttonNames.map(name => [name,mapping[name]])
            );
        }

        return base;
    }

    function loadConfiguration() {
        let saved = {};

        try {
            saved = JSON.parse(
                localStorage.getItem(CONFIG_KEY) || '{}'
            ) || {};
        } catch (_) {}

        return {
            profile: profileNames.includes(saved.profile)
                ? saved.profile : 'auto',
            profiles: Object.fromEntries(
                profileNames.map(name => [
                    name,
                    normalizeProfile(name,saved.profiles?.[name])
                ])
            )
        };
    }

    let configuration = loadConfiguration();
    settings.profile = configuration.profile;

    function persistConfiguration() {
        try {
            localStorage.setItem(
                CONFIG_KEY,
                JSON.stringify(configuration)
            );
            return true;
        } catch (_) {
            return false;
        }
    }

    function getConfiguration() {
        return JSON.parse(JSON.stringify(configuration));
    }

    function setProfile(profile) {
        if (
            profile !== 'auto' &&
            !profileNames.includes(profile)
        ) return false;

        configuration.profile = profile;
        settings.profile = profile;
        reset();

        return persistConfiguration();
    }

    function configureProfile(profile,patch) {
        if (!profileNames.includes(profile)) return false;

        const current = configuration.profiles[profile];

        configuration.profiles[profile] =
            normalizeProfile(profile,{
                ...current,
                ...patch,
                buttons:current.buttons
            });

        reset();
        return persistConfiguration();
    }

    function remapButton(profile,name,index) {
        if (
            !profileNames.includes(profile) ||
            !buttonNames.includes(name) ||
            !Number.isInteger(index) ||
            index < 0 || index > 15
        ) return false;

        const map = configuration.profiles[profile].buttons;
        const oldIndex = map[name];

        const other = buttonNames.find(
            key => map[key] === index
        );

        if (other) map[other] = oldIndex;
        map[name] = index;

        reset();
        return persistConfiguration();
    }

    function restoreDefaults(profile) {
        if (profile === 'all') {
            configuration = {
                profile:'auto',
                profiles:Object.fromEntries(
                    profileNames.map(name => [
                        name,defaults(name)
                    ])
                )
            };

            settings.profile = 'auto';

        } else if (profileNames.includes(profile)) {
            configuration.profiles[profile] = defaults(profile);

        } else {
            return false;
        }

        reset();
        return persistConfiguration();
    }

    function diagnostics() {
        if (typeof navigator.getGamepads !== 'function') {
            return null;
        }

        const pads = Array.from(navigator.getGamepads())
            .filter(p => p && p.connected);

        const pad = pads.find(p => p.index === state.index) ||
            pads.find(p => resolveProfile(p)) ||
            pads[0];

        if (!pad) return null;

        return {
            id:pad.id,
            index:pad.index,
            profile:resolveProfile(pad),
            mapping:pad.mapping,
            axes:Array.from(pad.axes),
            buttons:Array.from(pad.buttons,b => ({
                pressed:Boolean(b.pressed),
                value:b.value
            })),
            armed
        };
    }

    let previous = {};
    let activeKey = null;
    let armed = false;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function stick(x, y, deadzone, sensitivity = 1) {
        x = Number.isFinite(x) ? x : 0;
        y = Number.isFinite(y) ? y : 0;

        const magnitude = Math.hypot(x, y);
        const dz = clamp(deadzone, 0, 0.95);

        if (magnitude <= dz) {
            return { x: 0, y: 0 };
        }

        const normalized = clamp(
            (magnitude - dz) / (1 - dz), 0, 1
        );

        const scaled = Math.pow(
            normalized,
            1 / clamp(sensitivity,.50,1.50)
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
        ) || pads.find(p => resolveProfile(p)) || pads[0];

        if (!pad) {
            reset();
            return state;
        }

        const factoryNavigation =
            window.CP_MENU !== false ||
            window.CP_PAUSED === true;

        const profile = resolveProfile(pad);
        const key = pad.id + ':' + pad.index + ':' + profile + ':' + factoryNavigation;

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

        const config = factoryNavigation
            ? defaults(profile)
            : configuration.profiles[profile];
        const map = config.buttons;

        const leftDeadzone = config.leftDeadzone;
        const rightDeadzone = config.rightDeadzone;

        const left = stick(
            pad.axes[0], pad.axes[1],
            leftDeadzone,
            config.leftSensitivity
        );

        const right = stick(
            pad.axes[2], pad.axes[3],
            rightDeadzone,
            config.rightSensitivity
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
        profiles,
        getConfiguration,
        setProfile,
        configureProfile,
        remapButton,
        restoreDefaults,
        diagnostics
    };
})();
