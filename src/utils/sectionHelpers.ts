import React, { ReactNode } from 'react';

/**
 * Creates a dynamic content row factory
 * @param renderFn Function to render row content
 * @param defaultProps Default props for the row
 */
export function createRow<P extends object>(
  renderFn: (props: P) => ReactNode,
  defaultProps?: Partial<P>
) {
  return (props: P) => {
    const mergedProps = { ...defaultProps, ...props } as P;
    return renderFn(mergedProps);
  };
}

/**
 * Creates a section context to help with section-specific operations
 */
export function createSectionContext<T extends object>(defaultConfig: T) {
  const SectionContext = React.createContext<T>(defaultConfig);
  
  const SectionProvider = ({ children, value }: { children: ReactNode, value: Partial<T> }) => {
    const contextValue = { ...defaultConfig, ...value } as T;
    return (
      <SectionContext.Provider value={contextValue}>
        {children}
      </SectionContext.Provider>
    );
  };
  
  const useSection = () => React.useContext(SectionContext);
  
  return { SectionProvider, useSection };
}

/**
 * Helper to create component variants
 * @param baseComponent Base component to create variants from
 * @param variants Object mapping variant names to props
 */
export function createVariants<P extends object>(
  baseComponent: React.ComponentType<P>,
  variants: Record<string, Partial<P>>
) {
  const result: Record<string, React.ComponentType<P>> = {};
  
  Object.entries(variants).forEach(([name, variantProps]) => {
    result[name] = (props: P) => React.createElement(
      baseComponent,
      { ...variantProps, ...props } as P
    );
  });
  
  return result;
}

/**
 * Creates a responsive value based on breakpoints
 * @param values Values for different breakpoints
 */
export function responsive<T>(values: {
  base?: T;
  xs?: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  '2xl'?: T;
}): string {
  const classNames: string[] = [];
  
  if (values.base !== undefined) classNames.push(`${values.base}`);
  if (values.xs !== undefined) classNames.push(`xs:${values.xs}`);
  if (values.sm !== undefined) classNames.push(`sm:${values.sm}`);
  if (values.md !== undefined) classNames.push(`md:${values.md}`);
  if (values.lg !== undefined) classNames.push(`lg:${values.lg}`);
  if (values.xl !== undefined) classNames.push(`xl:${values.xl}`);
  if (values['2xl'] !== undefined) classNames.push(`2xl:${values['2xl']}`);
  
  return classNames.join(' ');
}
