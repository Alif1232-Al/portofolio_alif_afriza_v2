interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle = ({
  title,
  subtitle,
}: SectionTitleProps) => {
  return (
    <div className="mb-14">
      <h2 className="text-4xl md:text-5xl font-bold gradient-text">
        {title}
      </h2>

      {subtitle && (
        <p className="text-zinc-400 mt-4 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;