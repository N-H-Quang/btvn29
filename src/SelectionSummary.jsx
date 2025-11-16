import { useDispatch, useSelector } from 'react-redux';
import { resetAllState } from './store/seatSlice';

export default function SelectionSummary() {
  const dispatch = useDispatch();
  const { customerName, seatsRequested, selectedSeats } = useSelector(
    (state) => state.seats
  );

  const handleReset = () => {
    dispatch(resetAllState());
  };

  return (
    <div className="space-y-6">
      <div className="bg-white text-chart-3 border border-chart-3 rounded-lg p-6 text-center mb-8">
        <h2 className="text-2xl font-bold text-chart-3">Selection Confirmed!</h2>
      </div>

      <div className="max-w-2xl mx-auto bg-card border border-border rounded-lg overflow-hidden bg-white text-chart-3">
        <table className="w-full text-foreground">
          <thead>
            <tr className="bg-secondary border-b border-border">
              <th className="px-6 py-4 text-left font-semibold text-foreground">Name</th>
              <th className="px-6 py-4 text-left font-semibold text-foreground">Number of Seats</th>
              <th className="px-6 py-4 text-left font-semibold text-foreground">Selected Seats</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border hover:bg-card/80 transition-colors">
              <td className="px-6 py-4">{customerName}</td>
              <td className="px-6 py-4">{seatsRequested}</td>
              <td className="px-6 py-4">
                <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium inline-block">
                  {selectedSeats.join(', ')}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="text-center">
        <button
          onClick={handleReset}
          className="px-8 py-3 bg-red-600 text-white cursor-pointer font-semibold rounded-lg hover:opacity-90 transition-opacity"
        >
          Book Another Ticket
        </button>
      </div>
    </div>
  );
}
