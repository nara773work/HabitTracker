import React from 'react';
import { createRoot } from 'react-dom/client';
import TreeGrowth from './TreeGrowth.jsx';

document.querySelectorAll('[data-tree-growth]').forEach((element) => {
    createRoot(element).render(
    <TreeGrowth
        ringCount={element.dataset.ringCount}
        targetDays={element.dataset.targetDays}
        completedToday={element.dataset.completedToday === '1'}
        status={element.dataset.status}
        recoveryCount={Number(element.dataset.recoveryCount)}
        missedDays={Number(element.dataset.missedDays)}
    />
);
});

// コード読解です。以下はコードとは関係ありません。


// Reactが使えるようにライブラリをインポート
// Dom操作できるようにライブラリをインポート
// 自作コンポーネントを読み込む

// data-tree-grouthという属性を持つHTML要素を探す
// その属性にTreeGrouthというコンポーネントを配置する
// そのコンポーネントにはHTMLから変数を受け取り、propsとして値を受け取る