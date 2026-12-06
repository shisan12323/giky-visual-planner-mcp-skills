import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { Client, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { SkillsClient } from "@modelcontextprotocol/client/ext/skills";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const provenance = JSON.parse(await readFile(new URL("./skill-provenance.json", import.meta.url)));
const entrypoint = fileURLToPath(new URL("./server.mjs", import.meta.url));
const localEndpoint = process.argv[2];
assert.equal(Object.keys(provenance.skills).length, 20);

const cases = [
    {transport: "stdio", revision: "2025-11-25", era: "legacy"},
    {transport: "stdio", revision: "2026-07-28", era: "modern"}
];
if (localEndpoint) {
    const url = new URL(localEndpoint);
    assert.equal(url.hostname, "127.0.0.1");
    cases.push({transport: "http", revision: "2026-07-28", era: "modern"});
}

for (const test of cases) {
    const transport = test.transport === "stdio"
        ? new StdioClientTransport({command: process.execPath, args: [entrypoint], cwd: "/", stderr: "inherit"})
        : new StreamableHTTPClientTransport(new URL(localEndpoint));
    const client = new Client({name: "giky-catalog-verification", version: "0.1.0"}, {
        supportedProtocolVersions: [test.revision],
        versionNegotiation: {mode: test.era === "modern" ? {pin: test.revision} : "legacy"}
    });
    try {
        await client.connect(transport);
        assert.equal(client.getProtocolEra(), test.era);
        const skills = new SkillsClient(client);
        assert.equal(skills.supported, true);
        const {skills: listed} = await skills.list();
        assert.deepEqual(listed.map((skill) => skill.frontmatter.name).sort(), Object.keys(provenance.skills).sort());
        for (const skill of listed) {
            const {name} = skill.frontmatter;
            const contents = await readFile(new URL(`./skills/${name}/SKILL.md`, import.meta.url));
            assert.equal(createHash("sha256").update(contents).digest("hex"), provenance.skills[name]);
            assert.equal(skill.resources.length, 1);
            assert.equal(skill.resources[0].size, contents.byteLength);
            assert.equal(skill.resources[0].digest, `sha256:${provenance.skills[name]}`);
            const manifest = await skills.read(skill);
            assert.equal(manifest.verified, true);
            assert.equal(manifest.frontmatter.name, name);
        }
        const {skill: sample} = await skills.get(listed[0].uri);
        assert.equal(sample.uri, listed[0].uri);
        assert.equal(skills.directoryRead, true);
        const directory = sample.uri.slice(0, sample.uri.lastIndexOf("/"));
        const directoryResult = await skills.readDirectory(directory);
        assert.deepEqual(directoryResult.resources.map((resource) => resource.uri), [sample.uri]);
        console.log(`${test.transport} ${test.revision}: 20 first-party Skill files verified with size, digest and frontmatter; lookup and directory traversal passed`);
    } finally {
        await client.close();
    }
}
