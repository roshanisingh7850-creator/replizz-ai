// import { pipeline } from '@xenova/transformers';

// let extractor: any;

// export async function getEmbeddingExtractor() {
//     if (!extractor) {
//         extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
//     }
//     return extractor;
// }

// export const createEmbedding = async (text: string) => {
//     const extractor = await getEmbeddingExtractor();
//     const embedding = await extractor(text);

//     const tokenEmbeddings = embedding[0]; // Array of token embeddings

//     if (!tokenEmbeddings || tokenEmbeddings.length === 0) {
//         throw new Error("Empty embeddings returned");
//     }

//     const dimension = tokenEmbeddings[0].length;
//     const summed = Array(dimension).fill(0);

//     // Average pooling
//     for (const token of tokenEmbeddings) {
//         for (let i = 0; i < dimension; i++) {
//             summed[i] += token[i];
//         }
//     }
//     const avgEmbedding = summed.map(val => val / tokenEmbeddings.length);

//     return avgEmbedding;
// };
