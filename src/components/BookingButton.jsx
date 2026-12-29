import { BOOKING_URL } from '../config/siteConfig';
import { useNavigate } from 'react-router-dom';

function BookingButton({ className, onRequest, fallbackTo = '#contact', label = 'Plan your training' }) {
  const navigate = useNavigate();

  const handleClick = (event) => {
    if (!BOOKING_URL) {
      event.preventDefault();
      if (onRequest) {
        onRequest();
      } else {
        navigate(fallbackTo);
      }
    }
  };

  return (
    <a
      href={BOOKING_URL || fallbackTo}
      className={['buttonLink', className].filter(Boolean).join(' ')}
      onClick={handleClick}
      target={BOOKING_URL ? '_blank' : undefined}
      rel={BOOKING_URL ? 'noopener noreferrer' : undefined}
    >
      {label}
    </a>
  );
}

export default BookingButton;
