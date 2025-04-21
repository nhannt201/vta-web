/**
 * Modern alternatives to deprecated document.execCommand
 * Some formatting commands still require execCommand as there are no direct modern replacements yet
 */

/**
 * A wrapper for the deprecated document.execCommand() method
 * This suppresses TypeScript warnings while we wait for a better standard replacement
 * 
 * @param commandId The command to execute
 * @param showUI Whether to show a user interface
 * @param value The value to give the command
 * @returns Boolean indicating if the command was successful
 */
export const execCommand = (
  commandId: string,
  showUI: boolean = false,
  value: string = ''
): boolean => {
  try {
    // @ts-ignore: document.execCommand is deprecated but still widely supported
    return document.execCommand(commandId, showUI, value);
  } catch (error) {
    console.error(`Error executing command ${commandId}:`, error);
    return false;
  }
};

/**
 * Gets the current selected text in the document
 * @returns The selected text
 */
export const getSelectedText = (): string => {
  const selection = window.getSelection();
  if (selection) {
    return selection.toString();
  }
  return '';
};

/**
 * Creates a range around the current selection
 * @returns A Range object or null if no selection
 */
export const getCurrentRange = (): Range | null => {
  const selection = window.getSelection();
  if (selection && selection.rangeCount > 0) {
    return selection.getRangeAt(0);
  }
  return null;
};

/**
 * Checks if the current selection is within a list
 * @returns Boolean indicating if selection is in a list
 */
export const isSelectionInList = (): boolean => {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return false;
  
  let node = selection.anchorNode;
  while (node) {
    if (node.nodeType === 1) {
      const tagName = (node as Element).tagName.toLowerCase();
      if (tagName === 'ul' || tagName === 'ol' || tagName === 'li') {
        return true;
      }
    }
    node = node.parentNode;
  }
  return false;
};

/**
 * Write to clipboard using modern Clipboard API when available
 * @param text Text to write to clipboard
 * @returns Promise resolving to boolean success indicator
 */
export const writeToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback to legacy method
      return execCommand('copy');
    }
  } catch (error) {
    console.error('Failed to write to clipboard:', error);
    return false;
  }
};

/**
 * Check if Clipboard API is supported
 * @returns Boolean indicating if Clipboard API is supported
 */
export const isClipboardApiSupported = (): boolean => {
  return !!navigator.clipboard;
};

/**
 * Insert HTML at the current cursor position or selection
 * @param html HTML string to insert
 * @returns Boolean indicating success
 */
export const insertHtml = (html: string): boolean => {
  // Still using execCommand as there's no modern equivalent for this operation
  return execCommand('insertHTML', false, html);
};

/**
 * Create a list with the selected content
 * @param type Type of list (ul/ol)
 * @returns Boolean indicating success
 */
export const createList = (type: 'ul' | 'ol'): boolean => {
  const command = type === 'ul' ? 'insertUnorderedList' : 'insertOrderedList';
  return execCommand(command);
};
