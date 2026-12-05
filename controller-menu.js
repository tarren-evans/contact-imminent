/*
 * CONTACT IMMINENT
 * Controller Menu Navigation
 * Release: v0.11.6.155
 */
(function () {
    'use strict';

    const selector = [
        'button',
        'input',
        'select',
        'textarea',
        'a[href]',
        '[role="button"]',
        '[role="tab"]'
    ].join(',');

    const remembered = new Map();

    let root = null;
    let selected = null;
    let direction = null;
    let repeatAt = 0;
    let editing = false;

    function visible(el) {
        if (!el || !el.isConnected) return false;

        if (el.closest(
            '[hidden],.hidden,[inert],[aria-hidden="true"]'
        )) return false;

        if (!el.getClientRects().length) return false;

        const style = getComputedStyle(el);

        return style.visibility !== 'hidden' &&
               style.display !== 'none';
    }

    function available(el) {
        return visible(el) &&
            !el.disabled &&
            !el.matches(':disabled') &&
            el.getAttribute('aria-disabled') !== 'true' &&
            el.type !== 'hidden';
    }

    function controls(container = root) {
        const items = unfilteredControls(container);

        if (container?.id !== 'controllerConfigMenu') {
            return items;
        }

        const map = document.getElementById(
            'ciControllerVisualMap'
        );

        if (!map) return items;

        if (map.classList.contains('ci-map-engaged')) {
            return items.filter(el =>
                map.contains(el) && el !== map
            );
        }

        return items.filter(el =>
            el === map || !map.contains(el)
        );
    }

    function unfilteredControls(container = root) {
        if (!container) return [];

        return Array.from(
            container.querySelectorAll(selector)
        ).filter(available);
    }

    function identity(el) {
        if (!el) return null;
        if (el.id) return '#' + el.id;

        const attributes = [
            'data-campaign-oa',
            'data-global-oa',
            'data-global-rate',
            'data-arcade-oa',
            'data-intel-assist',
            'data-commendation-id'
        ];

        for (const attr of attributes) {
            if (el.hasAttribute(attr)) {
                return attr + '=' + el.getAttribute(attr);
            }
        }

        return null;
    }

    function clear() {
        selected?.classList.remove(
            'ci-controller-focused',
            'ci-controller-editing'
        );

        selected = null;
        editing = false;
    }

    function focus(el) {
        if (!available(el)) return false;

        clear();
        selected = el;

        selected.classList.add('ci-controller-focused');

        if (root) {
            remembered.set(root, {
                element: selected,
                key: identity(selected)
            });
        }

        selected.scrollIntoView({
            block: 'nearest',
            inline: 'nearest',
            behavior: 'instant'
        });

        return true;
    }

    function enter(container) {
        if (root === container) {
            if (available(selected)) return;
        } else {
            clear();
            root = container;
            direction = null;
            repeatAt = 0;
        }

        const items = controls();
        const saved = remembered.get(root);

        const restored = saved && (
            items.includes(saved.element)
                ? saved.element
                : saved.key
                    ? items.find(
                        el => identity(el) === saved.key
                    )
                    : null
        );

        const preferred = items.find(el =>
            el.matches('.menu-primary')
        );

        focus(restored || preferred || items[0]);
    }

    function leave() {
        clear();
        root = null;
        direction = null;
        repeatAt = 0;
    }

    function center(el) {
        const r = el.getBoundingClientRect();

        return {
            x: r.left + r.width / 2,
            y: r.top + r.height / 2
        };
    }

    function move(dir) {
        const items = controls();

        if (!items.length) return false;

        if (!items.includes(selected)) {
            return focus(items[0]);
        }

        const origin = center(selected);
        const horizontal = dir === 'LEFT' ||
                           dir === 'RIGHT';

        const sign = dir === 'LEFT' ||
                     dir === 'UP' ? -1 : 1;

        let best = null;
        let bestScore = Infinity;

        for (const item of items) {
            if (item === selected) continue;

            const c = center(item);
            const dx = c.x - origin.x;
            const dy = c.y - origin.y;

            const forward =
                (horizontal ? dx : dy) * sign;

            const lateral = Math.abs(
                horizontal ? dy : dx
            );

            if (forward <= 2) continue;

            const score =
                forward + lateral * 2.5;

            if (score < bestScore) {
                best = item;
                bestScore = score;
            }
        }

        return best ? focus(best) : false;
    }

    function cycle(delta) {
        const items = controls();

        if (!items.length) return false;

        const index = items.indexOf(selected);

        const next = index < 0
            ? (delta < 0 ? items.length - 1 : 0)
            : (index + delta + items.length) %
                items.length;

        return focus(items[next]);
    }

    function adjustable(el) {
        return el && (
            el.matches('input[type="range"]') ||
            el.tagName === 'SELECT'
        );
    }

    function adjust(delta) {
        if (!available(selected) ||
            !adjustable(selected)) return false;

        if (selected.tagName === 'SELECT') {
            const options = Array.from(
                selected.options
            );

            let next = selected.selectedIndex + delta;

            while (next >= 0 && next < options.length) {
                if (!options[next].disabled &&
                    !options[next].hidden &&
                    !options[next].closest(
                        'optgroup[disabled]'
                    )) break;

                next += delta;
            }

            if (next < 0 || next >= options.length) {
                return false;
            }

            selected.selectedIndex = next;

        } else {
            if (delta > 0) selected.stepUp();
            else selected.stepDown();
        }

        selected.dispatchEvent(
            new Event('input', { bubbles: true })
        );

        selected.dispatchEvent(
            new Event('change', { bubbles: true })
        );

        return true;
    }

    function stopEditing() {
        editing = false;
        selected?.classList.remove(
            'ci-controller-editing'
        );
    }

    function activate() {
        if (!available(selected)) return false;

        if (adjustable(selected)) {
            editing = !editing;

            selected.classList.toggle(
                'ci-controller-editing',
                editing
            );

            return true;
        }

        if (selected.matches('input[type="text"],textarea')) {
            selected.focus();
            return true;
        }

        selected.click();
        return true;
    }

    function navigationDirection(input) {
        const b = input.buttons || {};

        if (b.UP) return 'UP';
        if (b.DOWN) return 'DOWN';
        if (b.LEFT) return 'LEFT';
        if (b.RIGHT) return 'RIGHT';

        const x = input.left?.x || 0;
        const y = input.left?.y || 0;

        if (Math.max(Math.abs(x),Math.abs(y)) < 0.55) {
            return null;
        }

        return Math.abs(x) > Math.abs(y)
            ? (x < 0 ? 'LEFT' : 'RIGHT')
            : (y < 0 ? 'UP' : 'DOWN');
    }

    function navigationTick(input, now) {
        const dir = navigationDirection(input);

        if (!dir) {
            direction = null;
            repeatAt = 0;
            return false;
        }

        if (dir === direction && now < repeatAt) {
            return false;
        }

        repeatAt = now + (
            dir === direction ? 120 : 350
        );

        direction = dir;

        if (editing) {
            if (dir === 'LEFT') return adjust(-1);
            if (dir === 'RIGHT') return adjust(1);
            return false;
        }

        return move(dir);
    }

    window.CIControllerMenu = {
        visible,
        available,
        controls,
        enter,
        leave,
        focus,
        move,
        cycle,
        activate,
        adjust,
        stopEditing,
        navigationTick,
        get root() { return root; },
        get selected() { return selected; },
        get editing() { return editing; }
    };
})();