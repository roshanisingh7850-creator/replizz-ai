// import { CloudClient } from "chromadb";
// import { getEmbeddingExtractor } from "@/lib/embeddings";

// const client = new CloudClient({
//     apiKey: 'ck-ARbZbM5Ma8qwnL5HTJWSpx8QGRs8Yuxyi31Lsy73Xk4a',
//     tenant: 'c3395d33-8008-424b-85a2-2d9c16d92d2d',
//     database: 'Replizz',
// });

// const embeddingFunction = {
//     generate: async (texts: string[]) => {
//         const extractor = await getEmbeddingExtractor();
//         const embeddings = [];

//         for (const text of texts) {
//             const embedding = await extractor(text);
//             const flat = embedding.data.flat();
//             embeddings.push(flat);
//         }

//         return embeddings;
//     },
// };

// export const getChromaCollection = async () => {
//     return client.getOrCreateCollection({
//         name: 'Replizz',
//         metadata: { description: 'Embeddings for Replizz AI Agents' },
//         embeddingFunction,
//     });
// };
