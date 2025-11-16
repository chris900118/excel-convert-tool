// --- 这是 "src/CodeViewer.tsx" 的全部内容 (V1.3) ---
// 这是一个用于显示代码高亮的可重用组件

import React from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
// 仅注册需要的语言，避免引入所有 Prism 语言包
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
// 主题保持不变
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

// 按需注册语言（当前仅用到 json）
SyntaxHighlighter.registerLanguage('json', json);

interface CodeViewerProps {
  codeString: string;
  language: string;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ codeString, language }) => {
  return (
    <SyntaxHighlighter
      language={language}
      style={oneLight}
      customStyle={{
        borderRadius: '4px',
        border: '1px solid #e8e8e8',
        padding: '16px',
        fontSize: '13px',
        marginTop: '16px' // V1.3 新增：与上方表格保持间距
      }}
      showLineNumbers={true} // V1.3 新增：显示行号
    >
      {codeString}
    </SyntaxHighlighter>
  );
};

export default CodeViewer;