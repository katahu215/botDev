import { createSignal, Show } from "solid-js";
import Button from "./Button";
import Input from "./Input";
import Modal, { type ModalProps } from "./Modal";

export type ConfirmProps = ModalProps & {
  onConfirm: (value?: number) => void;
  showInput?: boolean;
  text?: string;
  inputPlaceholder?: string;
  initialValue?: number;
};

const Confirm = (props: ConfirmProps) => {
  const initialDisplay = props.initialValue ? String(props.initialValue) : "";
  const [inputValue, setInputValue] = createSignal(initialDisplay);

  const handleConfirm = (e?: Event) => {
    e?.preventDefault();
    props.onConfirm(props.showInput ? Number(inputValue()) || 0 : undefined);
    props.onClose?.();
  };

  const handleClose = () => props.onClose?.();

  return (
    <Modal {...props} onClose={handleClose}>
      <div class="Confirm">
        <div class="List">
          <Show when={props.text}>
            <div class="confirm-content">{props.text}</div>
          </Show>
          <form onSubmit={handleConfirm}>
            <Show when={props.showInput}>
              <Input value={inputValue()} onInput={setInputValue} placeholder={props.inputPlaceholder} isNumber />
            </Show>

            <div class="button-container">
              <Button class="Item cn" type="submit">
                Подтвердить
              </Button>
              <Button class="Item cn" onClick={handleClose}>
                Отмена
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Modal>
  );
};

export default Confirm;
