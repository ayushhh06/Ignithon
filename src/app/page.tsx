'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

interface Resource {
  title: string;
  subject: string;
  grade: string;
  type: string;
  link: string;
}

const resourcesData: Resource[] = [
  { title: 'Introduction to Algebra', subject: 'math', grade: 'middle', type: 'video', link: '#' },
  { title: 'The Water Cycle Explained', subject: 'science', grade: 'primary', type: 'article', link: '#' },
  { title: 'World War II Overview', subject: 'history', grade: 'high', type: 'video', link: '#' },
  { title: 'Grammar Basics: Nouns', subject: 'english', grade: 'primary', type: 'exercise', link: '#' },
  { title: 'Photosynthesis for Kids', subject: 'science', grade: 'middle', type: 'video', link: '#' },
  { title: 'Geometry Fundamentals', subject: 'math', grade: 'high', type: 'article', link: '#' },
  { title: 'Shakespeare\'s Sonnets', subject: 'english', grade: 'high', type: 'article', link: '#' },
  { title: 'The Roman Empire', subject: 'history', grade: 'middle', type: 'video', link: '#' },
  { title: 'Basic Arithmetic Practice', subject: 'math', grade: 'primary', type: 'exercise', link: '#' },
];

const subjectColors: Record<string, { bg: string; text: string }> = {
  math: { bg: 'bg-blue-100', text: 'text-blue-800' },
  science: { bg: 'bg-green-100', text: 'text-green-800' },
  history: { bg: 'bg-yellow-100', text: 'text-yellow-800' },
  english: { bg: 'bg-indigo-100', text: 'text-indigo-800' },
  default: { bg: 'bg-slate-100', text: 'text-slate-800' },
};


export default function HomePage() {
  const [filters, setFilters] = useState({ subject: 'all', grade: 'all' });
  const [filteredResources, setFilteredResources] = useState<Resource[]>(resourcesData);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const newFilteredResources = resourcesData.filter(resource => {
      const subjectMatch = filters.subject === 'all' || resource.subject === filters.subject;
      const gradeMatch = filters.grade === 'all' || resource.grade === filters.grade;
      return subjectMatch && gradeMatch;
    });
    setFilteredResources(newFilteredResources);
  }, [filters]);
  
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  
  const handleTutorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    toast({
        title: 'Feature Not Available',
        description: 'The "Become a Tutor" feature is not yet implemented.',
        variant: 'destructive',
    });
  }

  return (
    <>
       <style jsx global>{`
         body {
            font-family: 'Inter', sans-serif;
            background-color: #f8fafc; /* slate-50 */
        }
        .hero-gradient {
            background: linear-gradient(135deg, #3b82f6, #10b981);
        }
        .card-hover {
            transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .card-hover:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
        }
        .modal-bg {
            background-color: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(8px);
        }
      `}</style>
      <main>
        {/* Hero Section */}
        <section className="hero-gradient text-white">
          <div className="container mx-auto px-6 py-20 md:py-32 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">Quality Education for Every Child</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-blue-100">Connecting students in underserved communities with free learning resources and volunteer tutors from around the world.</p>
            <a href="#resources" onClick={handleSmoothScroll} className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-slate-100 transition duration-300 shadow-lg">Explore Resources</a>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">How It Works</h2>
              <p className="text-slate-600 mt-4 max-w-2xl mx-auto">A simple, inclusive, and effective path to better learning.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-10">
              <div className="text-center p-6 bg-white rounded-xl shadow-lg card-hover">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-500 mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 12-3-9-9 3-4 11 11 4 3-9-9-3z"></path><path d="M11 15l-1.1-2.5-2.5-1.1L15 11z"></path></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">1. Discover Resources</h3>
                <p className="text-slate-600">Browse our library of free, high-quality educational materials curated for various subjects and grade levels.</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg card-hover">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-500 mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">2. Connect with Tutors</h3>
                <p className="text-slate-600">Find and schedule sessions with volunteer tutors who are passionate about helping you succeed.</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg card-hover">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-500 mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">3. Achieve Your Goals</h3>
                <p className="text-slate-600">Empower your learning journey, build confidence, and unlock your full potential.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <section id="resources" className="py-20 bg-slate-100">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Explore Learning Resources</h2>
              <p className="text-slate-600 mt-4 max-w-2xl mx-auto">Find videos, articles, and exercises. Use the filters to narrow your search.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
              <select 
                value={filters.subject}
                onChange={e => setFilters({...filters, subject: e.target.value})}
                className="w-full md:w-auto p-3 border border-slate-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Subjects</option>
                <option value="math">Mathematics</option>
                <option value="science">Science</option>
                <option value="history">History</option>
                <option value="english">English</option>
              </select>
              <select 
                value={filters.grade}
                onChange={e => setFilters({...filters, grade: e.target.value})}
                className="w-full md:w-auto p-3 border border-slate-300 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Grades</option>
                <option value="primary">Primary (1-5)</option>
                <option value="middle">Middle (6-8)</option>
                <option value="high">High (9-12)</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredResources.length > 0 ? (
                filteredResources.map((resource, index) => {
                  const color = subjectColors[resource.subject] || subjectColors.default;
                  return (
                    <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <span className={`${color.bg} ${color.text} text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full capitalize`}>{resource.subject}</span>
                          <span className="text-xs font-medium text-slate-500 capitalize">{resource.grade} Grade</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-4">{resource.title}</h3>
                        <a href={resource.link} className="font-semibold text-blue-500 hover:text-blue-600 transition duration-300">
                          View Resource &rarr;
                        </a>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="text-center text-slate-500 py-10 col-span-full">
                  <h3 className="text-xl font-semibold">No resources found</h3>
                  <p>Please try adjusting your filters.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Join as a Tutor Section */}
        <section id="join" className="py-20">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Empower the Next Generation</h2>
              <p className="text-slate-600 text-lg mb-8">Share your knowledge and make a lasting impact. Join our community of volunteer tutors and help shape a brighter future for students everywhere.</p>
              <a href="#" onClick={handleTutorClick} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 shadow-lg">Become a Tutor Today</a>
            </div>
          </div>
        </section>
      </main>

       {isLoginModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-bg transition-opacity duration-300 opacity-100"
          onClick={() => setLoginModalOpen(false)}
        >
          <div 
            className="bg-gradient-to-br from-blue-300 to-yellow-300 rounded-3xl shadow-2xl p-8 max-w-sm w-full relative transform scale-100 transition-transform duration-300 ease-out"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setLoginModalOpen(false)}
              className="absolute top-4 right-4 text-blue-800 hover:text-blue-900 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <h3 className="text-3xl font-bold text-center text-blue-900 mb-6 drop-shadow-sm">Ready to Learn? 🚀</h3>

            <form className="space-y-4" onSubmit={e => {e.preventDefault(); router.push('/login')}}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-blue-800">Your Email</label>
                <input type="email" id="email" name="email" className="mt-1 block w-full p-3 border border-blue-400 rounded-lg shadow-sm focus:ring-blue-600 focus:border-blue-600 transition-colors" required />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-blue-800">Your Password</label>
                <input type="password" id="password" name="password" className="mt-1 block w-full p-3 border border-blue-400 rounded-lg shadow-sm focus:ring-blue-600 focus:border-blue-600 transition-colors" required />
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-blue-600 border-blue-400 rounded focus:ring-blue-600" />
                  <label htmlFor="remember-me" className="ml-2 text-blue-800">Keep me logged in!</label>
                </div>
                <a href="#" className="font-medium text-blue-800 hover:text-blue-900 transition-colors">Forgot your secret code?</a>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg">Let's Go!</button>
            </form>

            <div className="relative mt-6">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-blue-400"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-yellow-300 px-2 text-blue-800 font-semibold">Or blast off with</span>
              </div>
            </div>

            <div className="mt-6">
              <button className="w-full flex items-center justify-center px-4 py-3 border-2 border-blue-600 rounded-lg shadow-md font-bold text-blue-800 bg-white hover:bg-blue-50 transition-colors">
                <svg className="h-6 w-6 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                 Google
              </button>
            </div>
            
            <p className="mt-4 text-center text-sm">
              New here? <a href="#" className="font-bold text-blue-800 hover:text-blue-900 transition-colors">Sign up and join the adventure!</a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
