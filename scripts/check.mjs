// Structural check of the skills: every skills/<name>/ has a SKILL.md whose
// frontmatter names it <name> and carries a description, and every relative
// Markdown link in a skill resolves inside the package (links to `work/...`
// name the target repo's copy and are skipped).
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const errors = [];

for (const entry of readdirSync(skillsDir, {withFileTypes: true})) {
	if (!entry.isDirectory()) continue;
	const dir = join(skillsDir, entry.name);
	const file = join(dir, 'SKILL.md');
	if (!existsSync(file)) {
		errors.push(`skills/${entry.name}: no SKILL.md`);
		continue;
	}
	const text = readFileSync(file, 'utf8');
	const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
	if (!fm) {
		errors.push(`skills/${entry.name}/SKILL.md: no frontmatter`);
		continue;
	}
	const name = /^name:\s*(.+)$/m.exec(fm[1])?.[1].trim();
	if (name !== entry.name) {
		errors.push(
			`skills/${entry.name}/SKILL.md: name is "${name}", expected "${entry.name}"`,
		);
	}
	if (!/^description:\s*\S/m.test(fm[1])) {
		errors.push(`skills/${entry.name}/SKILL.md: no description`);
	}
	for (const md of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
		const body = readFileSync(join(dir, md), 'utf8');
		for (const m of body.matchAll(/\]\(([^)#\s]+\.md)\)/g)) {
			// Absolute URLs, and `work/...` paths that name the TARGET repo's
			// propagated protocol copy, are not package-relative.
			if (/^[a-z]+:/i.test(m[1]) || m[1].startsWith('work/')) continue;
			if (!existsSync(resolve(dir, m[1]))) {
				errors.push(`skills/${entry.name}/${md}: broken link ${m[1]}`);
			}
		}
	}
}

if (errors.length > 0) {
	console.error(errors.join('\n'));
	process.exit(1);
}
console.log('skills: ok');
