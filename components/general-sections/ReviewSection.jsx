import Image from 'next/image';
import AvatarImage from '@/assets/avatars/avatar-1.png';

const ReviewSection = ({ children, className }) => {
  return (
    <div className={className}>
      {children}
      <hr className="my-6 border-gray-200" />
    </div>
  );
};

export default ReviewSection;