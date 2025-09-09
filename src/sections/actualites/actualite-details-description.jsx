import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

export function ActualiteDetailsDescription({ description, sx }) {
  return (
    <div
      style={{
        padding: 24,
        '& p, li, ol, table': {
          typography: 'body2',
        },
        '& table': {
          marginTop: 16,
          maxWidth: 640,
          '& td': { paddingLeft: 16, paddingRight: 16 },
          '& td:first-of-type': { color: 'text.secondary' },
          'tbody tr:nth-of-type(odd)': { backgroundColor: 'transparent' },
        },
        ...sx,
      }}
    >
      <ReactMarkdown
        children={description}
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
      />
    </div>
  );
}
