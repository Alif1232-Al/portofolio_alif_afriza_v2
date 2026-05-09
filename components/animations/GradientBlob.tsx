const GradientBlob = () => {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-violet-600 rounded-full blur-[120px] opacity-20" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-cyan-500 rounded-full blur-[120px] opacity-20" />

      <div className="absolute top-[40%] left-[40%] w-[250px] h-[250px] bg-pink-500 rounded-full blur-[120px] opacity-10" />

      <div className="absolute top-[20%] left-[30%] w-2 h-2 bg-white rounded-full opacity-20 animate-pulse" />

      <div className="absolute bottom-[30%] right-[20%] w-3 h-3 bg-violet-400 rounded-full opacity-20 animate-pulse" />
    </div>
  );
};

export default GradientBlob;