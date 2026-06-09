import type { ReadingProfile } from './schema';
/**
 * 四个内置 profile —— 不是主题皮肤，而是“眼睛状态”。
 *
 * 数值来源于产品文档中针对中年视觉疲劳、低视力、夜读、听读场景的设计。
 */
export declare const PRESET_PROFILES: Record<string, ReadingProfile>;
export declare const DEFAULT_PROFILE_ID = "day-comfort";
export declare function getPreset(id: string): ReadingProfile;
