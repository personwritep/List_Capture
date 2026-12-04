// ==UserScript==
// @name        List Capture
// @namespace        http://tampermonkey.net/
// @version        0.4
// @description        ページ上の「li要素」のリスト表を CSVファイル化する 「Shift+左Click」
// @author        Ameba Blog User
// @match        https://*/*
// @grant        none
// @updateURL        https://github.com/personwritep/List_Capture/raw/main/List_Capture.user.js
// @downloadURL        https://github.com/personwritep/List_Capture/raw/main/List_Capture.user.js
// ==/UserScript==


let depth=0; // 列データの取得モード

env();

function env(){
    let panel=
        '<div id="cap_panel">'+
        '<button class="get_ul">CSVに保存</button>'+
        '<button class="select_depth">S</button>'+
        '<button class="cap_close">✖</button>'+
        '<style>'+
        '#cap_panel { position: absolute; top: 0; left: 0; z-index: 100; width: 156px; '+
        'padding: 4px 8px; border: 1px solid #aaa; background: #e6f3f7; '+
        'justify-content: space-between; display: none; } '+
        '.get_ul, .select_depth, .cap_close { font: normal 16px/22px Meiryo; '+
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
    let select_depth=document.querySelector('.select_depth');
    if(select_depth){
        if(depth==0){
            select_depth.textContent='S'; }
        else if(depth==1){
            select_depth.textContent='D'; }
        else{
            select_depth.textContent='E'; }


        select_depth.onclick=()=>{
            if(depth==0){
                depth=1;
                select_depth.textContent='D'; }
            else if(depth==1){
                depth=2;
                select_depth.textContent='E'; }
            else{
                depth=0;
                select_depth.textContent='S'; }}}


    let get_ul=document.querySelector('.get_ul');
    if(get_ul){
        get_ul.onclick=()=>{
            if(depth==0){
                get_list0(list); }
            else if(depth==1){
                get_list1(list); }
            else if(depth==2){
                get_list2(list); }}}


    let cap_close=document.querySelector('.cap_close');
    let cap_panel=document.querySelector('#cap_panel');
    let select_ul=document.querySelector('.select_ul');
    if(cap_close && cap_panel){
        cap_close.onclick=()=>{
            cap_panel.style.display='none';
            if(select_ul){
                select_ul.classList.remove('select_ul'); }}}

} // panel_action()



function get_list0(list){
    let items=[...list.children]; // liの配列

    let rows=items.map((item)=>{ // mapで配列（各行）を作る

        let childArray=[...item.children]; // li直下の子要素を配列化（span, p, div などを取得）
        let content_item=childArray.map((elem)=>{

            let cleanText=elem.textContent
            .replace(/\s+/g, ' ') // 改行・連続空白をスペース1つに
            .replace(/(\d),(\d)/g, '$1$2') // 数字に挟まれたカンマ（1,000 など）を削除
            .trim()
            .replace(/"/g, '""');

            if(cleanText.includes(',')){
                return `"${cleanText}"`; }
            else{
                return `${cleanText}`; }
        });

        return content_item.join(',');
    });


    let csv='\uFEFF' + rows.join('\n'); // 変換後の rows を使ってCSVを作成
    let blob=new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    let a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='list_export.csv';
    a.click();

} //get_list0()



function get_list1(list){ // li の中の複数要素 を「別々の列（A列, B列...）」として出力
    let items=[...list.children]; // li要素の配列

    let rows=items.map((item)=>{ // mapで配列（各行）を作る
        let col_items=[...item.children]; // li直下の子要素を配列化（span, p, div などを取得）

        let cols=Array.from(col_items).map(col=>{ // mapで配列（各列）を作る
            let elems=[...col.children]; // col直下の子要素を配列化（span, p, div などを取得）

            let cols_inner=Array.from(elems).map(elems_in=>{

                let cleanText=elems_in.textContent
                .replace(/\s+/g, ' ') // 改行・連続空白をスペース1つに
                .replace(/(\d),(\d)/g, '$1$2') // 数字に挟まれたカンマ（1,000 など）を削除
                .trim()
                .replace(/"/g, '""');

                return `${cleanText}`;
            });

            return cols_inner.join(',');
        });

        return cols.join(',');
    });


    let csv='\uFEFF' + rows.join('\n'); // 変換後の rows を使ってCSVを作成
    let blob=new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    let a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='list_export.csv';
    a.click();

} //get_list1()




function get_list2(list){
    let extractTexts=(element)=>{ // 要素を掘り下げてテキストの配列を返す再帰関数
        if(element.tagName==='A'){ // aタグならその子要素を展開
            return [...element.children].flatMap(child=>extractTexts(child)); }

        if(element.children.length===0){ // 子要素を持たない末端要素の場合
            let cleanText=element.textContent
            .replace(/\s+/g, ' ') // 改行・連続空白をスペース1つに
            .replace(/(\d),(\d)/g, '$1$2') // 数字に挟まれたカンマを削除
            .trim()
            .replace(/"/g, '""');

            if(cleanText===''){ // 文字が空（<img>,<br>など）なら、空配列を返して列を作らない
                return []; }
            if(cleanText.includes(',')){
                return [`"${cleanText}"`]; }
            else{
                return [cleanText]; }
        }

        // 子要素を持つ場合は、更に下階層へ掘り下げる
        return [...element.children].flatMap(child=>extractTexts(child));
    };

    let items=[...list.children]; // li要素の配列

    let rows=items.map(item=>{
        let cols=[...item.children].flatMap(col=>extractTexts(col));
        return cols.join(',');
    });


    let csv='\uFEFF' + rows.join('\n');
    let blob=new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    let a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='list_export.csv';
    a.click();

} //get_list2()

