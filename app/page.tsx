import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Brain, Shield, TrendingUp, Users, Zap, CheckCircle } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-infor-white">
      {/* Navigation */}
      <nav className="border-b border-infor-light-gray bg-infor-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Image 
                src="/logo.png" 
                alt="INFOR-AI Logo" 
                width={120} 
                height={40} 
                className="h-10 w-auto object-contain" 
              />
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" className="text-infor-gray hover:text-infor-navy font-medium">Client Portal</Button>
              </Link>
              <Link href="/back-office">
                <Button variant="ghost" className="text-infor-gray hover:text-infor-navy font-medium">Banker Login</Button>
              </Link>
              <Link href="/onboarding">
                <Button className="bg-infor-gradient hover:bg-infor-dark-blue text-white font-medium">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-infor-white via-infor-light-gray/20 to-infor-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-infor-navy mb-6 font-infor">
              Maximize Your Exit
              <span className="block text-infor-gold">with AI-Powered M&A</span>
            </h1>
            <p className="text-xl text-infor-gray max-w-3xl mx-auto mb-8 font-infor">
              ARIA's revolutionary AI platform transforms traditional 6-month M&A processes into 8-12 week accelerated transactions. 
              Combining investment banking expertise with cutting-edge automation to deliver optimal valuations and faster exits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/onboarding">
                <Button size="lg" className="text-lg px-8 py-4 bg-infor-gradient hover:bg-infor-dark-blue text-white font-medium">
                  Start M&A Process
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-infor-navy text-infor-navy hover:bg-infor-navy hover:text-white font-medium">
                  View Dashboard Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-infor-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-infor-navy mb-4 font-infor">
              Why Choose INFOR-AI?
            </h2>
            <p className="text-xl text-infor-gray max-w-2xl mx-auto font-infor">
              Combining cutting-edge AI technology with deep financial expertise to deliver 
              personalized banking solutions for your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border border-infor-light-gray shadow-lg hover:shadow-xl transition-all duration-300 hover:border-infor-gold">
              <CardHeader>
                <Brain className="h-12 w-12 text-infor-blue mb-4" />
                <CardTitle className="text-infor-navy font-infor">AI-Driven Insights</CardTitle>
                <CardDescription className="text-infor-gray">
                  Advanced algorithms analyze your business data to provide personalized financial recommendations and risk assessments.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-infor-light-gray shadow-lg hover:shadow-xl transition-all duration-300 hover:border-infor-gold">
              <CardHeader>
                <Zap className="h-12 w-12 text-infor-gold mb-4" />
                <CardTitle className="text-infor-navy font-infor">Lightning Fast Processing</CardTitle>
                <CardDescription className="text-infor-gray">
                  Get loan approvals, credit decisions, and financial analysis in minutes, not weeks. Our AI streamlines every process.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-infor-light-gray shadow-lg hover:shadow-xl transition-all duration-300 hover:border-infor-gold">
              <CardHeader>
                <Shield className="h-12 w-12 text-infor-blue mb-4" />
                <CardTitle className="text-infor-navy font-infor">Bank-Grade Security</CardTitle>
                <CardDescription className="text-infor-gray">
                  Your data is protected with enterprise-level security, encryption, and compliance with all financial regulations.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-infor-light-gray shadow-lg hover:shadow-xl transition-all duration-300 hover:border-infor-gold">
              <CardHeader>
                <Users className="h-12 w-12 text-infor-dark-blue mb-4" />
                <CardTitle className="text-infor-navy font-infor">Expert Human Support</CardTitle>
                <CardDescription className="text-infor-gray">
                  AI-powered efficiency backed by experienced investment bankers who understand your industry and business needs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-infor-light-gray shadow-lg hover:shadow-xl transition-all duration-300 hover:border-infor-gold">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-infor-gold mb-4" />
                <CardTitle className="text-infor-navy font-infor">Growth-Focused Solutions</CardTitle>
                <CardDescription className="text-infor-gray">
                  From working capital to expansion financing, we provide the financial tools your business needs to scale successfully.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border border-infor-light-gray shadow-lg hover:shadow-xl transition-all duration-300 hover:border-infor-gold">
              <CardHeader>
                <CheckCircle className="h-12 w-12 text-infor-blue mb-4" />
                <CardTitle className="text-infor-navy font-infor">Transparent Process</CardTitle>
                <CardDescription className="text-infor-gray">
                  Track your applications in real-time, communicate directly with your banker, and stay informed every step of the way.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-infor-light-gray/30 to-infor-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-infor-navy mb-4 font-infor">
              Comprehensive Financial Services
            </h2>
            <p className="text-xl text-infor-gray max-w-2xl mx-auto font-infor">
              Everything your growing business needs, powered by AI and backed by expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border border-infor-light-gray hover:border-infor-gold transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl text-infor-navy font-infor">Business Lending</CardTitle>
                <CardDescription className="text-base text-infor-gray">
                  Fast, flexible financing solutions tailored to your business needs.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-infor-gray">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />Equipment Financing</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />Working Capital Loans</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />Lines of Credit</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />SBA Loans</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 border border-infor-light-gray hover:border-infor-gold transition-all duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl text-infor-navy font-infor">Investment Advisory</CardTitle>
                <CardDescription className="text-base text-infor-gray">
                  Strategic financial guidance to optimize your business growth.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-infor-gray">
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />Growth Capital</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />M&A Advisory</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />Financial Planning</li>
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-infor-gold mr-2" />Risk Management</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-infor-gradient">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6 font-infor">
            Ready to Transform Your Business Finance?
          </h2>
          <p className="text-xl text-infor-light-blue mb-8 font-infor">
            Join hundreds of growing businesses that trust INFOR-AI for their financial needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/onboarding">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4 bg-infor-gold hover:bg-infor-light-gold text-infor-navy font-medium">
                Start AI Application
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-infor-navy font-medium">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="md:col-span-1">
              <div className="flex items-center mb-6">
                <Image 
                  src="/logo.white.png" 
                  alt="INFOR-AI Logo" 
                  width={120} 
                  height={40} 
                  className="h-10 w-auto object-contain" 
                />
              </div>
              <p className="text-gray-300 mb-6 font-infor">
                Innovative, Forward-Thinking Financial Advice
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-infor-gold transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-infor-gold transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Legal and Regulatory */}
            <div>
              <h3 className="text-lg font-semibold mb-4 font-infor">Legal and Regulatory</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors font-infor">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors font-infor">Terms of Use</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors font-infor">Regulatory Disclosures</a></li>
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <h3 className="text-lg font-semibold mb-4 font-infor">Subscribe</h3>
              <p className="text-gray-300 mb-4 font-infor">
                Sign up to receive the INFOR Financial podcast, management interviews and market insights
              </p>
              <div className="flex flex-col space-y-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:border-infor-gold"
                />
                <button className="bg-infor-gold hover:bg-infor-light-gold text-gray-900 px-4 py-2 rounded font-medium transition-colors">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4 font-infor">Contact</h3>
              <div className="space-y-2 text-gray-300 font-infor">
                <p className="font-semibold">Royal Bank Plaza, South Tower</p>
                <p>200 Bay Street, Suite 2350</p>
                <p>Toronto, ON M5J 2J2</p>
                <p className="mt-4">
                  <span className="text-infor-gold">E:</span> info@infor-ai.com
                </p>
                <p>
                  <span className="text-infor-gold">P:</span> (416) 646-2660
                </p>
                <p>
                  <span className="text-infor-gold">F:</span> (416) 981-7033
                </p>
              </div>
            </div>
          </div>

          {/* Regulatory Information */}
          <div className="border-t border-gray-700 pt-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="text-gray-300 text-sm font-infor">
                <p>INFOR-AI provides its broker-dealer services through its wholly-owned subsidiary, INFOR-AI Inc., which is a member of the Canadian Investment Regulatory Organization (CIRO) and the Canadian Investor Protection Fund (CIPF).</p>
              </div>
              <div className="flex justify-center">
                <div className="bg-gray-800 p-4 rounded">
                  <p className="text-xs text-gray-400 font-infor">Regulated by CIRO</p>
                  <p className="text-xs text-gray-400 font-infor">Canadian Investment</p>
                  <p className="text-xs text-gray-400 font-infor">Regulatory Organization</p>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="bg-gray-800 p-4 rounded">
                  <p className="text-lg font-bold text-white font-infor">CIPF</p>
                  <p className="text-xs text-gray-400 font-infor">MEMBER</p>
                  <p className="text-xs text-gray-400 font-infor">Canadian Investor Protection Fund</p>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-6">
            <div className="text-center text-gray-400 text-sm font-infor">
              © 2025 All Rights Reserved By INFOR-AI Inc.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}