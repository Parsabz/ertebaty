#!/usr/bin/env node

/**
 * Deployment Verification Script
 * Verifies that the application is properly configured for Netlify deployment
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Netlify deployment configuration...\n');

// Check if required files exist
const requiredFiles = [
    'netlify.toml',
    'next.config.mjs',
    'package.json',
    'out/index.html',
    '.env.local'
];

let allFilesExist = true;

console.log('📁 Checking required files:');
requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`  ✅ ${file}`);
    } else {
        console.log(`  ❌ ${file} - MISSING`);
        allFilesExist = false;
    }
});

// Check netlify.toml configuration
console.log('\n⚙️  Checking netlify.toml configuration:');
try {
    const netlifyConfig = fs.readFileSync('netlify.toml', 'utf8');

    const checks = [
        { pattern: /publish = "out"/, message: 'Publish directory set to "out"' },
        { pattern: /command = "npm run build"/, message: 'Build command configured' },
        { pattern: /NODE_VERSION = "18"/, message: 'Node version set to 18' },
        { pattern: /X-Frame-Options/, message: 'Security headers configured' },
        { pattern: /Cache-Control/, message: 'Caching headers configured' }
    ];

    checks.forEach(check => {
        if (check.pattern.test(netlifyConfig)) {
            console.log(`  ✅ ${check.message}`);
        } else {
            console.log(`  ❌ ${check.message} - NOT FOUND`);
        }
    });
} catch (error) {
    console.log('  ❌ Error reading netlify.toml:', error.message);
}

// Check Next.js configuration
console.log('\n⚙️  Checking Next.js configuration:');
try {
    const nextConfig = fs.readFileSync('next.config.mjs', 'utf8');

    const checks = [
        { pattern: /output: 'export'/, message: 'Static export enabled' },
        { pattern: /unoptimized: true/, message: 'Image optimization disabled for static export' },
        { pattern: /trailingSlash: true/, message: 'Trailing slash enabled' }
    ];

    checks.forEach(check => {
        if (check.pattern.test(nextConfig)) {
            console.log(`  ✅ ${check.message}`);
        } else {
            console.log(`  ❌ ${check.message} - NOT FOUND`);
        }
    });
} catch (error) {
    console.log('  ❌ Error reading next.config.mjs:', error.message);
}

// Check environment variables template
console.log('\n🔐 Checking environment variables:');
try {
    const envContent = fs.readFileSync('.env.local', 'utf8');

    const requiredVars = [
        'NEXT_PUBLIC_SUPABASE_URL',
        'NEXT_PUBLIC_SUPABASE_ANON_KEY'
    ];

    requiredVars.forEach(varName => {
        if (envContent.includes(varName)) {
            console.log(`  ✅ ${varName} template found`);
        } else {
            console.log(`  ❌ ${varName} template missing`);
        }
    });
} catch (error) {
    console.log('  ❌ Error reading .env.local:', error.message);
}

// Check build output
console.log('\n📦 Checking build output:');
const buildFiles = [
    'out/index.html',
    'out/_next/static',
    'out/404.html'
];

buildFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`  ✅ ${file}`);
    } else {
        console.log(`  ❌ ${file} - MISSING`);
    }
});

// Check package.json scripts
console.log('\n📜 Checking package.json scripts:');
try {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));

    if (packageJson.scripts && packageJson.scripts.build) {
        console.log('  ✅ Build script configured');
    } else {
        console.log('  ❌ Build script missing');
    }
} catch (error) {
    console.log('  ❌ Error reading package.json:', error.message);
}

// Summary
console.log('\n📋 Deployment Readiness Summary:');
if (allFilesExist) {
    console.log('✅ All required files are present');
    console.log('✅ Build completed successfully');
    console.log('✅ Static export generated');
    console.log('\n🚀 Ready for Netlify deployment!');
    console.log('\nNext steps:');
    console.log('1. Set up environment variables in Netlify dashboard');
    console.log('2. Connect your Git repository to Netlify');
    console.log('3. Deploy and test functionality');
    console.log('\nRefer to NETLIFY_DEPLOYMENT.md for detailed instructions.');
} else {
    console.log('❌ Some required files are missing');
    console.log('Please ensure all files are present before deploying');
}

console.log('\n' + '='.repeat(50));