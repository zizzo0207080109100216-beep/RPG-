function aTrQ(cor){
document.getElementById('quiz-screen').classList.remove('show');G.isEventActive=false;
if(cor){
G.know++;
let msg = `せいかい！<br/>きゅうめいの ちしきが ふかまった！<br/>(${G.know}/3)`;

// === アイテム獲得ロジックの追加 (最初の正解時のみ) ===
if (G.know === 1) { 
    // SI（ショップアイテム）リストから必要なアイテムを検索し、G.invに追加
    const itemsToGive = ['やくそう', 'こうきゅうやく', 'ちからのゆびわ']
        .map(name => SI.find(i => i.n === name))
        .filter(Boolean); // 見つからない場合は除外

    if (itemsToGive.length > 0) {
        itemsToGive.forEach(item => G.inv.push(item));
        msg += `<br/><br/>🎉 くんれんの おかげで<br/>**やくそう**、**こうきゅうやく**、**ちからのゆびわ**を てにいれた！`;
    }
}
// ===============================================

sMsg(msg);
}
else sMsg('ふせいかい...<br/>もういちど ちょうせんしよう');
}
// ... (中略：キー入力ロジックの定義) ...

function initializeGame() {
    // 最初のマップ描画とステータス更新
    rMap();
    uStat();
    
    // ゲーム開始イベントの実行
    startGameEvent();
}

// DOMContentLoaded: HTML要素が完全に読み込まれた後に実行する
document.addEventListener('DOMContentLoaded', () => {
    // スクリプトの実行を少し遅延させ、DOMの準備が確実に整うようにする（特にモバイル環境での保険）
    setTimeout(() => {
        try {
            if (document.getElementById('map')) {
                initializeGame();
            } else {
                console.error("Critical Error: Map element not found.");
                document.getElementById('message-text').innerHTML = '<span style="color:red">エラー: マップ要素がみつかりません。</span>';
            }
        } catch(err) {
            console.error('Initialization Error:', err);
            // エラーが発生した場合、メッセージ欄にその内容を表示してデバッグを助ける
            const errorMsg = `ゲームかいしに しっぱいしました。エラー: ${err.name} - ${err.message}`;
            const msgElement = document.getElementById('message-text');
            if (msgElement) {
                 msgElement.innerHTML = `<div style="color:red">${errorMsg}</div>`;
            } else {
                alert(errorMsg); // メッセージ要素がない場合はアラート
            }
        }
    }, 100);
});
// 以前の setTimeout の呼び出し部分は削除されます。
</script>
</body>
</html>