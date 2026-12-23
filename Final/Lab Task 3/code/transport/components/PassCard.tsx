type PassCardProps = {
  fullName: string;
  studentId: string;
  route: string;
  pickupSlot: string;
  months: string;
  onApplyAgain: () => void;
};

function PassCard({
  fullName,
  studentId,
  route,
  pickupSlot,
  months,
  onApplyAgain
}: PassCardProps) {
    const totalFare = Number(months) * 1500;
    return (
    <div className="w-full rounded-lg border-t-4 border-green-500 bg-white p-6 shadow-lg">

      <h2 className="mb-2 text-2xl font-bold text-green-700">
        Application Successful!
      </h2>
       <p className="mb-5 text-gray-600">
        Your AIUB transport pass application has been submitted.
      </p>
      <div className="space-y-3 text-gray-700">

        <p>
          <strong>Full Name:</strong> {fullName}
        </p>
                <p>
          <strong>Student ID:</strong> {studentId}
        </p>

        <p>
          <strong>Route:</strong> {route}
        </p>
         <p>
          <strong>Pickup Slot:</strong> {pickupSlot}
        </p>

        <p>
          <strong>Months:</strong> {months}
        </p>
         <p className="border-t border-gray-200 pt-3 text-lg font-bold text-gray-900">
          Total fare payable: {totalFare} Tk
        </p>

      </div>
        <button
        type="button"
        onClick={onApplyAgain}
        className="mt-6 w-full rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        Apply Again
      </button>
       </div>
  );

}
export default PassCard;