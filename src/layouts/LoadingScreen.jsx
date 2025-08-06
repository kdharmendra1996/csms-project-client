export default function LoadingScreen() {
  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="flex flex-col items-center space-y-4 animate-fadeIn">
        <div className="w-20 h-20 animate-spin-slow">
          <img src="/logo.png" alt="Loading..." className="w-full h-full object-contain" />
        </div>
        <p className="text-green-600 text-lg font-medium tracking-wide">
          Please wait, loading...
        </p>
      </div>
    </div>
  );
}
