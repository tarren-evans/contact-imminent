const VERSION='0.11.6.164';
const CI_ECLIPSE_DEV_REVISION='164-command-orientation-r2';
const CACHE=`contact-imminent-v${VERSION}-${CI_ECLIPSE_DEV_REVISION}`;
const CORE=[
  `./maps/oa-vantage.js?v=${VERSION}`,
  `./maps/oa-verdant.js?v=${VERSION}`,
  `./maps/oa-mirage.js?v=${VERSION}`,
  `./maps/oa-tempest.js?v=${VERSION}`,
  `./maps/oa-kestrel.js?v=${VERSION}`,
  './',
  './index.html',
  `./styles.css?v=${VERSION}`,
  `./controller.js?v=${VERSION}`,
  `./controller-menu.js?v=${VERSION}`, `./game.js?v=${VERSION}`, `./eclipse-renderer.js?v=${VERSION}`, `./eclipse-flight.js?v=${VERSION}`, `./eclipse-targeting.js?v=${VERSION}`, `./eclipse-contacts.js?v=${VERSION}`, `./eclipse-encounters.js?v=${VERSION}`, `./eclipse-engagement.js?v=${VERSION}`, `./eclipse-triggers.js?v=${VERSION}`, `./eclipse-weapons.js?v=${VERSION}`, `./eclipse-acquisition.js?v=${VERSION}`, `./eclipse-combat.css?v=${VERSION}`, `./eclipse-contacts.css?v=${VERSION}`, `./eclipse-weapon-indicator.js?v=${VERSION}`, `./eclipse-propulsion.js?v=${VERSION}`, `./eclipse-rcs.js?v=${VERSION}`,
    `./eclipse-effects.js?v=${VERSION}`, `./eclipse-enemy-offense.js?v=${VERSION}`, `./eclipse-enemy-projectiles.js?v=${VERSION}`, `./eclipse-integrity.js?v=${VERSION}`, `./eclipse-ewo.js?v=${VERSION}`, `./eclipse-durability.js?v=${VERSION}`, `./eclipse.js?v=${VERSION}`, `./eclipse.css?v=${VERSION}`,
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/boot-command-center.webp',
  './assets/brand/inactive-studios-primary.svg',
  './assets/brand/inactive-studios-terminal.svg',
  './assets/brand/inactive-studios-icon-segmented.svg',
  './assets/brand/inactive-studios-icon-minimal.svg',
  './assets/brand/contact-imminent-created-by-inactive-studios.png',
  './assets/maps/global-deep-space.webp',
  './assets/maps/global-notional-earth-surface.jpg',

  // Tactical OA visual worlds
  './assets/maps/oa-kestrel-overscan.webp',
  './assets/maps/oa-vantage-overscan.webp',
  './assets/maps/oa-verdant-overscan.webp',
  './assets/maps/oa-mirage-overscan.webp',
  './assets/maps/oa-tempest-overscan.webp',
  './assets/maps/oa-arctic-overscan.webp',

  // Global/descent OA basemaps
  './assets/maps/oa-kestrel-basemap.webp',
  './assets/maps/oa-arctic-basemap.webp','assets/routes/verdant/B-001.png','assets/routes/verdant/B-002.png','assets/routes/verdant/B-003.png','assets/routes/verdant/B-004.png','assets/routes/verdant/B-005.png','assets/routes/verdant/B-006.png','assets/routes/verdant/B-007.png','assets/routes/verdant/B-008.png','assets/routes/verdant/B-009.png','assets/routes/verdant/B-010.png','assets/routes/verdant/B-011.png','assets/routes/verdant/B-012.png','assets/routes/verdant/P-001.png','assets/routes/verdant/P-002.png','assets/routes/verdant/P-003.png','assets/routes/verdant/P-004.png','assets/routes/verdant/P-005.png','assets/routes/verdant/P-006.png','assets/routes/verdant/P-007.png','assets/routes/verdant/P-008.png','assets/audio/studio-key-1.ogg','assets/audio/studio-key-2.ogg','assets/audio/studio-key-3.ogg','assets/audio/studio-key-4.ogg','assets/audio/studio-key-5.ogg','assets/audio/studio-enter.ogg',];


/* CI PWA CACHE DEV2 // COMPLETE AUDIO INVENTORY */
const CI_OFFLINE_AUDIO=[
  "./assets/audio/clear-confirm.wav",
  "./assets/audio/clear-roger-gotit.wav",
  "./assets/audio/clear-roger-moving.wav",
  "./assets/audio/clear-user-01.wav",
  "./assets/audio/clear-user-02.wav",
  "./assets/audio/clear-user-03.wav",
  "./assets/audio/clear-user-04.wav",
  "./assets/audio/clear-user-05.wav",
  "./assets/audio/clear-user-06.wav",
  "./assets/audio/clear-user-07.wav",
  "./assets/audio/clear-user-08.wav",
  "./assets/audio/ewo-sweep.wav",
  "./assets/audio/intercept-impact.wav",
  "./assets/audio/kinetic-combined-03.ogg",
  "./assets/audio/kinetic-combined-04.ogg",
  "./assets/audio/mission-background-loop.ogg",
  "./assets/audio/mission-fail.wav",
  "./assets/audio/mission-success.wav",
  "./assets/audio/music/global-picture.ogg",
  "./assets/audio/music/persistent-contact.ogg",
  "./assets/audio/music/silent-watch.ogg",
  "./assets/audio/music/title-screen-signature.ogg",
  "./assets/audio/radio/effects/radio-squelch-close.ogg",
  "./assets/audio/radio/effects/radio-squelch-open.ogg",
  "./assets/audio/radio/effects/radio-static-loop.ogg",
  // CI157 ENV006 - Environmental audio assets
  "./assets/audio/environment/weather-kestrel-wind.ogg",
  "./assets/audio/environment/weather-vantage-wind.ogg",
  "./assets/audio/environment/weather-verdant-rain.ogg",
  "./assets/audio/environment/weather-mirage-sand.ogg",
  "./assets/audio/environment/weather-tempest-storm.ogg",
  "./assets/audio/environment/weather-polaris-blizzard.ogg",
  "./assets/audio/environment/weather-thunder-01.ogg",
  "./assets/audio/environment/weather-thunder-02.ogg",
  "./assets/audio/radio/radio-assets.json",
  "./assets/audio/radio/voice/kil-01.ogg",
  "./assets/audio/radio/voice/kil-02.ogg",
  "./assets/audio/radio/voice/kil-03.ogg",
  "./assets/audio/radio/voice/kil-04.ogg",
  "./assets/audio/radio/voice/kil-05.ogg",
  "./assets/audio/radio/voice/kil-06.ogg",
  "./assets/audio/radio/voice/kil-07.ogg",
  "./assets/audio/radio/voice/kil-08.ogg",
  "./assets/audio/radio/voice/arr-01.ogg",
  "./assets/audio/radio/voice/arr-02.ogg",
  "./assets/audio/radio/voice/arr-03.ogg",
  "./assets/audio/radio/voice/arr-04.ogg",
  "./assets/audio/radio/voice/cmd-01.ogg",
  "./assets/audio/radio/voice/cmd-02.ogg",
  "./assets/audio/radio/voice/cmd-03.ogg",
  "./assets/audio/radio/voice/cmd-04.ogg",
  "./assets/audio/radio/voice/cmd-05.ogg",
  "./assets/audio/radio/voice/cmd-06.ogg",
  "./assets/audio/radio/voice/cmd-07.ogg",
  "./assets/audio/radio/voice/cmd-08.ogg",
  "./assets/audio/radio/voice/cmd-09.ogg",
  "./assets/audio/radio/voice/cmd-10.ogg",
  "./assets/audio/radio/voice/cmd-11.ogg",
  "./assets/audio/radio/voice/eny-01.ogg",
  "./assets/audio/radio/voice/eny-02.ogg",
  "./assets/audio/radio/voice/eny-03.ogg",
  "./assets/audio/radio/voice/eny-04.ogg",
  "./assets/audio/radio/voice/err-01.ogg",
  "./assets/audio/radio/voice/err-02.ogg",
  "./assets/audio/radio/voice/err-03.ogg",
  "./assets/audio/radio/voice/err-04.ogg",
  "./assets/audio/radio/voice/err-05.ogg",
  "./assets/audio/radio/voice/err-06.ogg",
  "./assets/audio/radio/voice/ew-01.ogg",
  "./assets/audio/radio/voice/ew-02.ogg",
  "./assets/audio/radio/voice/ew-03.ogg",
  "./assets/audio/radio/voice/ew-04.ogg",
  "./assets/audio/radio/voice/ew-05.ogg",
  "./assets/audio/radio/voice/ew-06.ogg",
  "./assets/audio/radio/voice/ew-07.ogg",
  "./assets/audio/radio/voice/ew-08.ogg",
  "./assets/audio/radio/voice/ew-09.ogg",
  "./assets/audio/radio/voice/frd-01.ogg",
  "./assets/audio/radio/voice/frd-02.ogg",
  "./assets/audio/radio/voice/frd-03.ogg",
  "./assets/audio/radio/voice/frd-04.ogg",
  "./assets/audio/radio/voice/hgr-01.ogg",
  "./assets/audio/radio/voice/hgr-02.ogg",
  "./assets/audio/radio/voice/hgr-03.ogg",
  "./assets/audio/radio/voice/hgr-04.ogg",
  "./assets/audio/radio/voice/hgr-05.ogg",
  "./assets/audio/radio/voice/hgr-06.ogg",
  "./assets/audio/radio/voice/hgr-07.ogg",
  "./assets/audio/radio/voice/hgr-08.ogg",
  "./assets/audio/radio/voice/hgr-09.ogg",
  "./assets/audio/radio/voice/hgr-10.ogg",
  "./assets/audio/radio/voice/hgr-11.ogg",
  "./assets/audio/radio/voice/irr-01.ogg",
  "./assets/audio/radio/voice/irr-02.ogg",
  "./assets/audio/radio/voice/irr-03.ogg",
  "./assets/audio/radio/voice/irr-04.ogg",
  "./assets/audio/radio/voice/isr-01.ogg",
  "./assets/audio/radio/voice/isr-02.ogg",
  "./assets/audio/radio/voice/isr-03.ogg",
  "./assets/audio/radio/voice/isr-04.ogg",
  "./assets/audio/radio/voice/isr-05.ogg",
  "./assets/audio/radio/voice/isr-06.ogg",
  "./assets/audio/radio/voice/isr-07.ogg",
  "./assets/audio/radio/voice/isr-08.ogg",
  "./assets/audio/radio/voice/isr-09.ogg",
  "./assets/audio/radio/voice/isr-10.ogg",
  "./assets/audio/radio/voice/isr-11.ogg",
  "./assets/audio/radio/voice/isr-12.ogg",
  "./assets/audio/radio/voice/isr-13.ogg",
  "./assets/audio/radio/voice/isr-14.ogg",
  "./assets/audio/radio/voice/isr-15.ogg",
  "./assets/audio/radio/voice/isr-16.ogg",
  "./assets/audio/radio/voice/kes-01.ogg",
  "./assets/audio/radio/voice/kes-02.ogg",
  "./assets/audio/radio/voice/mir-01.ogg",
  "./assets/audio/radio/voice/mir-02.ogg",
  "./assets/audio/radio/voice/mir-03.ogg",
  "./assets/audio/radio/voice/mov-01.ogg",
  "./assets/audio/radio/voice/mov-02.ogg",
  "./assets/audio/radio/voice/mov-03.ogg",
  "./assets/audio/radio/voice/mov-04.ogg",
  "./assets/audio/radio/voice/mov-05.ogg",
  "./assets/audio/radio/voice/mov-06.ogg",
  "./assets/audio/radio/voice/mov-07.ogg",
  "./assets/audio/radio/voice/mov-08.ogg",
  "./assets/audio/radio/voice/msn-01.ogg",
  "./assets/audio/radio/voice/msn-02.ogg",
  "./assets/audio/radio/voice/msn-03.ogg",
  "./assets/audio/radio/voice/msn-04.ogg",
  "./assets/audio/radio/voice/msn-05.ogg",
  "./assets/audio/radio/voice/msn-06.ogg",
  "./assets/audio/radio/voice/msn-07.ogg",
  "./assets/audio/radio/voice/msn-08.ogg",
  "./assets/audio/radio/voice/msn-09.ogg",
  "./assets/audio/radio/voice/msn-10.ogg",
  "./assets/audio/radio/voice/msn-11.ogg",
  "./assets/audio/radio/voice/msn-12.ogg",
  "./assets/audio/radio/voice/msn-13.ogg",
  "./assets/audio/radio/voice/msn-14.ogg",
  "./assets/audio/radio/voice/neu-01.ogg",
  "./assets/audio/radio/voice/neu-02.ogg",
  "./assets/audio/radio/voice/neu-03.ogg",
  "./assets/audio/radio/voice/neu-04.ogg",
  "./assets/audio/radio/voice/pol-01.ogg",
  "./assets/audio/radio/voice/tem-01.ogg",
  "./assets/audio/radio/voice/thr-01.ogg",
  "./assets/audio/radio/voice/thr-02.ogg",
  "./assets/audio/radio/voice/thr-03.ogg",
  "./assets/audio/radio/voice/thr-04.ogg",
  "./assets/audio/radio/voice/thr-05.ogg",
  "./assets/audio/radio/voice/thr-06.ogg",
  "./assets/audio/radio/voice/thr-07.ogg",
  "./assets/audio/radio/voice/thr-08.ogg",
  "./assets/audio/radio/voice/thr-09.ogg",
  "./assets/audio/radio/voice/thr-10.ogg",
  "./assets/audio/radio/voice/van-01.ogg",
  "./assets/audio/radio/voice/van-02.ogg",
  "./assets/audio/radio/voice/ver-01.ogg",
  "./assets/audio/radio/voice/ver-02.ogg",
  "./assets/audio/radio/voice/ver-03.ogg",
  "./assets/audio/radio-clear-user-01.wav",
  "./assets/audio/radio-clear-user-02.wav",
  "./assets/audio/radio-clear-user-03.wav",
  "./assets/audio/radio-clear-user-04.wav",
  "./assets/audio/radio-clear-user-05.wav",
  "./assets/audio/radio-clear-user-06.wav",
  "./assets/audio/radio-clear-user-07.wav",
  "./assets/audio/radio-clear-user-08.wav",
  "./assets/audio/screen-tearing-loop.ogg",
  "./assets/audio/studio-corruption-transition.ogg",
  "./assets/audio/studio-enter.ogg",
  "./assets/audio/studio-key-1.ogg",
  "./assets/audio/studio-key-2.ogg",
  "./assets/audio/studio-key-3.ogg",
  "./assets/audio/studio-key-4.ogg",
  "./assets/audio/studio-key-5.ogg",
  "./assets/audio/studio-key-6.ogg",
  "./assets/audio/studio-key-7.ogg",
  "./assets/audio/studio-key-8.ogg",
  "./assets/audio/studio-key-9.ogg",
];

/* CI159 NARRATIVE OFFLINE INVENTORY */
const CI_OFFLINE_NARRATIVE=[
    './assets/audio/combat/missile-launch.ogg',
    './assets/audio/combat/explosion.ogg',
    './assets/audio/combat/gunfire-single-long.ogg',
    './assets/audio/combat/propulsion-loop.ogg',
  './assets/audio/music/eclipse-orbital-ascension.ogg',
  './assets/audio/music/eclipse-silent-orbit.ogg',
  './assets/audio/music/eclipse-contact-beyond.ogg',
  './assets/audio/music/eclipse-last-transmission.ogg',
  './assets/audio/music/mission-accomplished.ogg',
  './assets/audio/music/mission-compromised.ogg',
  `./narrative-archive.css?v=${VERSION}`,
  `./narrative-archive.js?v=${VERSION}`,
  `./narrative-campaign.js?v=${VERSION}`,
  `./narrative-comms.css?v=${VERSION}`,
  `./narrative-comms.js?v=${VERSION}`,
  `./narrative-data.js?v=${VERSION}`,
  `./narrative-progress.js?v=${VERSION}`,
  `./narrative-reader.css?v=${VERSION}`,
  `./narrative-reader.js?v=${VERSION}`,
  `./narrative-reports.js?v=${VERSION}`,
  `./narrative-runtime.js?v=${VERSION}`,
  './assets/maps/global-deep-space.webp',
  './assets/maps/global-notional-earth-surface.jpg',
  './assets/maps/oa-arctic-basemap.webp',
  './assets/maps/oa-kestrel-basemap.webp',
  './assets/maps/oa-mirage-overscan.webp',
  './assets/maps/oa-tempest-overscan.webp',
  './assets/maps/oa-vantage-overscan.webp',
  './assets/maps/oa-verdant-overscan.webp',
  './assets/narrative/comics/com-ecl-in.webp',
  './assets/narrative/comics/com-ecl-out.webp',
  './assets/narrative/comics/com-ecl-out-p02.webp',
  './assets/narrative/comics/com-ecl-out-p03.webp',
  './assets/narrative/comics/com-ecl-out-p04.webp',
  './assets/narrative/comics/wraith-trail.webp',
  './assets/narrative/comics/com-kes-in.webp',
  './assets/narrative/comics/com-kes-out.webp',
  './assets/narrative/comics/com-mir-in.webp',
  './assets/narrative/comics/com-mir-out.webp',
  './assets/narrative/comics/com-pol-in.webp',
  './assets/narrative/comics/com-pol-out.webp',
  './assets/narrative/comics/com-tem-in.webp',
  './assets/narrative/comics/com-tem-out.webp',
  './assets/narrative/comics/com-van-in.webp',
  './assets/narrative/comics/com-van-out.webp',
  './assets/narrative/comics/com-ver-in.webp',
  './assets/narrative/comics/com-ver-out.webp',
  './assets/narrative/portraits/aegis.webp',
  './assets/narrative/portraits/cole.webp',
  './assets/narrative/portraits/mercer.webp',
  './assets/narrative/portraits/reyes.webp',
  './assets/narrative/portraits/voss.webp',
];
/* END CI159 NARRATIVE OFFLINE INVENTORY */

/* CI162 COMMERCIAL A1 // RETAINED OFFLINE ASSETS */
CORE.push(
  "./assets/maps/global-earth-atlas/earth-000.webp",
  "./assets/maps/global-earth-atlas/earth-015.webp",
  "./assets/maps/global-earth-atlas/earth-030.webp",
  "./assets/maps/global-earth-atlas/earth-045.webp",
  "./assets/maps/global-earth-atlas/earth-060.webp",
  "./assets/maps/global-earth-atlas/earth-075.webp",
  "./assets/maps/global-earth-atlas/earth-090.webp",
  "./assets/maps/global-earth-atlas/earth-105.webp",
  "./assets/maps/global-earth-atlas/earth-120.webp",
  "./assets/maps/global-earth-atlas/earth-135.webp",
  "./assets/maps/global-earth-atlas/earth-150.webp",
  "./assets/maps/global-earth-atlas/earth-165.webp",
  "./assets/maps/global-earth-atlas/earth-180.webp",
  "./assets/maps/global-earth-atlas/earth-195.webp",
  "./assets/maps/global-earth-atlas/earth-210.webp",
  "./assets/maps/global-earth-atlas/earth-225.webp",
  "./assets/maps/global-earth-atlas/earth-240.webp",
  "./assets/maps/global-earth-atlas/earth-255.webp",
  "./assets/maps/global-earth-atlas/earth-270.webp",
  "./assets/maps/global-earth-atlas/earth-285.webp",
  "./assets/maps/global-earth-atlas/earth-300.webp",
  "./assets/maps/global-earth-atlas/earth-315.webp",
  "./assets/maps/global-earth-atlas/earth-330.webp",
  "./assets/maps/global-earth-atlas/earth-345.webp",
  "./assets/maps/oa-tempest-approved.png",
  "./assets/routes/verdant/verdant-road-network.png",
  "./terrain/coast/coast_beach.webp",
  "./terrain/coast/coast_harbor.webp",
  "./terrain/coast/coast_rocky.webp",
  "./terrain/desert/desert_dunes.webp",
  "./terrain/desert/desert_flat.webp",
  "./terrain/desert/desert_wadi.webp",
  "./terrain/forest/forest_clearing.webp",
  "./terrain/forest/forest_dense.webp",
  "./terrain/forest/forest_mixed.webp",
  "./terrain/mountain/mountain_peak.webp",
  "./terrain/mountain/mountain_ridgeline.webp",
  "./terrain/mountain/mountain_slope.webp",
  "./terrain/plains/plains_dirtroad.webp",
  "./terrain/plains/plains_farmland.webp",
  "./terrain/plains/plains_grassland.webp",
  "./terrain/urban/urban_downtown.webp",
  "./terrain/urban/urban_industrial.webp",
  "./terrain/urban/urban_suburban.webp",
  "./terrain/water/water_island.webp",
  "./terrain/water/water_ocean.webp",
  "./terrain/water/water_shallows.webp",
);

self.addEventListener('install',e=>{
    e.waitUntil((async()=>{
        try {
            const cache=await caches.open(CACHE);
            const urls=[...new Set(
                [...CORE,...CI_OFFLINE_AUDIO,...CI_OFFLINE_NARRATIVE].map(
                    path=>new URL(path,self.registration.scope).href
                )
            )];
            const batchSize=3;
            for(let i=0;i<urls.length;i+=batchSize){
                await cache.addAll(
                    urls.slice(i,i+batchSize).map(
                        url=>new Request(url,{cache:"reload"})
                    )
                );
            }
            for(const url of urls){
                const response=await cache.match(url);
                if(!response||response.status!==200){
                    throw new Error('Incomplete offline cache: '+url);
                }
            }
        } catch(error) {
            await caches.delete(CACHE);
            throw error;
        }
    })());
});

self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith('contact-imminent-')&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});

/* CI PWA CACHE DEV1 // LOCAL MEDIA RANGE DELIVERY */

function ciCacheableMedia(url){
  return url.origin===self.location.origin &&
    url.pathname.startsWith(new URL('./assets/audio/',self.registration.scope).pathname) &&
    /\.(ogg|wav|m4a|mp3|aac|mp4|webm)$/i.test(url.pathname);
}

async function ciCachePut(cache,key,response){
  try{
    await cache.put(key,response);
    return true;
  }catch(_){
    return false;
  }
}

async function ciMediaRange(request){
  const range=request.headers.get('range')||'';
  const match=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());

  if(!match||(!match[1]&&!match[2]))return fetch(request);

  try{
    const cache=await caches.open(CACHE);
    const headers=new Headers(request.headers);

    headers.delete('range');
    headers.delete('if-range');

    const fullRequest=new Request(request.url,{
      method:'GET',
      headers,
      credentials:request.credentials,
      mode:'same-origin'
    });

    const full=await cache.match(fullRequest);

    if(!full||full.status!==200)return fetch(request);

    if(request.headers.has('if-range'))return fetch(request);

    const blob=await full.blob();
    const size=blob.size;
    let start,end;

    if(!match[1]){
      const suffix=Number(match[2]);

      if(!Number.isSafeInteger(suffix)||suffix<=0){
        return fetch(request);
      }

      start=Math.max(0,size-suffix);
      end=size-1;
    }else{
      start=Number(match[1]);
      end=match[2]?Number(match[2]):size-1;

      if(!Number.isSafeInteger(start)||
         !Number.isSafeInteger(end)){
        return fetch(request);
      }
    }

    if(size===0||start>=size||start>end){
      return new Response(null,{
        status:416,
        headers:{
          'Content-Range':`bytes */${size}`,
          'Accept-Ranges':'bytes'
        }
      });
    }

    end=Math.min(end,size-1);

    const outputHeaders=new Headers(full.headers);

    outputHeaders.delete('Content-Encoding');
    outputHeaders.delete('Transfer-Encoding');
    outputHeaders.delete('Content-Length');
    outputHeaders.delete('Content-Range');

    outputHeaders.set('Accept-Ranges','bytes');
    outputHeaders.set('Content-Range',`bytes ${start}-${end}/${size}`);
    outputHeaders.set('Content-Length',String(end-start+1));

    return new Response(blob.slice(start,end+1),{
      status:206,
      statusText:'Partial Content',
      headers:outputHeaders
    });

  }catch(_){
    return fetch(request);
  }
}

/* END CI PWA CACHE DEV1 */

self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.protocol!=='http:'&&u.protocol!=='https:')return;

  if(e.request.mode==='navigate'){
    e.respondWith((async()=>{
      try{
        const r=await fetch(e.request,{cache:'no-store'});
        if(r&&r.ok){
          const c=await caches.open(CACHE);
          await ciCachePut(c,'./index.html',r.clone());
        }
        return r;
      }catch(_){
        return (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  if(e.request.method!=='GET')return;

  // Serve ranges only from complete cached audio responses.
  if(e.request.headers.has('range')){
    e.respondWith(
      ciCacheableMedia(u)
        ?ciMediaRange(e.request)
        :fetch(e.request)
    );
    return;
  }

  const sameOrigin=u.origin===self.location.origin;
  const isShell=sameOrigin&&(
    /\/narrative-[a-z-]+\.(?:js|css)$/.test(u.pathname)||
    u.pathname.endsWith('/styles.css')||
    u.pathname.endsWith('/eclipse.css')||
    u.pathname.endsWith('/eclipse-weapon-indicator.js')||
        u.pathname.endsWith('/eclipse-propulsion.js')||
        u.pathname.endsWith('/eclipse-rcs.js')||
        u.pathname.endsWith('/eclipse-effects.js')||
        u.pathname.endsWith('/eclipse-enemy-offense.js')||
        u.pathname.endsWith('/eclipse-enemy-projectiles.js')||
        ((u.pathname.endsWith('/eclipse-integrity.js') || u.pathname.endsWith('/eclipse-ewo.js')) || u.pathname.endsWith('/eclipse-durability.js'))||
        u.pathname.endsWith('/eclipse.js')||
    u.pathname.endsWith('/eclipse-flight.js')||
    u.pathname.endsWith('/eclipse-renderer.js')||
    u.pathname.endsWith('/eclipse-targeting.js')||
    u.pathname.endsWith('/eclipse-contacts.js')||
    u.pathname.endsWith('/eclipse-encounters.js')||
    u.pathname.endsWith('/eclipse-engagement.js')||
    u.pathname.endsWith('/eclipse-triggers.js')||
    u.pathname.endsWith('/eclipse-weapons.js')||u.pathname.endsWith('/eclipse-acquisition.js')||
    u.pathname.endsWith('/eclipse-combat.css')||
    u.pathname.endsWith('/eclipse-contacts.css')||
    u.pathname.endsWith('/controller.js')||u.pathname.endsWith('/controller-menu.js')||u.pathname.endsWith('/game.js')||
    u.pathname.endsWith('/manifest.webmanifest')||
    u.pathname.endsWith('/sw.js')
  );

  if(isShell){
    e.respondWith((async()=>{
      try{
        const r=await fetch(e.request,{cache:'no-store'});
        if(r&&r.ok){
          const c=await caches.open(CACHE);
          await ciCachePut(c,e.request,r.clone());
        }
        return r;
      }catch(_){
        return (await caches.match(e.request)) || Response.error();
      }
    })());
    return;
  }

  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(async r=>{
    if(r&&r.status===200&&sameOrigin){
      const c=await caches.open(CACHE);
      await ciCachePut(c,e.request,r.clone());
    }
    return r;
  })));
});
