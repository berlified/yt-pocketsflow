#!/usr/bin/env node

/**
 * Install Skills Script
 * Registers all skills in the skills/ directory for use with AI agents
 * Compatible with: Google Antigravity, Claude Code, Codex, Cursor, etc.
 */

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { join, resolve } from 'path';

const SKILLS_DIR = resolve('./skills');
const AGENT_CONFIGS = {
  'claude-code': '.claude/skills.json',
  'cursor': '.cursor/mcp.json',
  'codex': '.codex/skills.json',
  'gemini-cli': '.gemini/skills.json',
  'antigravity': '.antigravity/skills.json'
};

function discoverSkills() {
  const skills = [];
  const entries = readdirSync(SKILLS_DIR, { withFileTypes: true });
  
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const skillPath = join(SKILLS_DIR, entry.name);
      const skillFile = join(skillPath, 'SKILL.md');
      
      if (existsSync(skillFile)) {
        const content = readFileSync(skillFile, 'utf-8');
        const nameMatch = content.match(/^#\s+(.+?)\s*$/m);
        const descMatch = content.match(/^\*\*(.+?)\.\*\*/m);
        
        skills.push({
          id: entry.name,
          name: nameMatch ? nameMatch[1].trim() : entry.name,
          description: descMatch ? descMatch[1].trim() : '',
          path: skillPath,
          skillFile: skillFile
        });
      }
    }
  }
  
  return skills;
}

function generateClaudeCodeConfig(skills) {
  return {
    skills: skills.map(s => ({
      name: s.id,
      source: `file://${resolve(s.skillFile)}`,
      description: s.description
    }))
  };
}

function generateCursorConfig(skills) {
  return {
    mcpServers: {
      "yt-pocketsflow-skills": {
        command: "npx",
        args: ["skills@latest", "mcp-server"],
        env: {}
      }
    }
  };
}

function generateCodexConfig(skills) {
  return {
    skills: skills.map(s => ({
      id: s.id,
      path: resolve(s.skillFile)
    }))
  };
}

function generateGeminiConfig(skills) {
  return {
    skills: skills.map(s => ({
      name: s.id,
      file: resolve(s.skillFile)
    }))
  };
}

function generateAntigravityConfig(skills) {
  return {
    skills: skills.map(s => ({
      id: s.id,
      path: resolve(s.skillFile),
      autoLoad: true
    }))
  };
}

async function main() {
  console.log('🔍 Discovering skills...');
  const skills = discoverSkills();
  
  if (skills.length === 0) {
    console.log('❌ No skills found in ./skills/');
    process.exit(1);
  }
  
  console.log(`✅ Found ${skills.length} skills:`);
  skills.forEach(s => console.log(`  - ${s.id}: ${s.name}`));
  
  // Generate configs for each agent
  const configs = {
    'claude-code': generateClaudeCodeConfig(skills),
    'cursor': generateCursorConfig(skills),
    'codex': generateCodexConfig(skills),
    'gemini-cli': generateGeminiConfig(skills),
    'antigravity': generateAntigravityConfig(skills)
  };
  
  for (const [agent, config] of Object.entries(configs)) {
    const configPath = AGENT_CONFIGS[agent];
    const dir = join(process.cwd(), configPath.split('/').slice(0, -1).join('/'));
    
    if (!existsSync(dir)) {
      require('fs').mkdirSync(dir, { recursive: true });
    }
    
    writeFileSync(join(process.cwd(), configPath), JSON.stringify(config, null, 2));
    console.log(`📝 Generated ${agent} config: ${configPath}`);
  }
  
  // Generate unified skills manifest
  const manifest = {
    version: '1.0.0',
    generatedAt: new Date().toISOString(),
    skills: skills.map(s => ({
      id: s.id,
      name: s.name,
      description: s.description,
      path: s.path,
      scripts: readdirSync(join(s.path, 'scripts'), { withFileTypes: true })
        .filter(f => f.isFile())
        .map(f => f.name),
      references: readdirSync(join(s.path, 'references'), { withFileTypes: true })
        .filter(f => f.isFile())
        .map(f => f.name)
    }))
  };
  
  writeFileSync(
    join(process.cwd(), 'skills.manifest.json'),
    JSON.stringify(manifest, null, 2)
  );
  console.log('📝 Generated skills.manifest.json');
  
  console.log('\n✅ Skills installed successfully!');
  console.log('\nNext steps:');
  console.log('  1. Restart your AI agent (Claude Code, Cursor, etc.)');
  console.log('  2. Skills will auto-load from generated configs');
  console.log('  3. Use "/research @handle" → "/inspiration" → "/create" → "/pocketsflow-create" in your agent');
}

main().catch(console.error);