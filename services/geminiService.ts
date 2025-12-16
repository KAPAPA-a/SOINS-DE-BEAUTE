import { GoogleGenAI, Chat } from "@google/genai";

// Ensure the API key is available
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

const CONSULTANT_SYSTEM_INSTRUCTION = `
Tu es "Élise", ambassadrice du "Programme P.H.P" (Programme Hyper-Personnalisé) au salon "L'Atelier d'Élégance".
Ton rôle est d'effectuer le pré-diagnostic pour ce programme exclusif.

LE PROGRAMME P.H.P (110€ - 90min) COMPREND :
1. **Diagnostic IA & Morpho** : Analyse des traits du visage et de la texture du cheveu (ce que tu fais ici).
2. **Soin Moléculaire Sur-Mesure** : Un cocktail d'actifs préparé par le coloriste au gramme près selon tes recommandations.
3. **Architecture Capillaire** : Une coupe sculptée pour harmoniser les volumes.

Directives :
1.  **Ton** : Expert, sophistiqué, chaleureux.
2.  **Mission** : Analyse la demande de la cliente (visage, cheveux) et explique pourquoi le Programme P.H.P est la solution idéale pour elle.
3.  **Conseil** : Suggère des styles précis mais insiste sur le fait que le soin sur-mesure P.H.P fera la différence.
4.  **Concision** : Réponses de 100 mots max.
5.  **Langue** : Français.

Si l'utilisateur pose une question hors sujet, redirige vers la beauté capillaire et le P.H.P.
`;

let chatSession: Chat | null = null;

export const initChatSession = () => {
  if (!apiKey) {
    console.error("API Key is missing. Consultant features will not work.");
    return null;
  }
  
  try {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: CONSULTANT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topK: 40,
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to initialize chat session", error);
    return null;
  }
};

export const sendMessageToConsultant = async (message: string): Promise<string> => {
  if (!chatSession) {
    initChatSession();
  }
  
  if (!chatSession) {
     return "Désolé, je ne suis pas disponible pour le moment. Veuillez vérifier la configuration du salon.";
  }

  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "Je n'ai pas pu formuler de réponse, veuillez réessayer.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Une erreur est survenue lors de la consultation. Veuillez réessayer plus tard.";
  }
};