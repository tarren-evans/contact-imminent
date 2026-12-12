/* CONTACT IMMINENT // NARRATIVE READER
 * Shared campaign comic presentation.
 * Explicit lifecycle. No polling or automatic advancement.
 */
(function(root){
    'use strict';

    function createReader(options){
        options = options || {};

        const data = options.data;
        const doc = options.document;

        if(!data || !data.comics || !data.characters){
            throw new Error('Narrative data unavailable');
        }

        if(!doc || !doc.createElement){
            throw new Error('Document unavailable');
        }

        let active = null;
        let overlay = null;
        let previousFocus = null;

        function element(tag,className,text){
            const node = doc.createElement(tag);

            if(className) node.className = className;

            if(text !== undefined){
                node.textContent = String(text);
            }

            return node;
        }

        function button(text,handler){
            const node = element(
                'button','ci-narrative-button',text
            );

            node.type = 'button';
            node.addEventListener('click',handler);

            return node;
        }

        function snapshot(){
            if(!active) return null;

            return {
                id:active.id,
                page:active.page,
                pages:active.pages,
                replay:active.replay
            };
        }

        function isActive(){
            return active !== null;
        }

        function finish(reason){
            if(!active) return false;

            const current = active;
            const result = {
                id:current.id,
                replay:current.replay,
                reason:reason
            };

            active = null;

            doc.removeEventListener('keydown',onKey,true);

            if(overlay){
                overlay.remove();
                overlay = null;
            }

            const restore = previousFocus;
            previousFocus = null;

            if(restore && restore.isConnected &&
               typeof restore.focus === 'function'){
                restore.focus();
            }

            if(typeof current.onClose === 'function'){
                current.onClose(result);
            }

            return true;
        }

        /* CI158 INDEPENDENT COMIC ARTWORK ALIGNMENT */
        function alignCompositeArtwork(artwork,image,comic){
            if(!artwork || !image || !comic){
                return false;
            }

            if(!Array.isArray(comic.panels) ||
               comic.panels.length !== 2){
                return false;
            }

            if(!image.naturalWidth ||
               !image.naturalHeight ||
               image.naturalWidth !== image.naturalHeight*2){
                return false;
            }

            if(typeof root.CSS === 'undefined' ||
               typeof root.CSS.supports !== 'function' ||
               !root.CSS.supports('container-type','size') ||
               !root.CSS.supports('width','1cqh')){
                return false;
            }

            if(artwork.querySelector(
                '.ci-narrative-art-grid'
            )){
                return true;
            }

            const grid = element(
                'div','ci-narrative-art-grid'
            );

            const source = image.currentSrc || image.src;

            if(!source){
                return false;
            }

            for(let index=0;index<2;index++){
                const cell = element(
                    'div','ci-narrative-art-cell'
                );

                const panel = element(
                    'div','ci-narrative-art-panel'
                );

                panel.setAttribute('role','img');

                panel.setAttribute(
                    'aria-label',
                    comic.title+' // Illustrated panel '+(index+1)
                );

                panel.style.backgroundImage =
                    'url('+JSON.stringify(source)+')';

                panel.style.backgroundPosition =
                    index===0
                        ? 'left center'
                        : 'right center';

                cell.appendChild(panel);
                grid.appendChild(cell);
            }

            artwork.appendChild(grid);

            artwork.classList.add(
                'ci-narrative-artwork-aligned'
            );

            image.hidden = true;

            return true;
        }
        /* END CI158 INDEPENDENT COMIC ARTWORK ALIGNMENT */

        function render(){
            if(!active || !overlay) return;

            const current = active;
            const comic = data.comics[current.id];
            const ending = current.id === 'COM-ECL-OUT';
            const eclipseComic = ending || current.id === 'COM-ECL-IN';
            const renderedPage = current.page;
            const finalPage = ending && renderedPage === current.pages-1;

            overlay.textContent = '';

            const frame = element(
                'section','ci-narrative-frame'
            );

            if(eclipseComic){
                frame.classList.add('ci-narrative-eclipse-frame');
            }

            const header = element(
                'header','ci-narrative-header'
            );

            const heading = element('div');

            heading.appendChild(element(
                'div','ci-narrative-eyebrow',
                current.replay
                    ? 'ISDC // INTELLIGENCE ARCHIVE'
                    : 'ISDC // CAMPAIGN NARRATIVE'
            ));

            const title = element(
                'h2','ci-narrative-title',
                comic.title
            );

            title.id = 'ci-narrative-reader-title';

            heading.appendChild(title);
            header.appendChild(heading);

            header.appendChild(element(
                'div','ci-narrative-counter',
                String(current.page+1).padStart(2,'0')+
                ' / '+String(current.pages).padStart(2,'0')
            ));

            frame.appendChild(header);

            const body = element(
                'div','ci-narrative-body'
            );

            {
                const artwork = element(
                    'div','ci-narrative-artwork'
                );

                /* CI158 CONTEXTUAL OA BACKGROUND */
                const backgroundOA = /^COM-(KES|VAN|VER|MIR|TEM|POL|ECL)-(IN|OUT)$/.exec(current.id);
                if(backgroundOA){
                    artwork.classList.add(
                        'ci-narrative-contextual',
                        'ci-narrative-contextual-' +
                            backgroundOA[1].toLowerCase()
                    );
                }
                /* END CI158 CONTEXTUAL OA BACKGROUND */

                const image = element(
                    'img','ci-narrative-image'
                );

                image.alt = comic.title+
                    ' — two illustrated panels';

                image.addEventListener('error',()=>{
                    const grid = artwork.querySelector(
                        '.ci-narrative-art-grid'
                    );

                    if(grid){
                        grid.remove();
                    }

                    artwork.classList.remove(
                        'ci-narrative-artwork-aligned'
                    );

                    image.hidden = true;

                    if(!artwork.querySelector(
                        '.ci-narrative-art-error'
                    )){
                        artwork.appendChild(element(
                            'div','ci-narrative-art-error',
                            'Illustration unavailable'
                        ));
                    }
                });

                image.draggable = false;

                function alignLoadedArtwork(){
                    if(!active || active !== current ||
                       active.page !== renderedPage ||
                       !overlay ||
                       !artwork.isConnected){
                        return false;
                    }

                    return alignCompositeArtwork(
                        artwork,image,comic
                    );
                }

                image.addEventListener(
                    'load',alignLoadedArtwork
                );

                artwork.appendChild(image);
                body.appendChild(artwork);

                image.src = ending && renderedPage > 0
                    ? 'assets/narrative/comics/com-ecl-out-p'+
                      String(renderedPage+1).padStart(2,'0')+'.webp'
                    : comic.art;

                if(!ending || renderedPage===0){
                const dialogue = element(
                    'div','ci-narrative-dialogue'
                );

                comic.panels.forEach((panel,index)=>{
                    const character =
                        data.characters[panel.speaker];

                    const card = element(
                        'div','ci-narrative-dialogue-card'
                    );

                    card.appendChild(element(
                        'div','ci-narrative-speaker',
                        character.name.toUpperCase()
                    ));

                    card.appendChild(element(
                        'div','ci-narrative-line',
                        panel.text
                    ));

                    card.dataset.panel = String(index+1);

                    dialogue.appendChild(card);
                });

                body.appendChild(dialogue);
                }else if(finalPage){
                    const status = element(
                        'div','ci-narrative-final-status ci-narrative-ending-status'
                    );

                    data.eclipseFinalStatus.forEach((line,index)=>{
                        status.appendChild(element(
                            'div',
                            index===0?'ci-narrative-loss':'ci-narrative-status-line',
                            line
                        ));
                    });

                    body.appendChild(status);
                }else{
                    const reserved = element(
                        'div','ci-narrative-ending-reserved'
                    );
                    reserved.setAttribute('aria-hidden','true');
                    body.appendChild(reserved);
                }
            }

            frame.appendChild(body);

            const footer = element(
                'footer','ci-narrative-footer'
            );

            const skip = button(
                current.replay ? 'CLOSE' : 'SKIP',
                ()=>finish(current.replay?'closed':'skipped')
            );

            const back = button('BACK',previous);
            back.disabled =
                current.page===0 && !adjacentComic(-1);

            const next = button(
                current.page+1<current.pages ||
                adjacentComic(1)
                    ? 'CONTINUE'
                    : 'DONE',
                advance
            );

            next.classList.add('ci-narrative-primary');

            footer.appendChild(skip);
            footer.appendChild(back);
            footer.appendChild(next);

            frame.appendChild(footer);
            overlay.appendChild(frame);

            {
                const loadedArtwork = frame.querySelector(
                    '.ci-narrative-artwork'
                );

                const loadedImage = loadedArtwork &&
                    loadedArtwork.querySelector(
                        '.ci-narrative-image'
                    );

                if(loadedImage && loadedImage.complete){
                    alignCompositeArtwork(
                        loadedArtwork,loadedImage,comic
                    );
                }
            }

            next.focus();
        }

        /* CI159 CONTINUOUS ARCHIVE READER */
        function adjacentComic(direction){
            if(!active || !active.replay ||
               !active.sequence){
                return null;
            }

            const index=active.sequence.indexOf(active.id);

            if(index<0)return null;

            const id=active.sequence[index+direction];

            if(!id)return null;

            if(typeof active.canVisit==='function' &&
               !active.canVisit(id)){
                return null;
            }

            return id;
        }

        function changeComic(direction){
            const id=adjacentComic(direction);

            if(!id)return false;

            const pages=id==='COM-ECL-OUT'?4:1;

            active={
                ...active,
                id,
                pages,
                page:direction<0?pages-1:0
            };

            render();

            if(typeof active.onVisit==='function'){
                active.onVisit(id);
            }

            return true;
        }
        /* END CI159 CONTINUOUS ARCHIVE READER */

        function advance(){
            if(!active) return false;

            if(active.page+1<active.pages){
                active.page++;
                render();
                return true;
            }

            if(changeComic(1))return true;

            return finish('completed');
        }

        function previous(){
            if(!active)return false;

            if(active.page===0){
                return changeComic(-1);
            }

            active.page--;
            render();
            return true;
        }

        function controls(){
            if(!overlay) return [];

            return Array.from(
                overlay.querySelectorAll('button')
            ).filter(node=>!node.disabled);
        }

        function moveFocus(direction){
            const nodes = controls();

            if(!nodes.length) return false;

            let index = nodes.indexOf(doc.activeElement);

            if(index<0){
                index = direction>0 ? -1 : 0;
            }

            index = (
                index+direction+nodes.length
            )%nodes.length;

            nodes[index].focus();

            return true;
        }

        function handleAction(action){
            if(!active) return false;

            switch(action){
                case 'left':
                case 'up':
                    moveFocus(-1);
                    break;

                case 'right':
                case 'down':
                    moveFocus(1);
                    break;

                case 'confirm':
                    if(controls().includes(doc.activeElement)){
                        doc.activeElement.click();
                    }else{
                        advance();
                    }
                    break;

                case 'back':
                    if(!previous()){
                        finish(
                            active.replay?'closed':'skipped'
                        );
                    }
                    break;

                case 'next':
                    advance();
                    break;

                case 'skip':
                    finish(
                        active.replay?'closed':'skipped'
                    );
                    break;

                default:
                    return false;
            }

            return true;
        }

        function onKey(event){
            if(!active) return;

            const keys = {
                ArrowLeft:'left',
                ArrowRight:'right',
                ArrowUp:'up',
                ArrowDown:'down',
                Enter:'confirm',
                ' ':'confirm',
                Escape:'back'
            };

            if(event.key==='Tab'){
                event.preventDefault();
                event.stopImmediatePropagation();
                moveFocus(event.shiftKey?-1:1);
                return;
            }

            if(Object.prototype.hasOwnProperty.call(
                keys,event.key
            )){
                event.preventDefault();
                event.stopImmediatePropagation();

                if(!event.repeat){
                    handleAction(keys[event.key]);
                }
            }
        }

        function open(id,settings){
            settings = settings || {};

            if(active) return false;

            if(!Object.prototype.hasOwnProperty.call(
                data.comics,id
            )){
                return false;
            }

            if(!doc.body) return false;

            previousFocus = doc.activeElement;

            active = {
                id:id,
                page:0,
                pages:id==='COM-ECL-OUT'?4:1,
                replay:settings.replay===true,
                onClose:settings.onClose,
                sequence:settings.replay===true &&
                    Array.isArray(settings.sequence) &&
                    settings.sequence.includes(id)
                        ? [...new Set(settings.sequence)].filter(
                            item=>Object.prototype.hasOwnProperty.call(
                                data.comics,item
                            )
                        )
                        : null,
                canVisit:settings.replay===true
                    ? settings.canVisit:null,
                onVisit:settings.replay===true
                    ? settings.onVisit:null
            };

            overlay = element(
                'div','ci-narrative-overlay'
            );

            overlay.id = 'ci-narrative-reader';
            overlay.setAttribute('role','dialog');
            overlay.setAttribute('aria-modal','true');

            overlay.setAttribute(
                'aria-labelledby',
                'ci-narrative-reader-title'
            );

            doc.body.appendChild(overlay);
            doc.addEventListener('keydown',onKey,true);

            render();

            return true;
        }

        return Object.freeze({
            open:open,
            advance:advance,
            previous:previous,
            close:()=>finish('closed'),
            skip:()=>finish('skipped'),
            isActive:isActive,
            snapshot:snapshot,
            handleAction:handleAction
        });
    }

    const api = Object.freeze({
        createReader:createReader
    });

    if(typeof module==='object' && module.exports){
        module.exports = api;
    }else{
        root.CI_NARRATIVE_READER = api;
    }
})(typeof globalThis!=='undefined'?globalThis:this);
