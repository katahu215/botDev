let originalConfirm: typeof window.confirm | null = null;

export const toggleAutoConfirm = (text?: string) => {
  // Сбрасываем предыдущий перехват
  if (originalConfirm) {
    window.confirm = originalConfirm;
    originalConfirm = null;

    console.log("[AutoConfirm] Предыдущий перехват сброшен");
  }

  if (!text) {
    console.log("[AutoConfirm] Перехват отключён");
    return;
  }

  // Сохраняем оригинальную функцию
  originalConfirm = window.confirm;

  window.confirm = function (message) {
    const received = String(message);
    const matched = received.includes(text);

    console.log("[AutoConfirm] Вызов confirm:", {
      expected: text,
      received,
      matched,
      stack: new Error().stack,
    });

    if (matched) {
      console.log("[AutoConfirm] Совпадение! Возвращаем TRUE");
      return true;
    }

    console.log("[AutoConfirm] Совпадения нет, вызываем ORIGINAL");

    return originalConfirm!.apply(this, [message]);
  };

  console.log("[AutoConfirm] Перехват установлен:", text);
};
