import axios from "axios";

// Tawk.to credentials - in a real application, you should store these securely
const TAWK_ACCOUNT_KEY = "646dce88ad80445890eecc48";
const TAWK_WIDGET_ID = "1h16ethd0";
const TAWK_API_BASE_URL = "https://api.tawk.to/v1";

// This API key should be stored securely (env variables) in a real application
// Don't expose your real API key in client-side code
const API_KEY = process.env.NEXT_PUBLIC_TAWK_API_KEY || "your_tawk_api_key";

// Interface for chat session
export interface ChatSession {
  sessionId: string;
  visitorId: string;
}

// Interface for Tawk agent
interface TawkAgent {
  isOnline: boolean;
  // Add other properties as needed
}

/**
 * Starts a new chat session with Tawk.to
 */
export const startChatSession = async (
  visitorId?: string,
): Promise<ChatSession> => {
  try {
    // Generate visitor ID if not provided
    const vid =
      visitorId ||
      `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Call Tawk.to API to start a session
    const response = await axios({
      method: "post",
      url: `${TAWK_API_BASE_URL}/chat/start`,
      headers: {
        "Content-Type": "application/json",
      },
      auth: {
        username: API_KEY,
        password: "f",
      },
      data: {
        propertyId: TAWK_ACCOUNT_KEY,
        widgetId: TAWK_WIDGET_ID,
        visitorId: vid,
      },
    });

    return {
      sessionId: response.data.sessionId,
      visitorId: vid,
    };
  } catch (error) {
    console.error("Failed to start chat session:", error);
    throw new Error("Failed to connect to chat service");
  }
};

/**
 * Sends a message to the Tawk.to chat session
 */
export const sendMessage = async (
  sessionId: string,
  visitorId: string,
  message: string,
): Promise<void> => {
  try {
    await axios({
      method: "post",
      url: `${TAWK_API_BASE_URL}/chat/message`,
      headers: {
        "Content-Type": "application/json",
      },
      auth: {
        username: API_KEY,
        password: "f",
      },
      data: {
        propertyId: TAWK_ACCOUNT_KEY,
        widgetId: TAWK_WIDGET_ID,
        sessionId: sessionId,
        visitorId: visitorId,
        message: message,
      },
    });
  } catch (error) {
    console.error("Failed to send message:", error);
    throw new Error("Failed to send message");
  }
};

/**
 * Checks if any agents are online
 */
export const checkAgentAvailability = async (): Promise<boolean> => {
  try {
    const response = await axios({
      method: "get",
      url: `${TAWK_API_BASE_URL}/property/${TAWK_ACCOUNT_KEY}/widget/${TAWK_WIDGET_ID}/agents`,
      headers: {
        "Content-Type": "application/json",
      },
      auth: {
        username: API_KEY,
        password: "f",
      },
    });

    return response.data.some((agent: TawkAgent) => agent.isOnline);
  } catch (error) {
    console.error("Failed to check agent availability:", error);
    return false;
  }
};

/**
 * Ends a chat session
 */
export const endChatSession = async (
  sessionId: string,
  visitorId: string,
): Promise<void> => {
  try {
    await axios({
      method: "post",
      url: `${TAWK_API_BASE_URL}/chat/end`,
      headers: {
        "Content-Type": "application/json",
      },
      auth: {
        username: API_KEY,
        password: "f",
      },
      data: {
        propertyId: TAWK_ACCOUNT_KEY,
        widgetId: TAWK_WIDGET_ID,
        sessionId: sessionId,
        visitorId: visitorId,
      },
    });
  } catch (error) {
    console.error("Failed to end chat session:", error);
  }
};
