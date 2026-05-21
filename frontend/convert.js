const fs = require('fs');

function htmlToTsx(htmlContent, componentName) {
    let bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let body = bodyMatch ? bodyMatch[1] : '';
    
    // Convert class to className
    body = body.replace(/ class=/g, ' className=');
    // Convert HTML comments
    body = body.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
    // Ensure img, input, hr, br are self-closing
    body = body.replace(/<(img|input|hr|br)([^>]*?)(?<!\/)>/g, '<$1$2 />');
    // Remove script tags
    body = body.replace(/<script[\s\S]*?<\/script>/g, '');
    // Convert style attributes
    body = body.replace(/style="([^"]*)"/g, (match, p1) => {
        const styles = p1.split(';').filter(s => s.trim() !== '').map(s => {
            const [key, value] = s.split(':').map(str => str.trim());
            // Camel case the key
            const camelKey = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
            return `${camelKey}: '${value}'`;
        }).join(', ');
        return `style={{ ${styles} }}`;
    });
    // Convert a href to Link
    body = body.replace(/<a([^>]*?)href="([^"]*)"([^>]*?)>/g, '<Link$1href="$2"$3>');
    body = body.replace(/<\/a>/g, '</Link>');
    
    return `import React from 'react';
import Link from 'next/link';

export default function ${componentName}() {
  return (
    <>
      ${body}
    </>
  );
}
`;
}

const landing = fs.readFileSync('landing.html', 'utf8');
const dashboard = fs.readFileSync('dashboard.html', 'utf8');

fs.writeFileSync('src/app/page.tsx', htmlToTsx(landing, 'LandingPage'));
fs.mkdirSync('src/app/result', { recursive: true });
fs.writeFileSync('src/app/result/page.tsx', htmlToTsx(dashboard, 'ResultDashboard'));

console.log('Conversion successful!');
