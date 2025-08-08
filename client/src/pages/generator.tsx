import { useState } from "react";
import { useLocation } from "wouter";
import { Link } from "wouter";
import BiodataForm from "@/components/biodata-form";
import BiodataPreview from "@/components/biodata-preview";
import ShareModal from "@/components/share-modal";
import { BiodataFormData } from "@/types/biodata";

export default function Generator() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<BiodataFormData>({
    fullName: "",
    dateOfBirth: "",
    gender: "",
    height: "",
    bloodGroup: "",
    religion: "",
    caste: "",
    subcaste: "",
    motherTongue: "",
    maritalStatus: "",
    address: "",
    phone: "",
    email: "",
    education: "",
    occupation: "",
    company: "",
    income: "",
    fatherName: "",
    fatherOccupation: "",
    motherName: "",
    motherOccupation: "",
    siblings: "",
    hobbies: "",
    expectations: "",
    photoUrl: "",
    template: "classic"
  });
  const [showShareModal, setShowShareModal] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  const totalSteps = 5;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (data: Partial<BiodataFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handlePDFGenerated = (url: string) => {
    setPdfUrl(url);
    setShowShareModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Progress Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900" data-testid="text-page-title">Create Your Biodata</h2>
            <Link href="/">
              <button className="text-gray-600 hover:text-gray-900" data-testid="button-back-home">
                <i className="fas fa-times text-xl"></i>
              </button>
            </Link>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {[1, 2, 3, 4, 5].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                    step < currentStep 
                      ? 'bg-green-500 text-white' 
                      : step === currentStep 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-300 text-gray-600'
                  }`} data-testid={`step-indicator-${step}`}>
                    {step}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    step <= currentStep ? 'text-gray-900' : 'text-gray-600'
                  }`}>
                    {step === 1 && 'Personal'}
                    {step === 2 && 'Education'}
                    {step === 3 && 'Family'}
                    {step === 4 && 'Photo'}
                    {step === 5 && 'Preview'}
                  </span>
                  {index < 4 && (
                    <div className="w-16 h-1 bg-gray-200 rounded ml-4">
                      <div 
                        className={`h-1 rounded transition-all duration-300 ${
                          step < currentStep ? 'bg-green-500 w-full' : step === currentStep ? 'bg-blue-600 w-1/2' : 'bg-blue-600 w-0'
                        }`}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <BiodataForm
            currentStep={currentStep}
            formData={formData}
            onUpdateFormData={updateFormData}
            onNextStep={nextStep}
            onPrevStep={prevStep}
            onPDFGenerated={handlePDFGenerated}
            totalSteps={totalSteps}
          />

          {/* Live Preview Section */}
          <BiodataPreview formData={formData} />
        </div>
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        pdfUrl={pdfUrl}
        biodataName={formData.fullName}
      />
    </div>
  );
}
