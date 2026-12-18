import { createMemo, createSignal, Show, type JSX } from "solid-js";
import Modal from "../Component/Modal";
import { VirtualSlider } from "../Component/Slider";
import Button from "../Component/Button";
import { getFightOptions } from "./sections/fightOption";
import { getLvlUpOptions } from "./sections/lvlUpOptions";
import { getCatchOptions } from "./sections/catchOptions";
import { getHealOptions } from "./sections/healOptions";
import { getAutoItemOptions } from "./sections/autoItemOptions";
import { getHalloweenOptions } from "./sections/halloweenOptions";
import { sessionStore } from "../../utils/store";
import { getExtraOptions } from "./extraOptions.tsx";
import { getComboOptions } from "./sections/comboOptions.tsx";
import { isMobile } from "../../utils/useMediaQuery.ts";

export type SettingMenuProps = {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  onExit: () => void;
  title?: string;
};

const SettingMenu = (props: SettingMenuProps): JSX.Element => {
  const [history, setHistory] = createSignal<number[]>([0]);

  const pushScreen = (id: number) => setHistory((prev) => [...prev, id]);
  const popScreen = () => setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));

  const menuList = (
    <div class="List">
      <Button class="Item" onClick={() => pushScreen(1)} iconName="sword">
        Бои
      </Button>
      <Button class="Item" onClick={() => pushScreen(20)} iconName="lvlUp">
        Прокачка
      </Button>
      <Button class="Item" onClick={() => pushScreen(30)} iconName="fishing">
        Ловля
      </Button>
      <Button class="Item" onClick={() => pushScreen(40)} iconName="routes">
        Комбо
      </Button>
      <Button class="Item" onClick={() => pushScreen(50)} iconName="heal">
        Лечение
      </Button>
      <Button class="Item" onClick={() => pushScreen(60)} iconName="auto-item">
        Автоинвентарь
      </Button>
      <Button class="Item" onClick={() => pushScreen(1000)} iconName="list">
        Дополнительно
      </Button>
      <Show when={sessionStore.permissions.isAdmin}>
        <Button class="Item" onClick={() => pushScreen(110)} iconName="ghost">
          Хэллоуин
        </Button>
      </Show>
    </div>
  );

  const options = [
    {
      id: 0,
      title: "Настройки",
      children: <Show when={isMobile()}>{menuList}</Show>,
    },
    //
    ...getFightOptions(pushScreen),
    ...getLvlUpOptions(pushScreen),
    ...getCatchOptions(pushScreen),
    ...getComboOptions(pushScreen),
    ...getHealOptions(),
    ...getAutoItemOptions(),

    ...getExtraOptions(pushScreen),

    ...getHalloweenOptions(),
  ];

  const activeScreen = createMemo(() => options.find((opt) => opt.id === history()[history().length - 1]));
  const handleTitle = createMemo(() => activeScreen()?.title);
  const handleBack = () => (history().length > 1 ? popScreen() : props.onClose());

  return (
    <Modal {...props} class="setting" title={handleTitle()} draggable onBack={history().length > 1 ? handleBack : undefined}>
      <Show when={!isMobile()}>
        <div class="left-menu">{menuList}</div>
      </Show>

      <VirtualSlider class="setting" history={history()} options={options} />
    </Modal>
  );
};

export default SettingMenu;
