interface SubHeaderProps {
  title: string;
  desc: string;
}

export default function SubHeader({ title, desc }: SubHeaderProps) {
  return (
    <header>
      <div className='mb-20'>
        <h1 className='font-inter text-foreground mb-6 text-3xl font-semibold'>
          {title}
        </h1>
        <p>{desc}</p>
      </div>
    </header>
  );
}
