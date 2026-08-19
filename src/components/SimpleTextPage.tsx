export default function SimpleTextPage({ title }: { title: string }) {
  return (
    <div className="pt-32 pb-32 bg-[#F9F8F6] text-[#2C2C2C] min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl font-serif mb-8">{title}</h1>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>This is a placeholder for the {title}. A real premium website would have legally reviewed text here.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.</p>
        </div>
      </div>
    </div>
  );
}
