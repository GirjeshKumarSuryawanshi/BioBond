interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateChange: (template: string) => void;
}

export default function TemplateSelector({ selectedTemplate, onTemplateChange }: TemplateSelectorProps) {
  const templates = [
    {
      id: "classic",
      name: "Classic Blue",
      description: "Professional & Traditional",
      colorClass: "bg-blue-600",
      borderClass: "border-blue-600",
      bgClass: "bg-blue-50"
    },
    {
      id: "elegant",
      name: "Elegant Purple",
      description: "Modern & Sophisticated",
      colorClass: "bg-purple-600",
      borderClass: "border-purple-600",
      bgClass: "bg-purple-50"
    },
    {
      id: "modern",
      name: "Modern Gold",
      description: "Contemporary & Stylish",
      colorClass: "bg-amber-500",
      borderClass: "border-amber-500",
      bgClass: "bg-amber-50"
    }
  ];

  return (
    <div data-testid="template-selector">
      <h4 className="text-lg font-medium text-gray-900 mb-4">Select Template</h4>
      <div className="grid md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
              selectedTemplate === template.id
                ? `${template.borderClass} ${template.bgClass}`
                : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => onTemplateChange(template.id)}
            data-testid={`template-option-${template.id}`}
          >
            <div className="bg-white rounded p-3 mb-3 shadow-sm">
              <div className={`h-4 ${template.colorClass} rounded mb-2`}></div>
              <div className="h-2 bg-gray-200 rounded mb-1"></div>
              <div className="h-2 bg-gray-200 rounded w-3/4"></div>
            </div>
            <p className="text-sm font-medium text-center">{template.name}</p>
            <p className="text-xs text-gray-500 text-center">{template.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
