let originalConfirm: typeof window.confirm | null = null;

export const toggleAutoConfirm = (text?: string) => {
  if (originalConfirm) {
    window.confirm = originalConfirm;
    originalConfirm = null;
  }

  if (!text) return;

  originalConfirm = window.confirm;

  window.confirm = function (message) {
    if (String(message).includes(text)) return true;

    return originalConfirm!.apply(this, [message]);
  };
};
