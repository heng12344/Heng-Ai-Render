import { GoogleGenAI, Modality } from "@google/genai";

// FIX: Initialize GoogleGenAI with the API key directly from environment variables as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data,
      mimeType,
    },
  };
};

const extractBase64Image = (response: any): string | null => {
    const part = response?.candidates?.[0]?.content?.parts?.[0];
    if (part && part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
    return null;
};


export const generateImage = async (prompt: string, image?: { base64: string, mimeType: string }, customErrorMessage?: string): Promise<string> => {
    try {
        const parts: any[] = [{ text: prompt }];
        if (image) {
            parts.unshift(fileToGenerativePart(image.base64, image.mimeType));
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        const resultImage = extractBase64Image(response);
        if (!resultImage) {
            throw new Error("Could not extract image from Gemini response. The model may not have returned a valid image.");
        }
        return resultImage;

    } catch (error: any) {
        console.error("Error generating image with Gemini:", error);
        
        const errorMessage = (error.message || '').toLowerCase();

        if (errorMessage.includes('rate limit')) {
            throw new Error('អ្នកបានផ្ញើសំណើច្រើនពេក។ សូម​រង់ចាំ​បន្តិច​ហើយ​ព្យាយាម​ម្តង​ទៀត។');
        }
        if (errorMessage.includes('api key not valid')) {
            throw new Error('API Key មិនត្រឹមត្រូវទេ។ សូមពិនិត្យមើលការកំណត់រចនាសម្ព័ន្ធរបស់អ្នក។');
        }
        if (errorMessage.includes('network') || errorMessage.includes('failed to fetch')) {
            throw new Error('មានបញ្ហាបណ្តាញ។ សូមពិនិត្យមើលការតភ្ជាប់អ៊ីនធឺណិតរបស់អ្នក។');
        }
        if (errorMessage.includes('safety') || errorMessage.includes('blocked')) {
             throw new Error('សំណើរបស់អ្នកត្រូវបានបដិសេធដោយសារគោលការណ៍សុវត្ថិភាព។ សូមកែសម្រួលប្រអប់បញ្ចូលរបស់អ្នក។');
        }
        if (errorMessage.includes('internal') || errorMessage.includes('unavailable')) {
            throw new Error('សេវាកម្មមិនអាចប្រើបានជាបណ្ដោះអាសន្ន។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។');
        }
        if (errorMessage.includes('invalid argument') || errorMessage.includes('bad request')) {
            throw new Error('សំណើមិនត្រឹមត្រូវ។ សូមពិនិត្យមើលរូបភាព និងជម្រើសរបស់អ្នក។');
        }
         if (errorMessage.includes('could not extract image')) {
            throw new Error('មិនអាចទាញយករូបភាពពីការឆ្លើយតបបានទេ។ ម៉ូដែលអាចនឹងមិនបានបញ្ជូនរូបភាពត្រឹមត្រូវមកវិញទេ។');
        }

        throw new Error(customErrorMessage || "មានបញ្ហាដែលមិនបានរំពឹងទុកកើតឡើង។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។");
    }
};