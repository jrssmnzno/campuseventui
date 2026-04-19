import { LoadingIcon } from "./Icons";

function LoadingFallback() {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "400px",
      flexDirection: "column",
      gap: "15px"
    }}>
      <div style={{
        animation: "spin 1s linear infinite"
      }}>
        <LoadingIcon size={50} />
      </div>
      <p style={{ color: "#666", fontSize: "1.1em" }}>Loading page...</p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default LoadingFallback;
