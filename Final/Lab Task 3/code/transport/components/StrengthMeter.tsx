type StrengthMeterProps = {
  password: string;
};
function StrengthMeter({ password }: StrengthMeterProps) {
    let strength = 0;
  let strengthText = "";
  let barClass = "w-0 bg-gray-300";
   if (password.length > 0) {
    strength++;

    if (password.length >= 8) {
      strength++;
    }
    if (/[A-Z]/.test(password)) {
      strength++;
    }

    if (/[0-9]/.test(password)) {
      strength++;
    }
    }

  if (strength <= 2) {
    strengthText = "Weak";
    barClass = "w-1/3 bg-red-500";
  }
   else if (strength === 3) {
    strengthText = "Medium";
    barClass = "w-2/3 bg-yellow-500";
  } 
   else if (strength === 4) {
    strengthText = "Strong";
    barClass = "w-full bg-green-500";
  }
  return (
    <div className="mt-2">
      {password.length > 0 && (
        <>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div className={`h-full rounded-full ${barClass}`}></div>
          </div>
           <p className="mt-1 text-xs text-gray-600">
            Password strength: {strengthText}
          </p>
        </>
      )}
    </div>
     );
}
export default StrengthMeter;