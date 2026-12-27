import { BOOKING_URL } from '../config/siteConfig';
import { useNavigate } from 'react-router-dom';

function BookingButton({ className, onRequest, fallbackTo = '#contact' }) {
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
      className={className}
      onClick={handleClick}
      target={BOOKING_URL ? '_blank' : undefined}
      rel={BOOKING_URL ? 'noopener noreferrer' : undefined}
    >
      Request a proposal
    </a>
  );
}

export default BookingButton;
