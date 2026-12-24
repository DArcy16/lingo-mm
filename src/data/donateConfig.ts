export interface PaymentMethod {
  id: string;
  name: string;
  accountName: string;
  accountNumber: string;
  qrImagePath: string;
  accentColor: string;
  noteMm?: string;
}

/**
 * Update your real payment details below and place matching QR PNG files
 * inside /public/images/qr/ (e.g., /public/images/qr/kbzpay.png).
 */
export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "kbzpay",
    name: "KBZPay",
    accountName: "Mingalar English Team",
    accountNumber: "09-770-000-001",
    qrImagePath: "/images/qr/kbzpay.png",
    accentColor: "#0057B8",
    noteMm: "Note မှာ 'Support' လို့ ရေးပေးနိုင်ပါတယ်",
  },
  {
    id: "wavepay",
    name: "WavePay",
    accountName: "Mingalar English Team",
    accountNumber: "09-790-000-002",
    qrImagePath: "/images/qr/wavepay.png",
    accentColor: "#D97706",
    noteMm: "WavePay မှတစ်ဆင့် လွှဲပြီး Note မှာ 'Support' ထည့်ပေးနိုင်ပါတယ်",
  },
  {
    id: "ayapay",
    name: "AYA Pay",
    accountName: "Mingalar English Team",
    accountNumber: "09-420-000-003",
    qrImagePath: "/images/qr/ayapay.png",
    accentColor: "#DC2626",
    noteMm: "AYA Pay Note မှာ 'Mingalar Support' လို့ ရေးပေးနိုင်ပါတယ်",
  },
  {
    id: "cbpay",
    name: "CB Pay / Bank Transfer",
    accountName: "Mingalar English Team",
    accountNumber: "0010-6005-0000-1234",
    qrImagePath: "/images/qr/cbpay.png",
    accentColor: "#0F766E",
    noteMm: "CB Pay သို့မဟုတ် ဘဏ်လွှဲရာတွင် 'Support' ဟု မှတ်ချက်ထည့်နိုင်ပါတယ်",
  },
];
