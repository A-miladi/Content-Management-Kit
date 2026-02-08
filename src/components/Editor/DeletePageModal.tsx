import { FC } from "react";
import Modal from "@/components/ui/Modal";
import { Alert } from "../Alert";

interface DeletePageModalProps {
  showDeleteModal: boolean;
  setShowDeleteModal: (show: boolean) => void;
  confirmDeletePage: () => void;
}

export const DeletePageModal: FC<DeletePageModalProps> = ({
  showDeleteModal,
  setShowDeleteModal,
  confirmDeletePage,
}) => {
  if (!showDeleteModal) return null;

  return (
    <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
      <Alert
        onClose={() => setShowDeleteModal(false)}
        title="آیا از حذف صفحه اطمینان دارید؟"
        type="error"
        action={confirmDeletePage}
      />
    </Modal>
  );
};
