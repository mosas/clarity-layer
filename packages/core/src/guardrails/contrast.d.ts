/** WCAG 2.x relative luminance. */
export declare function relativeLuminance(hex: string): number;
export declare function contrastRatio(fg: string, bg: string): number;
export declare function meetsContrast(fg: string, bg: string, min?: number): boolean;
