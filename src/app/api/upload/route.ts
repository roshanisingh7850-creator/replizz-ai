import { NextRequest, NextResponse } from 'next/server';
import PDFParser from 'pdf2json';

export const config = {
    api: {
        bodyParser: false,
    },
};

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File | null;

        if (!file) {
            return NextResponse.json(
                { error: 'No file uploaded' },
                { status: 400 }
            );
        }

        // Process based on file type
        const arrayBuffer = await file.arrayBuffer();
        let text = '';

        if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
            text = await parsePdf(Buffer.from(arrayBuffer));
        }
        else if (
            file.type === 'text/plain' ||
            file.name.endsWith('.txt')
        ) {
            text = new TextDecoder().decode(arrayBuffer);
        }
        else {
            return NextResponse.json(
                { error: 'Unsupported file type' },
                { status: 400 }
            );
        }

        return NextResponse.json({
            success: true,
            filename: file.name,
            text: text,
            size: file.size,
            fileType: file.type,
        });

    } catch (error) {
        console.error('File processing error:', error);
        return NextResponse.json(
            { error: 'Failed to process file', details: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}

// PDF parsing
async function parsePdf(buffer: Buffer): Promise<string> {
    return new Promise((resolve, reject) => {
        const pdfParser = new (PDFParser as any)(null, 1);
        pdfParser.on('pdfParser_dataError', (errData: any) => reject(new Error(errData.parserError)));
        pdfParser.on('pdfParser_dataReady', () => {
            try {
                resolve((pdfParser as any).getRawTextContent() || '');
            } catch (e) {
                reject(e);
            }
        });
        pdfParser.parseBuffer(buffer);
    });
}