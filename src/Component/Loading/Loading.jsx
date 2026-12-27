import { Hourglass } from "react-loader-spinner";
export default function Loading() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px 0",
        height: "100vh",
      }}
    >
      <Hourglass
        visible={true}
        height={48}
        width={48}
        ariaLabel="hourglass-loading"
        colors={["#306cce", "#72a1ed"]}
      />
    </div>
  );
}
