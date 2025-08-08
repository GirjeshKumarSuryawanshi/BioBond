import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="bg-gray-50 font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <i className="fas fa-heart text-blue-600 text-2xl mr-3"></i>
              <span className="text-xl font-bold text-gray-900">BiodataBuilder</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#templates" className="text-gray-600 hover:text-blue-600 transition-colors">Templates</a>
              <a href="#pricing" className="text-gray-600 hover:text-blue-600 transition-colors">Pricing</a>
              <Link href="/generator">
                <Button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors" data-testid="button-get-started">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6" data-testid="text-hero-title">
              Create Professional <span className="text-blue-600">Marriage Biodata</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-testid="text-hero-description">
              Build beautiful, professional marriage profiles with our easy-to-use generator. 
              Choose from elegant templates, upload photos, and share instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/generator">
                <Button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg" data-testid="button-start-creating">
                  <i className="fas fa-magic mr-2"></i>
                  Start Creating Free
                </Button>
              </Link>
              <Button variant="outline" className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors border-2 border-gray-200" data-testid="button-watch-demo">
                <i className="fas fa-play mr-2"></i>
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="text-features-title">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="text-features-description">
              Professional tools to create stunning marriage biodata that makes the right impression
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors" data-testid="card-feature-form">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-edit text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Easy Form Builder</h3>
              <p className="text-gray-600">Step-by-step guided form with live preview to create comprehensive profiles</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors" data-testid="card-feature-templates">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-palette text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Beautiful Templates</h3>
              <p className="text-gray-600">Choose from professionally designed templates that look stunning</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-amber-50 hover:bg-amber-100 transition-colors" data-testid="card-feature-sharing">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-share-alt text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Instant Sharing</h3>
              <p className="text-gray-600">Generate PDF and share directly on WhatsApp, Facebook, or Email</p>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Preview Section */}
      <section id="templates" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="text-templates-title">Beautiful Templates</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto" data-testid="text-templates-description">
              Choose from professionally designed templates that create lasting impressions
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Template 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden" data-testid="card-template-classic">
              <div className="bg-blue-600 p-6 text-white">
                <h4 className="text-lg font-semibold">Classic Template</h4>
                <p className="text-blue-100">Professional & Traditional</p>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                    <i className="fas fa-user text-gray-400 text-2xl"></i>
                  </div>
                  <div>
                    <h5 className="font-semibold">Name Placeholder</h5>
                    <p className="text-sm text-gray-600">Occupation</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Age:</span>
                    <span>28 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Height:</span>
                    <span>5'6"</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Template 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden" data-testid="card-template-elegant">
              <div className="bg-purple-600 p-6 text-white">
                <h4 className="text-lg font-semibold">Elegant Template</h4>
                <p className="text-purple-100">Modern & Sophisticated</p>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                    <i className="fas fa-user text-gray-400 text-2xl"></i>
                  </div>
                  <div>
                    <h5 className="font-semibold">Name Placeholder</h5>
                    <p className="text-sm text-gray-600">Occupation</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Age:</span>
                    <span>26 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Height:</span>
                    <span>5'4"</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Template 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden" data-testid="card-template-modern">
              <div className="bg-amber-500 p-6 text-white">
                <h4 className="text-lg font-semibold">Modern Template</h4>
                <p className="text-amber-100">Contemporary & Stylish</p>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                    <i className="fas fa-user text-gray-400 text-2xl"></i>
                  </div>
                  <div>
                    <h5 className="font-semibold">Name Placeholder</h5>
                    <p className="text-sm text-gray-600">Occupation</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Age:</span>
                    <span>30 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Height:</span>
                    <span>5'8"</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <i className="fas fa-heart text-blue-600 text-2xl mr-2"></i>
                <span className="text-xl font-bold">BiodataBuilder</span>
              </div>
              <p className="text-gray-400">Create professional marriage biodata with ease and share instantly with your loved ones.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Easy Form Builder</li>
                <li>Beautiful Templates</li>
                <li>PDF Generation</li>
                <li>Social Sharing</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <i className="fab fa-facebook text-2xl text-gray-400 hover:text-blue-600 cursor-pointer transition-colors"></i>
                <i className="fab fa-twitter text-2xl text-gray-400 hover:text-blue-600 cursor-pointer transition-colors"></i>
                <i className="fab fa-instagram text-2xl text-gray-400 hover:text-blue-600 cursor-pointer transition-colors"></i>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BiodataBuilder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
