/* CONTACT IMMINENT // INTELLIGENCE ARCHIVE
 * Read-only access to earned narrative content.
 * Explicit controller and comic replay adapters.
 * No gameplay writes. Read acknowledgements delegated to progression.
 */
(function(root){
    'use strict';

    function createArchive(options){
        options = options || {};

        const data = options.data;
        const progress = options.progress;
        const reports = options.reports;
        const doc = options.document;
        const replayComic = options.replayComic;

        if(!data || !data.comics || !data.reports){
            throw new Error('Narrative data unavailable');
        }

        if(!progress ||
           typeof progress.hasComic!=='function'){
            throw new Error('Narrative progression unavailable');
        }

        if(!reports ||
           typeof reports.get!=='function' ||
           typeof reports.list!=='function'){
            throw new Error('Intelligence reports unavailable');
        }

        if(!doc ||
           typeof doc.createElement!=='function'){
            throw new Error('Document unavailable');
        }

        if(typeof replayComic!=='function'){
            throw new Error('Comic replay adapter unavailable');
        }

        let active = false;
        let suspended = false;
        let overlay = null;
        let panel = null;
        let previousFocus = null;
        let onClose = null;
        let tab = 'reports';
        let reportId = null;
        let buttons = [];
        let focusIndex = 0;
        let generation = 0;

        function element(tag,className,text){
            const node = doc.createElement(tag);

            if(className) node.className = className;

            if(text!==undefined){
                node.textContent = String(text);
            }

            return node;
        }

        function snapshot(){
            return {
                active,
                suspended,
                tab,
                reportId,
                focusIndex,
                reportCount:reports.list().length,
                comicCount:Object.keys(data.comics)
                    .filter(id=>progress.hasComic(id))
                    .length
            };
        }

        function focusAt(index){
            if(!buttons.length) return false;

            focusIndex = (
                index%buttons.length+buttons.length
            )%buttons.length;

            const button = buttons[focusIndex];

            if(typeof button.focus==='function'){
                button.focus();
            }

            return true;
        }

        function button(parent,label,action,className){
            const node = element(
                'button',
                'ci-archive-button '+(className||''),
                label
            );

            node.type = 'button';

            node.addEventListener('focus',()=>{
                const index = buttons.indexOf(node);

                if(index>=0) focusIndex=index;
            });

            node.addEventListener('click',()=>{
                if(active && !suspended){
                    action();
                }
            });

            buttons.push(node);
            parent.appendChild(node);

            return node;
        }

        /* CI158 ARCHIVE UNREAD PRESENTATION */
        function unreadState(){
            if(typeof progress.unreadSnapshot!=="function"){
                return {reports:[],comics:[]};
            }

            return progress.unreadSnapshot();
        }

        function attachNewBadge(node,unread){
            if(!unread)return node;

            node.classList.add("ci-archive-has-new");

            const badge=element(
                "span","ci-archive-new-badge","NEW"
            );

            badge.setAttribute("aria-hidden","true");
            node.setAttribute(
                "aria-label",node.textContent+" // NEW"
            );

            node.appendChild(badge);
            return node;
        }

        function acknowledge(kind,id){
            if(typeof progress.markRead!=="function"){
                return false;
            }

            return progress.markRead(kind,id);
        }
        /* END CI158 ARCHIVE UNREAD PRESENTATION */

        function earnedComics(){
            return Object.keys(data.comics)
                .filter(id=>progress.hasComic(id))
                .map(id=>({
                    id,
                    title:data.comics[id].title||id,
                    mission:data.comics[id].mission
                }));
        }

        function heading(parent,text){
            parent.appendChild(element(
                'h3','ci-archive-heading',text
            ));
        }

        function render(){
            if(!active || suspended || !panel){
                return false;
            }

            panel.textContent = '';
            buttons = [];
            focusIndex = 0;

            panel.appendChild(element(
                'div',
                'ci-archive-channel',
                'ISDC // WATCHMAN TERMINAL'
            ));

            const title = element(
                'h2',
                'ci-archive-title',
                'INTELLIGENCE ARCHIVE'
            );

            title.id = 'ci-archive-title';
            panel.appendChild(title);

            const earnedReports = reports.list();
            const comics = earnedComics();
            const unread = unreadState();

            panel.appendChild(element(
                'div',
                'ci-archive-count',
                'INTELLIGENCE '+earnedReports.length+
                '/'+Object.keys(data.reports).length+
                '  //  STORY '+comics.length+
                '/'+Object.keys(data.comics).length
            ));

            const tabs = element(
                'div','ci-archive-tabs'
            );

            const reportTab = button(
                tabs,'INTELLIGENCE',
                ()=>selectTab('reports'),
                tab==='reports'?'ci-archive-selected':''
            );

            reportTab.setAttribute(
                'aria-pressed',String(tab==='reports')
            );

            const comicTab = button(
                tabs,'STORY ARCHIVE',
                ()=>selectTab('comics'),
                tab==='comics'?'ci-archive-selected':''
            );

            comicTab.setAttribute(
                'aria-pressed',String(tab==='comics')
            );

            attachNewBadge(
                reportTab,unread.reports.length>0
            );

            attachNewBadge(
                comicTab,unread.comics.length>0
            );

            panel.appendChild(tabs);

            const body = element(
                'div','ci-archive-body'
            );

            panel.appendChild(body);

            if(tab==='reports' && reportId){
                const report = reports.get(reportId);

                if(!report){
                    reportId=null;
                    return render();
                }

                body.appendChild(element(
                    'div','ci-archive-meta',
                    report.reportId+' // OA '+
                    report.chapter+' // '+report.analyst
                ));

                heading(body,report.title);

                body.appendChild(element(
                    'div','ci-archive-section',
                    'ASSESSMENT'
                ));

                body.appendChild(element(
                    'p','ci-archive-prose',
                    report.assessment
                ));

                body.appendChild(element(
                    'div','ci-archive-section',
                    'ANALYTICAL JUDGMENT'
                ));

                body.appendChild(element(
                    'p','ci-archive-prose',
                    report.judgment
                ));

                button(
                    body,'BACK TO REPORTS',
                    ()=>backToList()
                );
            }else if(tab==='reports'){
                let chapter=null;

                for(const report of earnedReports){
                    if(report.chapter!==chapter){
                        chapter=report.chapter;
                        heading(body,'OA '+chapter);
                    }

                    const entry=button(
                        body,
                        report.reportId+' | '+report.title,
                        ()=>openReport(report.mission),
                        'ci-archive-entry'
                    );

                    attachNewBadge(
                        entry,
                        unread.reports.includes(report.mission)
                    );
                }

                if(!earnedReports.length){
                    body.appendChild(element(
                        'p','ci-archive-empty',
                        'No intelligence reports collected.'
                    ));
                }

                if(earnedReports.length<
                   Object.keys(data.reports).length){
                    body.appendChild(element(
                        'p','ci-archive-empty',
                        'Additional intelligence unavailable.'
                    ));
                }
            }else{
                for(const comic of comics){
                    const entry=button(
                        body,
                        comic.title,
                        ()=>playComic(comic.id),
                        'ci-archive-entry'
                    );

                    attachNewBadge(
                        entry,
                        unread.comics.includes(comic.id)
                    );
                }

                if(!comics.length){
                    body.appendChild(element(
                        'p','ci-archive-empty',
                        'No story sequences unlocked.'
                    ));
                }

                if(comics.length<
                   Object.keys(data.comics).length){
                    body.appendChild(element(
                        'p','ci-archive-empty',
                        'Additional story sequences unavailable.'
                    ));
                }
            }

            button(
                panel,'RETURN',
                ()=>close('return'),
                'ci-archive-return'
            );

            focusAt(0);

            return true;
        }

        function selectTab(value){
            if(!active || suspended ||
               !['reports','comics'].includes(value)){
                return false;
            }

            tab=value;
            reportId=null;

            return render();
        }

        function openReport(id){
            if(!active || suspended ||
               !reports.get(id)){
                return false;
            }

            tab='reports';
            reportId=id;

            const rendered=render();

            if(rendered && acknowledge("reports",id)){
                return render();
            }

            return rendered;
        }

        function backToList(){
            if(!active || suspended) return false;

            reportId=null;

            return render();
        }

        function playComic(id){
            if(!active || suspended ||
               !Object.prototype.hasOwnProperty.call(
                   data.comics,id
               ) ||
               !progress.hasComic(id)){
                return false;
            }

            suspended=true;
            overlay.hidden=true;

            const token=++generation;

            function resume(){
                if(!active ||
                   token!==generation ||
                   !suspended){
                    return;
                }

                suspended=false;
                overlay.hidden=false;
                render();
            }

            try{
                const accepted=replayComic(id,resume);

                if(accepted!==true){
                    resume();
                    return false;
                }

                acknowledge("comics",id);

                if(active && !suspended){
                    render();
                }

                return true;
            }catch(error){
                resume();
                return false;
            }
        }

        function handleAction(action){
            if(!active || suspended) return false;

            switch(action){
                case 'up':
                case 'left':
                    return focusAt(focusIndex-1);

                case 'down':
                case 'right':
                    return focusAt(focusIndex+1);

                case 'confirm':
                    if(!buttons.length) return false;

                    buttons[focusIndex].click();
                    return true;

                case 'back':
                    if(reportId){
                        return backToList();
                    }

                    return close('back');

                default:
                    return false;
            }
        }

        function onKey(event){
            if(!active || suspended) return;

            const actions={
                ArrowUp:'up',
                ArrowDown:'down',
                ArrowLeft:'left',
                ArrowRight:'right',
                Escape:'back'
            };

            if(event.key==='Tab'){
                event.preventDefault();
                focusAt(
                    focusIndex+(event.shiftKey?-1:1)
                );
                return;
            }

            const action=actions[event.key];

            if(action && handleAction(action)){
                event.preventDefault();
            }
        }

        function open(settings){
            if(active) return false;

            settings=settings||{};

            const parent=settings.mount||doc.body;

            if(!parent ||
               typeof parent.appendChild!=='function'){
                return false;
            }

            previousFocus=doc.activeElement;
            onClose=typeof settings.onClose==='function'
                ?settings.onClose:null;

            tab=settings.tab==='comics'
                ?'comics':'reports';

            reportId=null;
            suspended=false;

            overlay=element(
                'div','ci-archive-overlay'
            );

            overlay.id='ci-narrative-archive';

            panel=element(
                'section','ci-archive-panel'
            );

            panel.setAttribute('role','dialog');
            panel.setAttribute('aria-modal','true');

            panel.setAttribute(
                'aria-labelledby','ci-archive-title'
            );

            overlay.appendChild(panel);
            parent.appendChild(overlay);

            active=true;
            generation++;

            doc.addEventListener('keydown',onKey);

            return render();
        }

        function close(reason){
            if(!active || suspended) return false;

            active=false;
            suspended=false;
            generation++;

            doc.removeEventListener('keydown',onKey);

            if(overlay) overlay.remove();

            overlay=null;
            panel=null;
            buttons=[];
            reportId=null;

            const restore=previousFocus;
            const callback=onClose;

            previousFocus=null;
            onClose=null;

            if(restore &&
               restore.isConnected!==false &&
               typeof restore.focus==='function'){
                restore.focus();
            }

            if(callback){
                callback(reason||'closed');
            }

            return true;
        }

        return Object.freeze({
            open,
            close,
            selectTab,
            openReport,
            playComic,
            handleAction,
            snapshot,
            isActive:()=>active,
            isSuspended:()=>suspended
        });
    }

    const api=Object.freeze({createArchive});

    if(typeof module==='object' && module.exports){
        module.exports=api;
    }else{
        root.CI_NARRATIVE_ARCHIVE=api;
    }
})(typeof globalThis!=='undefined'?globalThis:this);
