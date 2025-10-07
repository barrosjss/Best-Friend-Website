import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';

// Custom components for MDX content
export const components: MDXComponents = {
  // Override default HTML elements
  h1: ({ children }) => (
    <h1 className="text-3xl font-semibold mt-8 mb-4">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-semibold mt-6 mb-3">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-medium mt-4 mb-2">{children}</h3>
  ),
  p: ({ children }) => <p className="mb-4 leading-relaxed">{children}</p>,
  a: ({ href, children }) => {
    const isExternal = href?.startsWith('http');
    const className = "text-blue-400 hover:text-blue-300 underline";
    
    if (isExternal) {
      return (
        <a 
          href={href} 
          className={className}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }
    
    return (
      <Link href={href || '#'} className={className}>
        {children}
      </Link>
    );
  },
  ul: ({ children }) => (
    <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-6 mb-4 space-y-2">{children}</ol>
  ),
  li: ({ children }) => <li className="pl-2">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-gray-600 pl-4 italic text-gray-300 my-4">
      {children}
    </blockquote>
  ),
  code: ({ children, className }) => (
    <code className={`bg-gray-800 text-gray-100 px-1.5 py-0.5 rounded text-sm ${className || ''}`}>
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="bg-gray-900 p-4 rounded-md overflow-x-auto my-4 text-sm">
      {children}
    </pre>
  ),
  // Add more custom components as needed
};

// Re-export for convenience
export default components;
