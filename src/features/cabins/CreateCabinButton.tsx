import Button from '@/ui/Button';
import Modal from '@/ui/Modal';
import CreateCabinForm from '@/features/cabins/CreateCabinForm';

export default function CreateCabinButton() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="cabin-form">
          <Button>Create new cabin</Button>
        </Modal.Open>
        <Modal.Window name="cabin-form">
          <CreateCabinForm isModalForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}
