import { useDispatch, useSelector } from 'react-redux';
import { setCustomerName, setIsSelecting, setSeatsRequested } from './store/seatSlice';

function SeatSelectionForm() {
    const dispatch = useDispatch();
    const { customerName, seatsRequested } = useSelector((state) => state.seats);

    return (
        <div className="bg-white border border-border rounded-lg p-8 max-w-2xl mx-auto shadow-lg ">
            <p className="text-accent text-lg mb-6 font-medium text-center">
                Fill The Required Details Below And Select Your Seats
            </p>

            <div className="flex flex-col gap-6 mb-8 sm:grid sm:grid-cols-2">
                <div>
                    <label className="block text-foreground font-medium mb-2">
                        Name <span className="text-destructive">*</span>
                    </label>
                    <input
                        type="text"
                        value={customerName}
                        onChange={(e) => dispatch(setCustomerName(e.target.value))}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground rounded focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                </div>

                <div>
                    <label className="block text-foreground font-medium mb-2">
                        Number of Seats
                    </label>
                    <input
                        type="number"
                        value={seatsRequested}
                        onChange={(e) => dispatch(setSeatsRequested(e.target.value))}
                        placeholder="Select number of seats"
                        min="1"
                        max="10"
                        className="w-full px-4 py-3 bg-input border border-border text-foreground placeholder-muted-foreground rounded focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                </div>
            </div>

            <div className="text-center mb-8">
                <button
                    onClick={() => { dispatch(setIsSelecting(true)); }}
                    disabled={!customerName || !seatsRequested}
                    className="px-8 py-3 bg-red-600 text-white cursor-pointer font-semibold rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                >
                    Start Selecting
                </button>
            </div>

            <div className="text-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-chart-3 rounded"></div>
                        <span className="text-muted-foreground">Selected Seat</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-destructive rounded"></div>
                        <span className="text-muted-foreground">Reserved Seat</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-accent rounded"></div>
                        <span className="text-muted-foreground">Empty Seat</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SeatSelectionForm