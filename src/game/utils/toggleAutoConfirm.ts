let originalConfirm: typeof window.confirm | null = null;

export const toggleAutoConfirm = (text?: string) => {
  if (originalConfirm) {
    window.confirm = originalConfirm;
    originalConfirm = null;
  }

  if (!text) return;

  originalConfirm = window.confirm;

  window.confirm = function (message) {
    const received = String(message);
    const matched = received.includes(text);

    console.log("[AutoConfirm]", {
      expected: text,
      received,
      matched,
    });

    if (matched) return true;

    return originalConfirm!.apply(this, [message]);
  };

  console.log("[AutoConfirm] Перехват установлен");
};
