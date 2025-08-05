import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import MessageIcon from '@/components/icons/MessageIcon';
import FocusIcon from '@/components/icons/FocusIcon';
import TrashIcon from './icons/Trash';
import PencilIcon from './icons/PencilIcon';

const RowItemActionPopupAdvertisement = ({ isLast, onViewClick, onDeleteClick, onEditClick }) => {
  const baseBtnsClasses =
    'gap-1 text-sm leading-6 font-normal text-chineseBlack py-1';

  return (
    <div
      className={cn(
        'absolute z-10 right-4 top-full py-1.5 px-2 pl-3 space-y-[2px] border border-lightSilver rounded-xl bg-white max-620:right-0 w-[192px]',
        isLast && '-top-16'
      )}
    >

      <Button variant="flat" className={baseBtnsClasses} onClick={onEditClick}>
        <PencilIcon width={15} height={15} className="mt-[2px]" /> Edytuj
      </Button>

      <Button variant="flat" className={baseBtnsClasses} onClick={onViewClick}>
        <FocusIcon /> Zobacz
      </Button>

      <Button variant="flat" className={baseBtnsClasses} onClick={onDeleteClick}>
        <TrashIcon width={15} height={15} className="mt-[2px]" />
        Usuń
      </Button>
    </div>
  );
};

export default RowItemActionPopupAdvertisement;
