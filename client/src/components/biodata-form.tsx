import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import TemplateSelector from "./template-selector";
import { BiodataFormData } from "@/types/biodata";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface BiodataFormProps {
  currentStep: number;
  formData: BiodataFormData;
  onUpdateFormData: (data: Partial<BiodataFormData>) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onPDFGenerated: (url: string) => void;
  totalSteps: number;
}

export default function BiodataForm({
  currentStep,
  formData,
  onUpdateFormData,
  onNextStep,
  onPrevStep,
  onPDFGenerated,
  totalSteps
}: BiodataFormProps) {
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const saveBiodataMutation = useMutation({
    mutationFn: async (data: BiodataFormData) => {
      const response = await apiRequest("POST", "/api/biodata", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Success",
        description: "Biodata saved successfully!",
      });
      return data;
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save biodata",
        variant: "destructive",
      });
    },
  });

  const generatePDFMutation = useMutation({
    mutationFn: async (biodataId: string) => {
      const response = await apiRequest("POST", "/api/generate-pdf", { biodataId });
      return response.json();
    },
    onSuccess: (data) => {
      onPDFGenerated(data.pdfUrl);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate PDF",
        variant: "destructive",
      });
    },
  });

  const uploadImageMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('photo', file);
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Upload failed');
      return response.json();
    },
    onSuccess: (data) => {
      onUpdateFormData({ photoUrl: data.photoUrl });
      toast({
        title: "Success",
        description: "Photo uploaded successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to upload photo",
        variant: "destructive",
      });
    },
  });

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      uploadImageMutation.mutate(file);
    }
  };

  const removePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview(null);
    onUpdateFormData({ photoUrl: "" });
  };

  const handleGeneratePDF = async () => {
    try {
      const biodata = await saveBiodataMutation.mutateAsync(formData);
      generatePDFMutation.mutate(biodata.id);
    } catch (error) {
      // Error handling is done in mutation callbacks
    }
  };

  const isGeneratingPDF = saveBiodataMutation.isPending || generatePDFMutation.isPending;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Step 1: Personal Details */}
      {currentStep === 1 && (
        <div data-testid="step-personal">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Personal Details</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => onUpdateFormData({ fullName: e.target.value })}
                data-testid="input-full-name"
              />
            </div>
            <div>
              <Label htmlFor="dob">Date of Birth *</Label>
              <Input
                id="dob"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => onUpdateFormData({ dateOfBirth: e.target.value })}
                data-testid="input-date-of-birth"
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender *</Label>
              <Select value={formData.gender} onValueChange={(value) => onUpdateFormData({ gender: value })}>
                <SelectTrigger data-testid="select-gender">
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="height">Height</Label>
              <Input
                id="height"
                type="text"
                placeholder="e.g., 5'6''"
                value={formData.height}
                onChange={(e) => onUpdateFormData({ height: e.target.value })}
                data-testid="input-height"
              />
            </div>
            <div>
              <Label htmlFor="bloodGroup">Blood Group</Label>
              <Select value={formData.bloodGroup} onValueChange={(value) => onUpdateFormData({ bloodGroup: value })}>
                <SelectTrigger data-testid="select-blood-group">
                  <SelectValue placeholder="Select Blood Group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="religion">Religion</Label>
              <Input
                id="religion"
                type="text"
                placeholder="Your religion"
                value={formData.religion}
                onChange={(e) => onUpdateFormData({ religion: e.target.value })}
                data-testid="input-religion"
              />
            </div>
            <div>
              <Label htmlFor="motherTongue">Mother Tongue</Label>
              <Input
                id="motherTongue"
                type="text"
                placeholder="Your mother tongue"
                value={formData.motherTongue}
                onChange={(e) => onUpdateFormData({ motherTongue: e.target.value })}
                data-testid="input-mother-tongue"
              />
            </div>
            <div>
              <Label htmlFor="maritalStatus">Marital Status</Label>
              <Select value={formData.maritalStatus} onValueChange={(value) => onUpdateFormData({ maritalStatus: value })}>
                <SelectTrigger data-testid="select-marital-status">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="divorced">Divorced</SelectItem>
                  <SelectItem value="widowed">Widowed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              rows={3}
              placeholder="Your complete address"
              value={formData.address}
              onChange={(e) => onUpdateFormData({ address: e.target.value })}
              data-testid="textarea-address"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div>
              <Label htmlFor="phone">Contact Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => onUpdateFormData({ phone: e.target.value })}
                data-testid="input-phone"
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => onUpdateFormData({ email: e.target.value })}
                data-testid="input-email"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Education & Professional */}
      {currentStep === 2 && (
        <div data-testid="step-education">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Education & Professional Details</h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="education">Highest Education *</Label>
              <Input
                id="education"
                type="text"
                placeholder="e.g., B.Tech in Computer Science"
                value={formData.education}
                onChange={(e) => onUpdateFormData({ education: e.target.value })}
                data-testid="input-education"
              />
            </div>
            <div>
              <Label htmlFor="occupation">Occupation *</Label>
              <Input
                id="occupation"
                type="text"
                placeholder="e.g., Software Engineer"
                value={formData.occupation}
                onChange={(e) => onUpdateFormData({ occupation: e.target.value })}
                data-testid="input-occupation"
              />
            </div>
            <div>
              <Label htmlFor="company">Company/Organization</Label>
              <Input
                id="company"
                type="text"
                placeholder="e.g., Google Inc."
                value={formData.company}
                onChange={(e) => onUpdateFormData({ company: e.target.value })}
                data-testid="input-company"
              />
            </div>
            <div>
              <Label htmlFor="income">Annual Income</Label>
              <Select value={formData.income} onValueChange={(value) => onUpdateFormData({ income: value })}>
                <SelectTrigger data-testid="select-income">
                  <SelectValue placeholder="Select Income Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-3">₹0 - ₹3 Lakhs</SelectItem>
                  <SelectItem value="3-5">₹3 - ₹5 Lakhs</SelectItem>
                  <SelectItem value="5-8">₹5 - ₹8 Lakhs</SelectItem>
                  <SelectItem value="8-12">₹8 - ₹12 Lakhs</SelectItem>
                  <SelectItem value="12-20">₹12 - ₹20 Lakhs</SelectItem>
                  <SelectItem value="20+">₹20+ Lakhs</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Family Details */}
      {currentStep === 3 && (
        <div data-testid="step-family">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Family Details</h3>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fatherName">Father's Name</Label>
                <Input
                  id="fatherName"
                  type="text"
                  placeholder="Father's full name"
                  value={formData.fatherName}
                  onChange={(e) => onUpdateFormData({ fatherName: e.target.value })}
                  data-testid="input-father-name"
                />
              </div>
              <div>
                <Label htmlFor="fatherOccupation">Father's Occupation</Label>
                <Input
                  id="fatherOccupation"
                  type="text"
                  placeholder="Father's occupation"
                  value={formData.fatherOccupation}
                  onChange={(e) => onUpdateFormData({ fatherOccupation: e.target.value })}
                  data-testid="input-father-occupation"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="motherName">Mother's Name</Label>
                <Input
                  id="motherName"
                  type="text"
                  placeholder="Mother's full name"
                  value={formData.motherName}
                  onChange={(e) => onUpdateFormData({ motherName: e.target.value })}
                  data-testid="input-mother-name"
                />
              </div>
              <div>
                <Label htmlFor="motherOccupation">Mother's Occupation</Label>
                <Input
                  id="motherOccupation"
                  type="text"
                  placeholder="Mother's occupation"
                  value={formData.motherOccupation}
                  onChange={(e) => onUpdateFormData({ motherOccupation: e.target.value })}
                  data-testid="input-mother-occupation"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="siblings">Siblings Information</Label>
              <Textarea
                id="siblings"
                rows={3}
                placeholder="Number of brothers/sisters and their details"
                value={formData.siblings}
                onChange={(e) => onUpdateFormData({ siblings: e.target.value })}
                data-testid="textarea-siblings"
              />
            </div>
            <div>
              <Label htmlFor="hobbies">Hobbies & Interests</Label>
              <Textarea
                id="hobbies"
                rows={3}
                placeholder="Your hobbies and interests"
                value={formData.hobbies}
                onChange={(e) => onUpdateFormData({ hobbies: e.target.value })}
                data-testid="textarea-hobbies"
              />
            </div>
            <div>
              <Label htmlFor="expectations">Partner Expectations</Label>
              <Textarea
                id="expectations"
                rows={3}
                placeholder="What you expect from your life partner"
                value={formData.expectations}
                onChange={(e) => onUpdateFormData({ expectations: e.target.value })}
                data-testid="textarea-expectations"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Photo Upload */}
      {currentStep === 4 && (
        <div data-testid="step-photo">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Upload Profile Photo</h3>
          <div className="space-y-6">
            <div 
              className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-600 transition-colors cursor-pointer"
              onClick={() => document.getElementById('photoInput')?.click()}
              data-testid="upload-area"
            >
              {!photoPreview ? (
                <div>
                  <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-4"></i>
                  <p className="text-lg font-medium text-gray-700 mb-2">Upload Your Photo</p>
                  <p className="text-sm text-gray-500 mb-4">Drag and drop your image here, or click to browse</p>
                  <input
                    type="file"
                    id="photoInput"
                    className="hidden"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={handlePhotoUpload}
                    data-testid="input-photo"
                  />
                  <Button 
                    type="button" 
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    disabled={uploadImageMutation.isPending}
                    data-testid="button-choose-file"
                  >
                    {uploadImageMutation.isPending ? "Uploading..." : "Choose File"}
                  </Button>
                  <p className="text-xs text-gray-400 mt-2">JPG or PNG, max 5MB</p>
                </div>
              ) : (
                <div data-testid="photo-preview">
                  <img 
                    src={photoPreview} 
                    alt="Profile preview" 
                    className="w-48 h-48 object-cover rounded-xl mx-auto mb-4 shadow-lg"
                  />
                  <Button 
                    type="button" 
                    variant="destructive" 
                    onClick={removePhoto}
                    data-testid="button-remove-photo"
                  >
                    <i className="fas fa-trash mr-1"></i>Remove Image
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Template Selection & Preview */}
      {currentStep === 5 && (
        <div data-testid="step-template">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Choose Template & Generate PDF</h3>
          <div className="space-y-6">
            <TemplateSelector
              selectedTemplate={formData.template}
              onTemplateChange={(template) => onUpdateFormData({ template })}
            />
            
            <div className="text-center">
              <Button
                className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
                onClick={handleGeneratePDF}
                disabled={isGeneratingPDF}
                data-testid="button-generate-pdf"
              >
                {isGeneratingPDF ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Generating...
                  </>
                ) : (
                  <>
                    <i className="fas fa-file-pdf mr-2"></i>
                    Generate PDF
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
        <Button
          variant="outline"
          onClick={onPrevStep}
          className={currentStep === 1 ? "invisible" : ""}
          data-testid="button-previous"
        >
          <i className="fas fa-chevron-left mr-1"></i>
          Previous
        </Button>
        <div className="flex-1"></div>
        {currentStep < totalSteps && (
          <Button
            onClick={onNextStep}
            className="bg-blue-600 text-white hover:bg-blue-700"
            data-testid="button-next"
          >
            Next
            <i className="fas fa-chevron-right ml-1"></i>
          </Button>
        )}
      </div>
    </div>
  );
}
