import { BiodataFormData } from "@/types/biodata";

interface BiodataPreviewProps {
  formData: BiodataFormData;
}

export default function BiodataPreview({ formData }: BiodataPreviewProps) {
  const calculateAge = (dateOfBirth: string) => {
    if (!dateOfBirth) return "--";
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age.toString();
  };

  const getTemplateClasses = () => {
    switch (formData.template) {
      case "elegant":
        return "bg-gradient-to-br from-purple-50 to-purple-100";
      case "modern":
        return "bg-gradient-to-br from-amber-50 to-amber-100";
      default:
        return "bg-gradient-to-br from-blue-50 to-blue-100";
    }
  };

  const getHeaderColor = () => {
    switch (formData.template) {
      case "elegant":
        return "text-purple-600";
      case "modern":
        return "text-amber-600";
      default:
        return "text-blue-600";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-6" data-testid="text-preview-title">Live Preview</h3>
      <div className={`rounded-xl p-6 min-h-96 ${getTemplateClasses()}`} data-testid="biodata-preview">
        <div className="text-center">
          <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden">
            {formData.photoUrl ? (
              <img 
                src={formData.photoUrl} 
                alt="Profile" 
                className="w-full h-full object-cover"
                data-testid="img-profile-preview"
              />
            ) : (
              <i className="fas fa-user text-gray-400 text-4xl" data-testid="icon-profile-placeholder"></i>
            )}
          </div>
          <h4 className={`text-xl font-bold mb-2 ${getHeaderColor()}`} data-testid="text-name-preview">
            {formData.fullName || "Your Name"}
          </h4>
          <p className="text-gray-600 mb-4" data-testid="text-occupation-preview">
            {formData.occupation || "Your Occupation"}
          </p>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-white rounded-lg p-3" data-testid="card-age">
              <p className="font-medium text-gray-900">Age</p>
              <p className="text-gray-600">{calculateAge(formData.dateOfBirth)}</p>
            </div>
            <div className="bg-white rounded-lg p-3" data-testid="card-height">
              <p className="font-medium text-gray-900">Height</p>
              <p className="text-gray-600">{formData.height || "--"}</p>
            </div>
            <div className="bg-white rounded-lg p-3" data-testid="card-education">
              <p className="font-medium text-gray-900">Education</p>
              <p className="text-gray-600">{formData.education || "--"}</p>
            </div>
            <div className="bg-white rounded-lg p-3" data-testid="card-religion">
              <p className="font-medium text-gray-900">Religion</p>
              <p className="text-gray-600">{formData.religion || "--"}</p>
            </div>
            {formData.company && (
              <div className="bg-white rounded-lg p-3 col-span-2" data-testid="card-company">
                <p className="font-medium text-gray-900">Company</p>
                <p className="text-gray-600">{formData.company}</p>
              </div>
            )}
            {formData.income && (
              <div className="bg-white rounded-lg p-3 col-span-2" data-testid="card-income">
                <p className="font-medium text-gray-900">Annual Income</p>
                <p className="text-gray-600">₹{formData.income} Lakhs</p>
              </div>
            )}
            {formData.hobbies && (
              <div className="bg-white rounded-lg p-3 col-span-2" data-testid="card-hobbies">
                <p className="font-medium text-gray-900">Hobbies</p>
                <p className="text-gray-600">{formData.hobbies}</p>
              </div>
            )}
            {formData.expectations && (
              <div className="bg-white rounded-lg p-3 col-span-2" data-testid="card-expectations">
                <p className="font-medium text-gray-900">Partner Expectations</p>
                <p className="text-gray-600">{formData.expectations}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
