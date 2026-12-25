import assert from "node:assert/strict";
import { validateAlbumConfig } from "../js/utils/validation.js";

function makeConfig(count) {
  return {
    memories: Array.from({ length: count }, (_, index) => ({
      id: `memory-${index + 1}`,
      type: "polaroid",
      images: [{ src: "", alt: `Placeholder ${index + 1}` }],
    })),
  };
}

assert.deepEqual(validateAlbumConfig(makeConfig(25)), []);
assert.ok(validateAlbumConfig(makeConfig(24)).some((error) => error.includes("exatamente 25")));
assert.ok(validateAlbumConfig(makeConfig(26)).some((error) => error.includes("exatamente 25")));

const incomplete = makeConfig(25);
incomplete.memories[0].images[0].alt = "";
assert.ok(validateAlbumConfig(incomplete).some((error) => error.includes("Alt text")));

console.log("Validacao aprovada para exatamente 25 recordacoes e conteudo incompleto.");
