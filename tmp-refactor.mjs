import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dirs = ['src/app', 'src/components'];

const replacements = [
    // Backgrounds
    { from: /\bbg-black\b(?!(\/))/g, to: 'bg-background' },
    { from: /\bbg-zinc-950\b(?!(\/))/g, to: 'bg-background' },
    { from: /\bbg-zinc-900\b/g, to: 'bg-card' },
    
    // Borders
    { from: /\bborder-zinc-800\b/g, to: 'border-border' },
    { from: /\bborder-zinc-700\b/g, to: 'border-border' },
    
    // Text
    // Only replace text-white if it's NOT on a primary background (like buttons), 
    // but in MenzoHub, primary buttons are usually text-white, wait we must be careful with text-white.
    // If it's `text-white` on a transparent or dark background, we change it to text-foreground.
    // Let's rely on standard text-foreground for body texts.
    { from: /(?<!bg-primary.*)\btext-white\b/g, to: 'text-foreground' },
    { from: /\btext-zinc-500\b/g, to: 'text-text-secondary' },
    { from: /\btext-zinc-400\b/g, to: 'text-text-secondary' },
    { from: /\btext-zinc-300\b/g, to: 'text-foreground/80' },
    
    // Hovers
    { from: /\bhover:bg-zinc-900\b/g, to: 'hover:bg-section' },
    { from: /\bhover:bg-zinc-800\b/g, to: 'hover:bg-card' },
    { from: /\bhover:text-white\b/g, to: 'hover:text-primary' },
    
    // Specifics
    { from: /\bfocus:ring-white\b/g, to: 'focus:ring-foreground' }
];

function processFile(filePath) {
    // Skip this script itself
    if (filePath.endsWith('tmp-refactor.mjs')) return;
    if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;
    
    // We already manually did page.tsx and header.tsx
    if (filePath.includes('Header.tsx') || filePath.includes('globals.css') || filePath.includes('InstagramShop.tsx')) return;
    
    let content = fs.readFileSync(filePath, 'utf-8');
    let original = content;

    for (const { from, to } of replacements) {
        content = content.replace(from, to);
    }
    
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Updated ${filePath}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walkDir(fullPath);
        } else {
            processFile(fullPath);
        }
    }
}

dirs.forEach(d => walkDir(path.join(process.cwd(), d)));
console.log('Class mapping complete!');
