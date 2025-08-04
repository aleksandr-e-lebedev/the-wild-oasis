import { useNavigate } from 'react-router';
import styled from 'styled-components';
import {
  HiEye,
  HiArrowDownOnSquare,
  HiArrowUpOnSquare,
  HiTrash,
} from 'react-icons/hi2';

import Table from '@/ui/Table';
import Tag from '@/ui/Tag';
import Menus from '@/ui/Menus';
import Modal from '@/ui/Modal';
import ConfirmDelete from '@/ui/ConfirmDelete';

const Cabin = styled.div`
  font-family: 'Sono';
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    font-size: 1.2rem;
    color: var(--color-grey-500);
  }
`;

const Amount = styled.div`
  font-family: 'Sono';
  font-weight: 500;
`;

type Status = 'unconfirmed' | 'checked-in' | 'checked-out';
type TagType = 'blue' | 'green' | 'silver';

const statusToTagType: Record<Status, TagType> = {
  unconfirmed: 'blue',
  'checked-in': 'green',
  'checked-out': 'silver',
};

export default function BookingRow() {
  const booking = {
    id: 123,
    status: 'unconfirmed',
  };

  // Global Remote State Management
  const isCheckingOut = false;
  const checkout = () => {};
  const isDeleting = false;
  const deleteBooking = () => {};

  // Global UI/Navigation State
  const navigate = useNavigate();

  return (
    <Table.Row>
      <Cabin>%001%</Cabin>

      <Stacked>
        <span>%GUEST_NAME%</span>
        <span>%GUEST_EMAIL%</span>
      </Stacked>

      <Stacked>
        <span>%Today% &rarr; %4% night stay</span>
        <span>%Aug 04 2025% &mdash; %Aug 08 2025%</span>
      </Stacked>

      <Tag $type={statusToTagType.unconfirmed}>%unconfirmed%</Tag>

      <Amount>%$420.00%</Amount>

      <Modal>
        <Menus.Menu>
          <Menus.Toggle id={'%123%'} />
          <Menus.List id={'%123%'}>
            <Menus.Button
              icon={<HiEye />}
              onClick={() => {
                void navigate(`/bookings/${String(booking.id)}`);
              }}
            >
              See details
            </Menus.Button>

            {booking.status === 'unconfirmed' && (
              <Menus.Button
                icon={<HiArrowDownOnSquare />}
                onClick={() => {
                  void navigate(`/checkin/${String(booking.id)}`);
                }}
              >
                Check in
              </Menus.Button>
            )}

            {booking.status === 'checked-in' && (
              <Menus.Button
                icon={<HiArrowUpOnSquare />}
                onClick={() => {
                  return;
                }}
                disabled={isCheckingOut}
              >
                Check out
              </Menus.Button>
            )}

            <Modal.Open opens="delete">
              <Menus.Button icon={<HiTrash />}>Delete booking</Menus.Button>
            </Modal.Open>
          </Menus.List>
        </Menus.Menu>

        <Modal.Window name="delete">
          <ConfirmDelete
            resourceName="booking"
            disabled={isDeleting}
            onConfirm={() => {
              return;
            }}
            // onCloseModal will be passed down to the component by Modal.Window
            // onCloseModal={() => {}}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}
