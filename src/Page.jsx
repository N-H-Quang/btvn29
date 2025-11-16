import { useDispatch, useSelector } from "react-redux";
import SeatSelectionForm from "./SeatSelectionForm";
import SeatGrid from "./SeatGrid";
import { setConfirmed } from "./store/seatSlice";
import SelectionSummary from "./SelectionSummary";

function Page() {
    const dispatch = useDispatch();
    const {  seatsRequested, isSelecting, selectedSeats, confirmed } = useSelector(
        (state) => state.seats
    );

    return (
        <main className="min-h-screen bg-black text-foreground bg-[url(bgmovie.jpg)] bg-cover">
            <div className="flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-4xl">
                    <h1 className="text-center text-4xl md:text-5xl font-bold mb-12 tracking-tight text-white">
                        Movie Seat Selection
                    </h1>
                    {!isSelecting ? (<SeatSelectionForm />) : !confirmed ? (<><SeatGrid /><div className="text-center mt-8">
                        <button
                            onClick={() => { dispatch(setConfirmed(true)); }}
                            disabled={selectedSeats.length !== parseInt(seatsRequested)}
                            className="px-8 py-3 bg-red-600 text-white font-semibold cursor-pointer rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                        >
                            Confirm Selection
                        </button>
                    </div></>): (<SelectionSummary />)}
                </div>
            </div>
        </main>
    );
}

export default Page