export declare const PROFILE_LIMITS: {
    readonly fontSize: {
        readonly min: 16;
        readonly max: 36;
    };
    readonly fontWeight: {
        readonly min: 300;
        readonly max: 700;
    };
    readonly lineHeight: {
        readonly min: 1.4;
        readonly max: 2.1;
    };
    readonly paragraphSpacing: {
        readonly min: 0.6;
        readonly max: 1.6;
    };
    readonly maxCharsPerLineChinese: {
        readonly min: 20;
        readonly max: 40;
    };
    readonly maxCharsPerLineEnglish: {
        readonly min: 50;
        readonly max: 80;
    };
    readonly contrastRatio: {
        readonly min: 4.5;
    };
    readonly ttsRate: {
        readonly min: 0.7;
        readonly max: 1.5;
    };
    readonly breakReminderMinutes: {
        readonly min: 5;
        readonly max: 60;
    };
    /** Max fields a single AI patch may touch — prevents "silent rewrite". */
    readonly maxPatchFields: 8;
};
