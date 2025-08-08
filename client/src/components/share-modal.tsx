import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
  biodataName: string;
}

export default function ShareModal({ isOpen, onClose, pdfUrl, biodataName }: ShareModalProps) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `biodata-${biodataName}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWhatsAppShare = () => {
    const message = `Check out my marriage biodata: ${biodataName}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleEmailShare = () => {
    const subject = `Marriage Biodata - ${biodataName}`;
    const body = `Please find attached my marriage biodata.\n\nBest regards,\n${biodataName}`;
    const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url);
  };

  const handleFacebookShare = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const handleInstagramShare = () => {
    // Instagram doesn't have direct sharing API, so we'll show a message
    alert("Please save the PDF and share it manually on Instagram");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="share-modal">
        <DialogHeader>
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-check text-white text-2xl"></i>
          </div>
          <DialogTitle className="text-2xl font-bold text-gray-900 text-center" data-testid="text-success-title">
            PDF Generated Successfully!
          </DialogTitle>
          <DialogDescription className="text-gray-600 text-center" data-testid="text-success-description">
            Your biodata is ready. Share it with your family and friends.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Download Button */}
          <Button 
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            onClick={handleDownload}
            data-testid="button-download-pdf"
          >
            <i className="fas fa-download mr-2"></i>
            Download PDF
          </Button>
          
          {/* Share Options */}
          <div className="grid grid-cols-2 gap-3">
            <Button 
              className="flex items-center justify-center py-3 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              onClick={handleWhatsAppShare}
              data-testid="button-share-whatsapp"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              WhatsApp
            </Button>
            <Button 
              className="flex items-center justify-center py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              onClick={handleEmailShare}
              data-testid="button-share-email"
            >
              <i className="fas fa-envelope mr-2"></i>
              Email
            </Button>
            <Button 
              className="flex items-center justify-center py-3 px-4 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition-colors"
              onClick={handleFacebookShare}
              data-testid="button-share-facebook"
            >
              <i className="fab fa-facebook mr-2"></i>
              Facebook
            </Button>
            <Button 
              className="flex items-center justify-center py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors"
              onClick={handleInstagramShare}
              data-testid="button-share-instagram"
            >
              <i className="fab fa-instagram mr-2"></i>
              Instagram
            </Button>
          </div>
          
          <Button 
            variant="outline"
            className="w-full text-gray-600 hover:text-gray-900 transition-colors"
            onClick={onClose}
            data-testid="button-close-modal"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
