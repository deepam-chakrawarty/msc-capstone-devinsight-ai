import { Link } from 'react-router-dom';
import { Sparkles, GitBranch, BarChart, Zap, Shield, Clock } from 'lucide-react';

export function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6">
          <Sparkles className="w-8 h-8 text-primary-600" />
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          DevInsight AI
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          Intelligent engineering insights powered by Azure OpenAI. Analyze GitHub metrics, 
          generate AI-driven summaries, and optimize your development workflow.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/github" className="btn-primary">
            <GitBranch className="inline w-5 h-5 mr-2" />
            Analyze GitHub
          </Link>
          <Link to="/ai-insights" className="btn-secondary">
            <Sparkles className="inline w-5 h-5 mr-2" />
            Generate Insights
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8">
        <FeatureCard
          icon={<GitBranch className="w-8 h-8 text-blue-600" />}
          title="GitHub Analytics"
          description="Track pull requests, commits, and merge times across your repositories with real-time metrics."
        />
        <FeatureCard
          icon={<Sparkles className="w-8 h-8 text-purple-600" />}
          title="AI-Powered Insights"
          description="Generate intelligent summaries and recommendations using Azure OpenAI's advanced models."
        />
        <FeatureCard
          icon={<BarChart className="w-8 h-8 text-green-600" />}
          title="Data Visualization"
          description="Beautiful, intuitive dashboards that make complex metrics easy to understand at a glance."
        />
      </section>

      {/* Why DevInsight */}
      <section className="card bg-gradient-to-br from-primary-50 to-blue-50 border-primary-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Why DevInsight AI?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <BenefitCard
            icon={<Zap className="w-6 h-6 text-yellow-600" />}
            title="Fast & Efficient"
            description="Get insights in seconds, not hours"
          />
          <BenefitCard
            icon={<Shield className="w-6 h-6 text-blue-600" />}
            title="Secure & Reliable"
            description="Enterprise-grade security with Azure"
          />
          <BenefitCard
            icon={<Clock className="w-6 h-6 text-green-600" />}
            title="Real-Time Data"
            description="Always up-to-date metrics and analytics"
          />
        </div>
      </section>

      {/* Tech Stack */}
      <section className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Built with Modern Technology
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <TechBadge name="React + TypeScript" />
          <TechBadge name="NestJS" />
          <TechBadge name="Azure OpenAI" />
          <TechBadge name="MongoDB" />
          <TechBadge name="Tailwind CSS" />
          <TechBadge name="GitHub API" />
        </div>
      </section>

      {/* CTA */}
      <section className="card bg-primary-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-primary-100 mb-6 text-lg">
          Analyze your first repository or generate AI insights in minutes
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/github" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-6 rounded-lg transition-colors duration-200">
            Try GitHub Analytics
          </Link>
          <Link to="/ai-insights" className="bg-primary-700 hover:bg-primary-800 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200">
            Try AI Insights
          </Link>
        </div>
      </section>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-xl mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function BenefitCard({ icon, title, description }: BenefitCardProps) {
  return (
    <div className="flex items-start">
      <div className="flex-shrink-0 p-2 bg-white rounded-lg mr-4">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}

function TechBadge({ name }: { name: string }) {
  return (
    <span className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
      {name}
    </span>
  );
}

