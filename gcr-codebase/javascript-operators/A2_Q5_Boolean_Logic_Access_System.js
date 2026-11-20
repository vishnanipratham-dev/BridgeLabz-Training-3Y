// Q5. Boolean Logic Access System
// Change these values to test different security conditions.
const isDoorLocked = true;
const isWindowClosed = true;
const isAlarmOn = true;
const isOwnerInside = true;

// All conditions must be true for the home to be secure.
const isSecure = isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside;

// The home is unsafe if any one of the conditions is false.
const isUnsafe = !isAlarmOn || !isDoorLocked || !isWindowClosed || !isOwnerInside;

if (isSecure && !isUnsafe) {
    console.log("Secure");
} else {
    console.log("Unsafe");
}
