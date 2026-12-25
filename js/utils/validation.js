export const ALLOWED_MEMORY_TYPES = ["polaroid", "double-photo", "diary", "memory"];

export function validateAlbumConfig(config) {
  const errors = [];

  if (!config || typeof config !== "object") {
    return ["Configuracao do album ausente."];
  }

  if (!Array.isArray(config.memories)) {
    errors.push("Recordacoes devem ser uma lista.");
  } else {
    if (config.memories.length !== 25) {
      errors.push("O album deve conter exatamente 25 recordacoes.");
    }

    const ids = new Set();
    config.memories.forEach((memory, index) => {
      if (!memory.id || ids.has(memory.id)) {
        errors.push(`ID ausente ou duplicado na recordacao ${index + 1}.`);
      }
      ids.add(memory.id);

      if (!ALLOWED_MEMORY_TYPES.includes(memory.type)) {
        errors.push(`Tipo invalido na recordacao ${memory.id || index + 1}.`);
      }

      if (!Array.isArray(memory.images)) {
        errors.push(`Imagens invalidas na recordacao ${memory.id || index + 1}.`);
      } else {
        memory.images.forEach((image, imageIndex) => {
          if (!image.alt) {
            errors.push(`Alt text ausente na imagem ${imageIndex + 1} de ${memory.id}.`);
          }
        });
      }
    });
  }

  return errors;
}
