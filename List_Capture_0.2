// ==UserScript==
// @name        List Capture
// @namespace        http://tampermonkey.net/
// @version        0.2
// @description        ページ上の「li要素」のリスト表を CSVファイル化する 「Shift+左Click」
// @author        Ameba Blog User
// @match        https://*/*
// @grant        none
// @updateURL        https://github.com/personwritep/List_Capture/raw/main/List_Capture.user.js
// @downloadURL        https://github.com/personwritep/List_Capture/raw/main/List_Capture.user.js
// ==/UserScript==


env();

function env(){
    let panel=
        '<div id="cap_panel">'+
        '<button class="get_ul">CSVファイルに保存</button>'+
        '<button class="cap_close">✖</button>'+
        '<style>'+
        '#cap_panel { position: absolute; top: 0; left: 0; z-index: 100; width: 200px; '+
        'padding: 4px 8px; border: 1px solid #aaa; background: #e6f3f7; '+
        'justify-content: space-between; display: none; } '+
        '.get_ul, .cap_close { font: normal 16px/22px Meiryo; '+
        'padding: 3px 6px 1px; border: 1px solid #666; '+
        'border-radius: 3px; background: #fff; cursor: pointer; } '+
        '.select_ul { outline: 4px solid red; outline-offset: -2px; } '+
        '</style></div>';

    if(!document.querySelector('#cap_panel')){
        document.body.insertAdjacentHTML('beforeend', panel); }

} // env()



catch_key();

function catch_key(){

    document.addEventListener('pointerdown', catch_block, true);

    function catch_block(event){ // 周囲の要素の選択などを抑止
        let list=event.target.closest('ul,ol,menu');
        if(list){
            if(!event.shiftKey) return;
            event.preventDefault(); }}


    document.addEventListener('click', catch_list, true);

    function catch_list(event){ // リストを「Shift+左Click」で選択
        let list=event.target.closest('ul,ol,menu');
        if(list){
            if(!event.shiftKey) return;
            event.preventDefault();
            event.stopPropagation();

            document.querySelector('.select_ul')?.classList.remove('select_ul');
            list.classList.add('select_ul');

            let cap_panel=document.querySelector('#cap_panel');
            if(cap_panel){
                cap_panel.style.left=event.pageX+"px";
                cap_panel.style.top=(event.pageY- 50)+"px";
                cap_panel.style.display='flex';

                panel_action(list); }}

    } // catch_list()

} // catch_key()



function panel_action(list){
    let get_ul=document.querySelector('.get_ul');
    if(get_ul){
        get_ul.onclick=()=>{
            get_list(list);
        }}


    let cap_close=document.querySelector('.cap_close');
    let cap_panel=document.querySelector('#cap_panel');
    let select_ul=document.querySelector('.select_ul');
    if(cap_close && cap_panel){
        cap_close.onclick=()=>{
            cap_panel.style.display='none';
            if(select_ul){
                select_ul.classList.remove('select_ul'); }
        }}

} // panel_action()



function get_list(list){
    let items=[...list.children]; // liの配列

    let rows=items.map((item)=>{ // mapで配列（各行）を作る

        let childArray=[...item.children]; // li直下の子要素を配列化（span, p, div などを取得）
        let content_item=childArray.map((elem)=>{

            let cleanText=elem.textContent
            .replace(/\s+/g, ' ') // 改行・連続空白をスペース1つに
            .replace(/(\d),(\d)/g, '$1$2') // 数字に挟まれたカンマ（1,000 など）を削除
            .trim()
            .replace(/"/g, '""');

            return `${cleanText}`;
        });

        return content_item.join(',');
    });


    let csv='\uFEFF' + rows.join('\n'); // 変換後の rows を使ってCSVを作成
    let blob=new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    let a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='list_export.csv';
    a.click();

} //get_list()
