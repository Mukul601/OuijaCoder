/**
 * Request payload for summoning a programming spirit
 */
export interface SummonRequest {
  /** The spirit to summon: "Ada", "Dennis", or "Grace" */
  spirit: string;
  /** The user's coding question or prompt */
  prompt: string;
}

/**
 * Response payload from a summoned spirit
 */
export interface SummonResponse {
  /** The response text from the spirit */
  text: string;
  /** The name of the spirit that responded */
  persona: string;
}

/**
 * Configuration metadata for a programming spirit
 */
export interface SpiritConfig {
  /** Internal identifier for the spirit */
  name: string;
  /** Display name for the UI */
  displayName: string;
  /** Short biography of the spirit */
  bio: string;
  /** Icon identifier or path for the spirit */
  icon: string;
  /** Path to the steering document file */
  steeringFile: string;
}
