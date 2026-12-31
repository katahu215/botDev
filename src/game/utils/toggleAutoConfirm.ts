let originalConfirm: typeof window.confirm | null = null;

export const toggleAutoConfirm = (text?: string) => {
  // Сбрасываем предыдущий перехват
  if (originalConfirm) {
    window.confirm = originalConfirm;
    originalConfirm = null;
  }

  if (!text) return;

  // Сохраняем оригинальную функцию
  originalConfirm = window.confirm;

  window.confirm = function (message) {
    const received = String(message);
    const matched = received.includes(text);

    if (matched) return true;

    return originalConfirm!.apply(this, [message]);
  };
};
