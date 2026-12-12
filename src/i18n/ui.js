/**
 * Fixed interface labels (buttons, form fields, accessibility labels).
 * Wedding-specific copy lives in wedding.config.js instead.
 * Use {name} placeholders for values filled in at runtime.
 */
export const ui = {
  /* Language + music toggles */
  switchLanguage: { en: "Chuyển sang tiếng Việt", vi: "Switch to English" },
  playMusic: { en: "Play music", vi: "Bật nhạc" },
  muteMusic: { en: "Mute music", vi: "Tắt nhạc" },

  /* Envelope + hero */
  openInvitation: { en: "Open the invitation", vi: "Mở thiệp mời" },
  scrollToCountdown: {
    en: "Scroll to the countdown",
    vi: "Cuộn xuống phần đếm ngược",
  },

  /* Countdown */
  day: { en: "day", vi: "ngày" },
  days: { en: "days", vi: "ngày" },
  hours: { en: "hours", vi: "giờ" },
  minutes: { en: "minutes", vi: "phút" },
  seconds: { en: "seconds", vi: "giây" },

  /* Program */
  addToCalendar: { en: "Add to calendar", vi: "Thêm vào lịch" },
  googleCalendar: { en: "Google Calendar", vi: "Google Calendar" },
  icsCalendar: { en: "Apple / Outlook (.ics)", vi: "Apple / Outlook (.ics)" },

  /* Venue */
  getDirections: { en: "Get directions", vi: "Chỉ đường" },
  mapTo: { en: "Map to {name}", vi: "Bản đồ đến {name}" },

  /* Gallery */
  galleryHint: { en: "Tap a photo to view", vi: "Chạm vào ảnh để xem" },
  openPhoto: { en: "Open photo: {alt}", vi: "Xem ảnh: {alt}" },
  previousPhoto: { en: "Previous photo", vi: "Ảnh trước" },
  nextPhoto: { en: "Next photo", vi: "Ảnh tiếp theo" },
  close: { en: "Close", vi: "Đóng" },

  /* RSVP */
  fullName: { en: "Full name", vi: "Họ và tên" },
  namePlaceholder: {
    en: "As written on your invitation",
    vi: "Như ghi trên thiệp mời",
  },
  willYouAttend: { en: "Will you attend?", vi: "Bạn sẽ tham dự chứ?" },
  guests: { en: "Guests", vi: "Số khách" },
  noteLabel: {
    en: "A note for the couple (optional)",
    vi: "Lời nhắn gửi cô dâu chú rể (không bắt buộc)",
  },
  notePlaceholder: {
    en: "Dietary needs, song requests, well wishes",
    vi: "Yêu cầu ăn uống, bài hát yêu thích, lời chúc",
  },
  sending: { en: "Sending", vi: "Đang gửi" },
  sendRsvp: { en: "Send RSVP", vi: "Gửi xác nhận" },
  errName: {
    en: "Enter your full name so we can find you on the guest list.",
    vi: "Vui lòng nhập họ tên để chúng mình tìm bạn trong danh sách khách mời.",
  },
  errAttending: {
    en: "Choose whether you can attend.",
    vi: "Vui lòng cho biết bạn có thể tham dự hay không.",
  },
  errSend: {
    en: "The RSVP could not be sent. Check your connection and try again.",
    vi: "Không gửi được xác nhận. Vui lòng kiểm tra kết nối và thử lại.",
  },
  thankYou: { en: "Thank you, {name}", vi: "Cảm ơn {name}" },
  savedAccept: {
    en: "Your RSVP is saved. We cannot wait to celebrate with you.",
    vi: "Chúng mình đã nhận được phản hồi của bạn. Rất mong được chung vui cùng bạn!",
  },
  savedDecline: {
    en: "Your RSVP is saved. You will be missed, and we will raise a glass to you.",
    vi: "Chúng mình đã nhận được phản hồi của bạn. Sẽ nhớ bạn lắm, và chúng mình sẽ nâng ly vì bạn.",
  },
  sendAnother: { en: "Send another RSVP", vi: "Gửi phản hồi khác" },

  /* Gifts */
  copy: { en: "Copy", vi: "Sao chép" },
  copied: { en: "Copied", vi: "Đã sao chép" },

  /* Share */
  shareScript: { en: "Share the", vi: "Chia sẻ" },
  shareTitle: { en: "Invitation", vi: "Thiệp mời" },
  qrTitle: {
    en: "QR code for {one} and {two}'s invitation",
    vi: "Mã QR thiệp mời của {one} và {two}",
  },
};
