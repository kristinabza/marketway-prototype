// предлоги и союзы не остаются в конце строки
(()=>{const re=/(?<=^|[\s(«])(в|во|и|к|ко|с|со|у|о|об|а|но|на|по|за|из|от|до|не|ни|для|без|под|при|что|как|мы|вы) /gi;
function fix(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n=root.nodeType==3?root:w.nextNode();while(n){if(!n.parentElement?.closest('script,style,textarea,option,svg'))n.nodeValue=n.nodeValue.replace(re,'$1\u00a0');n=w.nextNode()}}
fix(document.body);new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(fix))).observe(document.body,{childList:true,subtree:true})})();
