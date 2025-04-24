'use client';

import React, { useState, useRef, useEffect, ReactNode, forwardRef, useCallback } from 'react';

interface PopoverProps {
    children: ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

// Use a safer type definition for the context
type PopoverContextType = {
    open: boolean;
    setOpen: (open: boolean) => void;
    triggerRef: React.RefObject<HTMLDivElement | null>;
    contentRef: React.RefObject<HTMLDivElement | null>;
};

const PopoverContext = React.createContext<PopoverContextType | undefined>(undefined);

const usePopover = () => {
    const context = React.useContext(PopoverContext);
    if (!context) {
        throw new Error('Popover components must be used within a Popover');
    }
    return context;
};

export const Popover: React.FC<PopoverProps> = ({
    children,
    open: controlledOpen,
    onOpenChange
}) => {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
    const triggerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const isControlled = controlledOpen !== undefined;
    const open = isControlled ? controlledOpen : uncontrolledOpen;

    // Wrap setOpen in useCallback to avoid dependency array issues
    const setOpen = useCallback((newOpen: boolean) => {
        if (!isControlled) {
            setUncontrolledOpen(newOpen);
        }
        if (onOpenChange) {
            onOpenChange(newOpen);
        }
    }, [isControlled, onOpenChange]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                open &&
                contentRef.current &&
                triggerRef.current &&
                !contentRef.current.contains(event.target as Node) &&
                !triggerRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (open && event.key === 'Escape') {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [open, setOpen, triggerRef]);

    const contextValue = {
        open,
        setOpen,
        triggerRef,
        contentRef
    };

    return (
        <PopoverContext.Provider value={contextValue}>
            {children}
        </PopoverContext.Provider>
    );
};

interface PopoverTriggerProps {
    children: ReactNode;
    className?: string;
    asChild?: boolean;
}

export const PopoverTrigger: React.FC<PopoverTriggerProps> = ({
    children,
    className = '',
    asChild = false
}) => {
    const { open, setOpen, triggerRef } = usePopover();

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpen(!open);
    };

    if (asChild && React.isValidElement(children)) {
        // Create a more specific type for the child element that includes JSX attributes
        type ElementProps = {
            ref?: React.Ref<HTMLDivElement>;
            onClick?: (e: React.MouseEvent) => void;
            className?: string;
        };

        // Type the child with the props we know it might have
        const childWithRef = React.Children.only(children) as React.ReactElement<ElementProps>;

        // Get the ref from the React element internal structure
        // Using type assertion to access the internal ref property
        const originalRef = (childWithRef as unknown as { ref?: React.Ref<HTMLDivElement> }).ref;

        // Type-safe cloneElement approach
        return React.cloneElement(
            childWithRef,
            {
                // Type-safe ref forwarding
                ref: (node: HTMLDivElement | null) => {
                    // Forward to our triggerRef
                    triggerRef.current = node;

                    // Handle original ref if it exists
                    if (originalRef) {
                        if (typeof originalRef === 'function') {
                            originalRef(node);
                        } else if ('current' in originalRef) {
                            (originalRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
                        }
                    }
                },
                onClick: (e: React.MouseEvent) => {
                    // Call our internal handler
                    handleClick(e);

                    // Call original onClick if it exists
                    const originalOnClick = childWithRef.props?.onClick;
                    if (originalOnClick && typeof originalOnClick === 'function') {
                        originalOnClick(e);
                    }
                },
                className: `${childWithRef.props?.className || ''} ${className}`.trim(),
            }
        );
    }

    return (
        <div
            ref={triggerRef}
            onClick={handleClick}
            className={className}
            role="button"
            tabIndex={0}
        >
            {children}
        </div>
    );
};

interface PopoverContentProps {
    children: ReactNode;
    className?: string;
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    side?: 'top' | 'right' | 'bottom' | 'left';
}

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(({
    children,
    className = '',
    align = 'center',
    sideOffset = 8,
    side = 'bottom',
    ...props
}, forwardedRef) => {
    // Get both contentRef AND triggerRef at the component level
    const { open, contentRef, triggerRef } = usePopover();
    const combinedRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [mounted, setMounted] = useState(false);

    // Combine the refs
    const setRef = (node: HTMLDivElement) => {
        combinedRef.current = node;
        if (contentRef) contentRef.current = node;
        if (typeof forwardedRef === 'function') forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
    }; useEffect(() => {
        setMounted(true);
    }, []);

    // Add state to track if popover has been positioned
    const [isPositioned, setIsPositioned] = useState(false);

    useEffect(() => {
        // Fix initial positioning issue - only show content after calculating position
        if (open && triggerRef.current && combinedRef.current) {
            const calculatePosition = () => {
                // Add null checks to prevent TypeScript errors
                if (!triggerRef.current || !combinedRef.current) return;

                const triggerRect = triggerRef.current.getBoundingClientRect();
                const contentRect = combinedRef.current.getBoundingClientRect();

                let top = 0;
                let left = 0;

                // Vertical positioning
                if (side === 'bottom') {
                    top = triggerRect.bottom + sideOffset;
                } else if (side === 'top') {
                    top = triggerRect.top - contentRect.height - sideOffset;
                } else if (side === 'left' || side === 'right') {
                    top = triggerRect.top + (triggerRect.height - contentRect.height) / 2;
                }

                // Horizontal positioning
                if (side === 'right') {
                    left = triggerRect.right + sideOffset;
                } else if (side === 'left') {
                    left = triggerRect.left - contentRect.width - sideOffset;
                } else {
                    // For top and bottom sides, handle alignment
                    if (align === 'start') {
                        left = triggerRect.left;
                    } else if (align === 'end') {
                        left = triggerRect.right - contentRect.width;
                    } else {
                        // center
                        left = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
                    }
                }

                // Ensure the popover stays within the viewport
                const rightEdge = left + contentRect.width;
                const bottomEdge = top + contentRect.height;

                if (rightEdge > window.innerWidth) {
                    left = window.innerWidth - contentRect.width - 10;
                }

                if (left < 10) {
                    left = 10;
                }

                if (bottomEdge > window.innerHeight) {
                    top = window.innerHeight - contentRect.height - 10;
                }

                if (top < 10) {
                    top = 10;
                } setPosition({ top, left });

                // Mark as positioned after setting position
                requestAnimationFrame(() => {
                    setIsPositioned(true);
                });
            };

            // Reset positioning state when opening
            setIsPositioned(false);

            // Use requestAnimationFrame to ensure DOM has updated before measuring
            requestAnimationFrame(calculatePosition);
        }
    }, [open, align, sideOffset, side, triggerRef, combinedRef]);

    if (!open || !mounted) return null;

    return (
        <div
            ref={setRef}
            style={{
                position: 'fixed',
                top: `${position.top}px`,
                left: `${position.left}px`,
                zIndex: 50,
                opacity: isPositioned ? 1 : 0,
                transition: 'opacity 0.15s ease',
            }}
            className={`
                bg-white rounded-md border border-gray-200 shadow-md outline-none
                ${className}
            `}
            {...props}
        >
            {children}
        </div>
    );
});

PopoverContent.displayName = 'PopoverContent';
