import { appService, settingsStore } from "../../../utils/store";
import Button from "../../Component/Button";
import Confirm from "../../Component/Confirm";
import { modalService } from "../../Component/modalService";
import Switcher from "../../Component/Switcher";

export const getHealOptions = () => [
  {
    id: 50,
    title: "Лечение",
    children: (
      <div class="List">
        <Button
          class="Item values"
          iconName="pen"
          value={settingsStore.survival.minHpPercent}
          onClick={() =>
            modalService.open(Confirm, {
              title: "Процент",
              noClose: true,
              showInput: true,
              isNumber: true,
              inputPlaceholder: "число",
              initialValue: settingsStore.survival.minHpPercent,
              onConfirm: (value: any) => appService.updateSetting("survival", "minHpPercent", value),
            })
          }
        >
          Процент для лечения:
        </Button>

        <Switcher title="Через арену ЛЧ" checked={settingsStore.survival.useArenaHeal} onChange={(value) => appService.updateSetting("survival", "useArenaHeal", value)} class="Item" />
        <Switcher title="Через Флауренцию" checked={settingsStore.survival.useArenaFlaur} onChange={(value) => appService.updateSetting("survival", "useArenaFlaur", value)} class="Item" />
      </div>
    ),
  },
];
