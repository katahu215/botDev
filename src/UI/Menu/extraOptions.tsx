import Button from "../Component/Button";

import { getNotificationOptions } from "./sections/notificationOptions";
import Switcher from "../Component/Switcher";
import { appService, settingsStore } from "../../utils/store";
import { getTimerOptions } from "./sections/timerOptions";

export const getExtraOptions = (pushScreen: (id: number) => void) => [
  {
    id: 1000,
    title: "Дополнительно",
    children: (
      <div class="List">
        <Button class="Item" onClick={() => pushScreen(1001)} iconName="bell">
          Уведомления
        </Button>
        <Button class="Item" onClick={() => pushScreen(1002)} iconName="timer">
          Отключение
        </Button>
        <Switcher title="Ночной режим" checked={settingsStore.isDarkTheme} onChange={(value) => appService.updateSetting("isDarkTheme", value)} class="Item" />
        <Switcher title="Эффект стекла" checked={settingsStore.glassEffect} onChange={(value) => appService.updateSetting("glassEffect", value)} class="Item" />
      </div>
    ),
  },
  ...getNotificationOptions(),
  ...getTimerOptions(),
];
