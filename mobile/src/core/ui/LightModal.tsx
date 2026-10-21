import { Modal, StatusBar, type ModalProps } from 'react-native';

/** Native dialogs have their own window. Apply the light-screen bar style after it opens. */
export function LightModal(props: ModalProps) {
  return <Modal {...props} onShow={event => {
    StatusBar.setBarStyle('dark-content', false);
    props.onShow?.(event);
  }} />;
}
