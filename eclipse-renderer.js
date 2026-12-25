/* CONTACT IMMINENT // ECLIPSE
 * CI158 BATCH02 // INDEPENDENT ORBITAL RENDERER
 * No campaign state or gameplay scheduler ownership.
 */
(function(global){
    'use strict';

    const PALETTE = Object.freeze({
        green: '#3eff77',
        purple: '#995bff',
        cyan: '#8ed7e8',
        blue: '#00aaff',
        space: '#050712'
    });

    const ASSETS = Object.freeze({
        earth: 'assets/maps/global-notional-earth-surface.jpg',
        space: 'assets/maps/global-deep-space.webp'
    });

    const VERTEX = `
        attribute vec3 aPosition;
        attribute vec2 aUV;
        uniform float uYaw;
        uniform float uPitch;
        uniform float uRoll;
        uniform vec2 uScale;
        uniform vec2 uCenter;
        varying vec2 vUV;
        varying vec3 vNormal;

        void main(){
            float cy = cos(uYaw);
            float sy = sin(uYaw);
            float cp = cos(uPitch);
            float sp = sin(uPitch);

            vec3 p = vec3(
                aPosition.x * cy + aPosition.z * sy,
                aPosition.y,
                -aPosition.x * sy + aPosition.z * cy
            );

            p = vec3(
                p.x,
                p.y * cp - p.z * sp,
                p.y * sp + p.z * cp
            );

            float cr = cos(uRoll);
            float sr = sin(uRoll);

            p = vec3(
                p.x * cr - p.y * sr,
                p.x * sr + p.y * cr,
                p.z
            );

            vNormal = p;
            vUV = aUV;

            gl_Position = vec4(
                p.xy * uScale + uCenter,
                -p.z * 0.9,
                1.0
            );
        }
    `;

    const FRAGMENT = `
        precision mediump float;

        uniform sampler2D uEarth;
        varying vec2 vUV;
        varying vec3 vNormal;

        void main(){
            vec3 n = normalize(vNormal);
            vec3 light = normalize(vec3(-0.55, 0.65, 0.8));

            // DEV23 // Mobile-first atmospheric refinement.
            // One surface sample; no additional rendering pass.
            float sun = dot(n, light);
            float diffuse = max(sun, 0.0);
            float daylight = smoothstep(-0.12, 0.16, sun);
            float illumination =
                0.11 + diffuse * 0.81 + daylight * 0.08;

            vec3 surface = texture2D(uEarth, vUV).rgb;

            // DEV24 // Horizon-confined atmospheric illumination.
            // Preserve the original surface sample and central contrast.
            float edge = 1.0 - clamp(n.z, 0.0, 1.0);
            float edge2 = edge * edge;
            float rim = edge2 * edge;
            float limb = rim * edge2;

            float backlight = smoothstep(-0.30, 0.65, sun);

            vec3 haze = vec3(0.08, 0.27, 0.48)
                * rim * (0.16 + backlight * 0.36);

            vec3 horizon = vec3(0.20, 0.55, 0.90)
                * limb * (0.20 + backlight * 0.65);

            vec3 atmosphere = haze + horizon;

            float twilight =
                (1.0 - smoothstep(0.0, 0.24, abs(sun)))
                * daylight;

            vec3 warmth = vec3(0.055, 0.025, 0.008)
                * twilight;

            gl_FragColor = vec4(
                clamp(
                    surface * illumination + atmosphere + warmth,
                    0.0, 1.0
                ),
                1.0
            );
        }
    `;

    function buildSphere(latitudes = 48, longitudes = 96){
        const vertices = [];
        const indices = [];

        for(let y = 0; y <= latitudes; y++){
            const v = y / latitudes;
            const theta = v * Math.PI;

            for(let x = 0; x <= longitudes; x++){
                const u = x / longitudes;
                const phi = u * Math.PI * 2;

                vertices.push(
                    Math.sin(theta) * Math.sin(phi),
                    Math.cos(theta),
                    Math.sin(theta) * Math.cos(phi),
                    u,
                    v
                );
            }
        }

        const stride = longitudes + 1;

        for(let y = 0; y < latitudes; y++){
            for(let x = 0; x < longitudes; x++){
                const a = y * stride + x;
                const b = a + stride;

                indices.push(
                    a, b, a + 1,
                    a + 1, b, b + 1
                );
            }
        }

        return {
            vertices: new Float32Array(vertices),
            indices: new Uint16Array(indices)
        };
    }

    function compile(gl, type, source){
        const shader = gl.createShader(type);

        gl.shaderSource(shader, source);
        gl.compileShader(shader);

        if(!gl.getShaderParameter(shader, gl.COMPILE_STATUS)){
            const message = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(message || 'ECLIPSE shader compilation failed');
        }

        return shader;
    }

    function create(canvas){
        if(!canvas || typeof canvas.getContext !== 'function'){
            throw new Error('ECLIPSE requires a canvas');
        }

        const gl = canvas.getContext('webgl', {
            alpha: true,
            antialias: true,
            depth: true,
            premultipliedAlpha: false,
            preserveDrawingBuffer: false
        });

        if(!gl){
            throw new Error('ECLIPSE WebGL unavailable');
        }

        const resources = {
            shaders: [],
            buffers: [],
            program: null,
            texture: null
        };

        let disposed = false;
        let ready = false;
        let failed = false;
        let earthImage = null;
        let width = 0;
        let height = 0;

        function dispose(){
            if(disposed) return;

            disposed = true;
            ready = false;

            if(earthImage){
                earthImage.onload = null;
                earthImage.onerror = null;
            }

            resources.buffers.forEach(b => gl.deleteBuffer(b));
            resources.shaders.forEach(s => gl.deleteShader(s));

            if(resources.texture){
                gl.deleteTexture(resources.texture);
            }

            if(resources.program){
                gl.deleteProgram(resources.program);
            }
        }

        try{
            const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
            resources.shaders.push(vs);

            const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
            resources.shaders.push(fs);

            const program = gl.createProgram();
            resources.program = program;

            gl.attachShader(program, vs);
            gl.attachShader(program, fs);
            gl.linkProgram(program);

            if(!gl.getProgramParameter(program, gl.LINK_STATUS)){
                throw new Error(gl.getProgramInfoLog(program));
            }

            const sphere = buildSphere();

            const vertexBuffer = gl.createBuffer();
            resources.buffers.push(vertexBuffer);

            gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
            gl.bufferData(
                gl.ARRAY_BUFFER,
                sphere.vertices,
                gl.STATIC_DRAW
            );

            const indexBuffer = gl.createBuffer();
            resources.buffers.push(indexBuffer);

            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
            gl.bufferData(
                gl.ELEMENT_ARRAY_BUFFER,
                sphere.indices,
                gl.STATIC_DRAW
            );

            const texture = gl.createTexture();
            resources.texture = texture;

            gl.bindTexture(gl.TEXTURE_2D, texture);

            gl.texImage2D(
                gl.TEXTURE_2D, 0, gl.RGBA,
                1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
                new Uint8Array([30, 65, 100, 255])
            );

            gl.texParameteri(
                gl.TEXTURE_2D, gl.TEXTURE_WRAP_S,
                gl.CLAMP_TO_EDGE
            );

            gl.texParameteri(
                gl.TEXTURE_2D, gl.TEXTURE_WRAP_T,
                gl.CLAMP_TO_EDGE
            );

            gl.texParameteri(
                gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER,
                gl.LINEAR
            );

            gl.texParameteri(
                gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER,
                gl.LINEAR
            );

            earthImage = new Image();

            earthImage.onload = function(){
                if(disposed) return;

                try{
                    gl.bindTexture(gl.TEXTURE_2D, texture);
                    gl.texImage2D(
                        gl.TEXTURE_2D, 0, gl.RGBA,
                        gl.RGBA, gl.UNSIGNED_BYTE,
                        earthImage
                    );

                    ready = gl.getError() === gl.NO_ERROR;
                    failed = !ready;
                }catch(error){
                    failed = true;
                    ready = false;
                }
            };

            earthImage.onerror = function(){
                failed = true;
                ready = false;
            };

            earthImage.src = ASSETS.earth;

            const locations = {
                position: gl.getAttribLocation(program, 'aPosition'),
                uv: gl.getAttribLocation(program, 'aUV'),
                yaw: gl.getUniformLocation(program, 'uYaw'),
                pitch: gl.getUniformLocation(program, 'uPitch'),
                roll: gl.getUniformLocation(program, 'uRoll'),
                scale: gl.getUniformLocation(program, 'uScale'),
                center: gl.getUniformLocation(program, 'uCenter'),
                earth: gl.getUniformLocation(program, 'uEarth')
            };

            function resize(w, h, dpr = 1){
                if(disposed) return;

                const ratio = Math.max(
                    0.5, Math.min(1.5, Number(dpr) || 1)
                );

                const nextWidth = Math.max(2, Math.round(w * ratio));
                const nextHeight = Math.max(2, Math.round(h * ratio));

                if(width === nextWidth && height === nextHeight){
                    return;
                }

                width = nextWidth;
                height = nextHeight;

                canvas.width = width;
                canvas.height = height;

                gl.viewport(0, 0, width, height);
            }

            function render(state = {}){
                if(disposed || gl.isContextLost() || !width || !height){
                    return false;
                }

                const time = Number.isFinite(state.time)
                    ? state.time : 0;

                /* CI158 // NATURAL AXIAL ORBITAL TRAVERSAL */
                const orbitalHemisphere =
                    state.composition !== 'globe';

                const yaw = Number.isFinite(state.yaw)
                    ? state.yaw : 2.05 + time * 0.006;

                const pitch = Number.isFinite(state.pitch)
                    ? state.pitch : 0.16;

                const roll = Number.isFinite(state.roll)
                    ? state.roll
                    : (orbitalHemisphere ? -Math.PI / 2 : 0);

                /* CI158 // ORBITAL HEMISPHERE COMPOSITION */
                const fullGlobe = state.composition === 'globe';

                const radius = fullGlobe
                    ? Math.min(width, height) * 0.44
                    : Math.max(width * 0.48, height * 0.72);

                const centerY = fullGlobe
                    ? 0
                    : 1 - 2 * (0.32 + radius / height);

                gl.clearColor(0, 0, 0, 0);
                gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

                gl.enable(gl.DEPTH_TEST);
                gl.disable(gl.CULL_FACE);

                gl.useProgram(program);

                gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
                gl.enableVertexAttribArray(locations.position);
                gl.enableVertexAttribArray(locations.uv);

                gl.vertexAttribPointer(
                    locations.position, 3,
                    gl.FLOAT, false, 20, 0
                );

                gl.vertexAttribPointer(
                    locations.uv, 2,
                    gl.FLOAT, false, 20, 12
                );

                gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

                gl.uniform1f(locations.yaw, yaw);
                gl.uniform1f(locations.pitch, pitch);
                gl.uniform1f(locations.roll, roll);

                gl.uniform2f(
                    locations.scale,
                    radius * 2 / width,
                    radius * 2 / height
                );

                gl.uniform2f(locations.center, 0, centerY);

                gl.activeTexture(gl.TEXTURE0);
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.uniform1i(locations.earth, 0);

                gl.drawElements(
                    gl.TRIANGLES,
                    sphere.indices.length,
                    gl.UNSIGNED_SHORT,
                    0
                );

                return true;
            }

            return Object.freeze({
                resize,
                render,
                dispose,
                status: () => ({
                    ready,
                    failed,
                    disposed,
                    width,
                    height,
                    vertices: sphere.vertices.length / 5,
                    triangles: sphere.indices.length / 3
                })
            });

        }catch(error){
            dispose();
            throw error;
        }
    }

    global.CIEclipseRenderer = Object.freeze({
        create,
        buildSphere,
        palette: PALETTE,
        assets: ASSETS
    });

})(typeof window !== 'undefined' ? window : globalThis);