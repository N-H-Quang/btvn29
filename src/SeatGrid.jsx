import { useDispatch, useSelector } from 'react-redux';
import { toggleSeat } from './store/seatSlice';

import seatsData from './seats.json';

const AISLE_COLUMN = 6;

export default function SeatGrid() {
    const dispatch = useDispatch();
    const { selectedSeats, seatsRequested } = useSelector((state) => state.seats);
    const selectedCount = selectedSeats.length;
    const maxSeats = parseInt(seatsRequested) || 0;

    return (
        <div className="space-y-8">
            <div className="text-center text-muted-foreground">
                <p className="text-sm">
                    Seats Selected: <span className="font-semibold text-accent">{selectedCount}</span> / {maxSeats}
                </p>
            </div>

            <div className="flex justify-center overflow-x-auto pb-4">
                <div className="bg-card border border-border p-6 rounded-lg">
                    <div className="flex gap-2 mb-4">
                        <div className="w-8"></div>
                        {seatsData[0].danhSachGhe.map((colEntry, idx) => {
                            const col = parseInt(colEntry.soGhe, 10);
                            return (
                                <div
                                    key={col}
                                    className={`w-10 h-10 flex items-center justify-center text-muted-foreground text-xs font-semibold ${col === AISLE_COLUMN ? 'mx-2' : ''}`}
                                >
                                    {col}
                                </div>
                            );
                        })}
                    </div>

                    {seatsData.slice(1).map((row) => (
                        <div key={row.hang} className="flex gap-2 mb-2 items-center">
                            <div className="w-8 text-muted-foreground text-sm font-semibold text-center">{row.hang}</div>
                            {row.danhSachGhe.map((seatEntry, idx) => {
                                const colIndex = idx + 1;
                                const seatId = seatEntry.soGhe;
                                const isReserved = !!seatEntry.daDat;
                                const isSelected = selectedSeats.includes(seatId);

                                if (colIndex === AISLE_COLUMN) {
                                    return (
                                        <div key={`${seatId}-aisle`} className="w-10 h-10 mx-2 flex items-center justify-center" />
                                    );
                                }

                                return (
                                    <button
                                        key={seatId}
                                        onClick={() => !isReserved && dispatch(toggleSeat(seatId))}
                                        disabled={isReserved}
                                        className={`w-10 h-10 rounded transition-all font-semibold text-xs ${isReserved
                                                ? 'bg-red-600 text-white cursor-not-allowed opacity-80'
                                                : isSelected
                                                    ? 'bg-green-600 text-white hover:opacity-90 cursor-pointer'
                                                    : 'bg-black text-white hover:opacity-90 cursor-pointer'
                                            }`}
                                        title={seatId}
                                    />
                                );
                            })}
                        </div>
                    ))}

                    <div className="mt-8 text-white font-bold py-3 text-center rounded bg-black">
                        SCREEN THIS WAY
                    </div>
                </div>
            </div>
        </div>
    );
}
