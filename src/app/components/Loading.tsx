const Loading = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-50">
      <div className="w-12 h-12 border-4 border-amber-500 border-dashed rounded-full animate-spin"></div>
    </div>
  );
};
export default Loading