import { Modal as NativeBaseModal } from "native-base";
import { PropTypes } from "prop-types";

const Modal = ({
  modalColor,
  showModal,
  setShowModal,
  children,
  style,
  showCloseButton,
  ...rest
}) => (
  <NativeBaseModal isOpen={showModal} onClose={() => setShowModal(false)}>
    <NativeBaseModal.Content maxWidth="400px" backgroundColor={modalColor} {...rest} style={style}>
      {showCloseButton && <NativeBaseModal.CloseButton />}
      <NativeBaseModal.Body>{children}</NativeBaseModal.Body>
    </NativeBaseModal.Content>
  </NativeBaseModal>
);

Modal.defaultProps = {
  modalColor: "colorBasic",
  showModal: false,
  setShowModal: () => {},
  style: {},
  showCloseButton: false,
};
Modal.propTypes = {
  modalColor: PropTypes.string,
  children: PropTypes.node.isRequired,
  showModal: PropTypes.bool,
  showCloseButton: PropTypes.bool,
  setShowModal: PropTypes.func,
  style: PropTypes.shape({}),
};

export default Modal;
