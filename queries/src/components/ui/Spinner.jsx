/** Small brand spinner used in the processing modal. */
export default function Spinner({ size = 18 }) {
  return <span className="bqSpin" style={{ width: size, height: size }} aria-hidden="true" />;
}
