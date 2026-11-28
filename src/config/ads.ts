/**
 * إعدادات الإعلانات وتحقيق الدخل (ADS_CONFIG)
 * -------------------------------------------------------------------
 * لتفعيل الأرباح الفعلية على موقعك:
 * 1) إعلانات Google AdSense:
 *    - غيّر provider إلى 'adsense'
 *    - ضع معرف الناشر الخاص بك في adsenseClientId (مثال: 'ca-pub-1234567890123456')
 *    - ضع أرقام الوحدات الإعلانية (Ad Slot IDs) لكل موضع بالأسفل.
 *
 * 2) شبكات إعلانية بديلة (مثل Adsterra / Monetag / PropellerAds):
 *    - غيّر provider إلى 'custom'
 *    - ألصق كود البانر (HTML/Script) داخل customHtml لكل موضع.
 *
 * 3) أرباح مشاركة العائد من GamePix:
 *    - ضع رقم معرف موقعك (Site ID) في gamePixSid ليتم احتساب أرباح الإعلانات داخل ألعاب GamePix.
 */

export type AdProvider = 'placeholder' | 'adsense' | 'custom';

export type AdPlacementKey =
  | 'homeTop'
  | 'homeMidGrid'
  | 'playerTop'
  | 'playerBottom'
  | 'playerPreroll';

export interface AdPlacementConfig {
  label: string;
  sizeLabel: string;
  adsenseSlotId: string;
  customHtml: string;
}

export const ADS_CONFIG = {
  // اختر: 'adsense' | 'custom' | 'placeholder'
  provider: 'placeholder' as AdProvider,

  // معرف حساب Google AdSense الخاص بك
  adsenseClientId: '', // مثال: 'ca-pub-XXXXXXXXXXXXXXXX'

  // معرف موقعك في GamePix لمشاركة أرباح الإعلانات داخل الألعاب
  gamePixSid: '1',

  // تفعيل إعلان ما قبل التشغيل (5 ثوانٍ أثناء تحميل اللعبة) لزيادة الأرباح
  enablePreRollAd: true,
  preRollSeconds: 5,

  placements: {
    homeTop: {
      label: 'مساحة إعلانية رئيسية (Header / Leaderboard)',
      sizeLabel: '728 × 90 px',
      adsenseSlotId: '',
      customHtml: '',
    },
    homeMidGrid: {
      label: 'مساحة إعلانية وسط الألعاب (In-Feed Banner)',
      sizeLabel: '728 × 90 px',
      adsenseSlotId: '',
      customHtml: '',
    },
    playerTop: {
      label: 'مساحة إعلانية أعلى نافذة اللعب',
      sizeLabel: '728 × 90 px',
      adsenseSlotId: '',
      customHtml: '',
    },
    playerBottom: {
      label: 'مساحة إعلانية أسفل نافذة اللعب',
      sizeLabel: '728 × 90 px',
      adsenseSlotId: '',
      customHtml: '',
    },
    playerPreroll: {
      label: 'إعلان ما قبل بدء اللعبة (High-CPM Rectangle)',
      sizeLabel: '300 × 250 px',
      adsenseSlotId: '',
      customHtml: '',
    },
  } satisfies Record<AdPlacementKey, AdPlacementConfig>,
};
