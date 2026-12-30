// export const toggleSwitch = async (pressed: boolean) => {
//   let button = null;

import { delayInterface } from "../../utils/sleep";

//   if (sessionStore.isMobile) {
//     button = document.querySelector<HTMLElement>("#divDockUpper .btnSwitchWilds");
//   } else {
//     button = document.querySelector<HTMLElement>("#divInputButtons .btnSwitchWilds");
//   }

//   const isPressed = button?.classList.contains("pressed") ?? false;

//   await delayInterface();
//   if (pressed !== isPressed && button) {
//     // await ActionClick.handleClick("#divInputButtons .btnSwitchWilds");
//     return button.click();
//   }
// };

export const toggleSwitch = async (pressed: boolean) => {
  const btn = document.querySelector(".btnSwitchWilds") as HTMLElement;

  const isPressed = btn?.classList.contains("pressed");

  await delayInterface();
  if (pressed !== isPressed && btn) return btn.click();
};
