export const toggleSwitch = (pressed: boolean) => {
  const btn = document.querySelector(".btnSwitchWilds") as HTMLElement;

  const isPressed = btn?.classList.contains("pressed");

  if (pressed !== isPressed && btn) return btn.click();
};
