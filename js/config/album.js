const photoFiles = [
  "Foto1.jpeg",
  "Foto2.jpeg",
  "Foto3.jpeg",
  "Foto4.jpeg",
  "Foto5.jpeg",
  "Foto6.jpeg",
  "Foto7.jpeg",
  "Foto8.jpeg",
  "Foto9.jpeg",
  "Foto10.jpeg",
  "Foto11.jpeg",
  "Foto12.jpeg",
  "Foto13.jpeg",
  "Foto14.jpeg",
  "Foto15.jpeg",
  "Foto16.jpeg",
  "Foto17.jpeg",
  "Foto18.jpeg",
  "Foto20.jpeg",
  "Foto21.jpeg",
  "Foto22.jpeg",
  "Foto23.jpeg",
  "Foto24.jpeg",
  "Foto25.jpeg",
  "Foto26.jpeg",
];

const captionsByMemoryIndex = new Map([
  [2, "Fico feliz de compartilhar esse semestre contigo"],
  [7, "Fizemos muitas coisas juntos"],
  [12, "Saímos bastante, bebemos, dançamos"],
  [18, "Quero te desejar um feliz natal, não só porque hoje é especial, mas porque você me fez feliz nesse tempo que estamos saindo"],
  [24, "Feliz natal minha princesa, estou com saudade, espero poder te ver logo"],
]);

export const albumConfig = {
  unlock: {
    enabled: true,
    date: "2026-12-25T00:00:00-03:00",
  },
  cover: {
    title: "Um Natal de Memorias",
    invitation: "Preparei algo especial para voce",
  },
  introduction: {
    message: "Muito obrigado por ter participado deste ano comigo minha princesa.",
    signature: "De: Luís Eduardo Para: Isabela Cardoso",
  },
  memories: photoFiles.map((fileName, index) => ({
    id: `memory-${String(index + 1).padStart(2, "0")}`,
    type: ["polaroid", "double-photo", "diary", "memory"][index % 4],
    title: "",
    caption: captionsByMemoryIndex.get(index) || "",
    date: null,
    images: [
      {
        src: `assets/images/memories/${fileName}`,
        alt: `Fotografia da recordacao ${index + 1}`,
        position: "center",
        fit: "cover",
      },
    ],
    decoration: index % 3 === 0 ? "tape" : null,
  })),
  ending: {
    message: "Um semestre foi pouco ao seu lado, quero passar mais tempo contigo.",
    greeting: "Feliz Natal",
  },
};
