import { GitBranch, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-sky-500 flex items-center justify-center">
                <GitBranch className="h-5 w-5 text-white" />
              </div>
              <span className="font-semibold text-lg">TeamFlow</span>
            </div>
            <p className="text-sm text-slate-600">
              A professional Git Flow practice platform for development teams.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  API Reference
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  Git Flow Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  Best Practices
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-600 transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="h-9 w-9 rounded-lg bg-slate-200 hover:bg-sky-500 hover:text-white transition-colors flex items-center justify-center"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-lg bg-slate-200 hover:bg-sky-500 hover:text-white transition-colors flex items-center justify-center"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-lg bg-slate-200 hover:bg-sky-500 hover:text-white transition-colors flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-600">
          <p>&copy; {currentYear} TeamFlow. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-sky-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-sky-600 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-sky-600 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
