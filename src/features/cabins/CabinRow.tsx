import styled from 'styled-components';
import { HiSquare2Stack, HiPencil, HiTrash } from 'react-icons/hi2';

import Table from '@/ui/Table';
import Menus from '@/ui/Menus';
import Modal from '@/ui/Modal';
import ConfirmDelete from '@/ui/ConfirmDelete';
import UpdateCabinForm from './UpdateCabinForm';

import type { Cabin } from '@/services/apiCabins';

import { useDuplicateCabin } from './useDuplicateCabin';
import { useDeleteCabin } from './useDeleteCabin';

import { formatCurrency } from '@/utils';

const Img = styled.img`
  display: block;
  width: 6.4rem;

  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;

  transform: scale(1.5) translateX(-7px);
`;

const Cabin = styled.div`
  font-family: 'Sono';
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
`;

const Price = styled.div`
  font-family: 'Sono';
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: 'Sono';
  font-weight: 500;
  color: var(--color-green-700);
`;

export interface CabinRowProps {
  cabin: Cabin;
}

export default function CabinRow({ cabin }: CabinRowProps) {
  // Global Remote State
  const { duplicateCabin, isDuplicating } = useDuplicateCabin();

  function handleDuplicate() {
    duplicateCabin({
      name: `Copy of ${cabin.name}`,
      maxCapacity: cabin.maxCapacity,
      regularPrice: cabin.regularPrice,
      discount: cabin.discount,
      description: cabin.description,
      image: cabin.image,
    });
  }

  // Global Remote State
  const { deleteCabin, isDeleting } = useDeleteCabin();

  function handleDelete() {
    deleteCabin({ cabinId: cabin.id });
  }

  return (
    <Table.Row>
      <Img src={cabin.image} />
      <Cabin>{cabin.name}</Cabin>
      <div>Fits up to {cabin.maxCapacity} guests</div>
      <Price>{formatCurrency(cabin.regularPrice)}</Price>
      {cabin.discount ? (
        <Discount>{formatCurrency(cabin.discount)}</Discount>
      ) : (
        <span>&mdash;</span>
      )}
      <div>
        <Modal>
          <Menus.Menu>
            <Menus.Toggle id={String(cabin.id)} />

            <Menus.List id={String(cabin.id)}>
              <Menus.Button
                icon={<HiSquare2Stack />}
                onClick={handleDuplicate}
                disabled={isDuplicating}
              >
                Duplicate
              </Menus.Button>

              <Modal.Open opens="edit">
                <Menus.Button icon={<HiPencil />}>Update</Menus.Button>
              </Modal.Open>

              <Modal.Open opens="delete">
                <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
              </Modal.Open>
            </Menus.List>
          </Menus.Menu>

          <Modal.Window name="edit">
            <UpdateCabinForm isModalForm cabinToUpdate={cabin} />
          </Modal.Window>

          <Modal.Window name="delete">
            <ConfirmDelete
              resourceName="cabin"
              disabled={isDeleting}
              onConfirm={handleDelete}
              // onCloseModal will be passed down to the component by Modal.Window
              // onCloseModal={() => {}}
            />
          </Modal.Window>
        </Modal>
      </div>
    </Table.Row>
  );
}
