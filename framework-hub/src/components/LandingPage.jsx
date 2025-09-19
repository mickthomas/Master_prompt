import { useState, useEffect } from 'react';
import { ArrowRight, Check, Star, Crown, Zap, Target, Users, Lock, TrendingUp, Quote } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

export function LandingPage({ onGetStarted }) {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const frameworks = [
    { icon: '📊', name: 'R.E.P.O.R.T.', type: 'Text-to-Text', tools: 'ChatGPT, Claude', color: 'from-green-500 to-teal-600' },
    { icon: '🎬', name: 'M.O.T.I.O.N.', type: 'Text-to-Video', tools: 'Runway, Pika, Veo', color: 'from-purple-500 to-pink-600' },
    { icon: '🎵', name: 'R.H.Y.T.H.M.', type: 'Text-to-Music', tools: 'Suno, Udio', color: 'from-orange-500 to-red-600' },
    { icon: '🎯', name: 'F.O.C.U.S.', type: 'Text-to-Image', tools: 'Midjourney, DALL·E', color: 'from-blue-500 to-purple-600' },
    { icon: '💻', name: 'C.O.D.E.R.', type: 'Vibe Coding', tools: 'Custom AI Tools', color: 'from-cyan-500 to-blue-600' }
  ];

  const pricingPlans = [
    {
      name: 'Single Framework',
      price: 49,
      description: '1 Framework + Access + Templates',
      features: ['Complete framework breakdown', 'Ready-made templates', 'Private portal access'],
      popular: false
    },
    {
      name: 'Any 2 Frameworks',
      price: 89,
      description: '2 Frameworks of your choice',
      features: ['2 frameworks of choice', 'Cross-framework examples', 'Priority support'],
      popular: false
    },
    {
      name: 'Any 3 Frameworks',
      price: 129,
      description: '3 Frameworks + Prompt Bundle',
      features: ['3 frameworks + bundle', 'Advanced techniques', 'Video tutorials', 'Community access'],
      popular: false
    },
    {
      name: 'Any 4 Frameworks',
      price: 169,
      description: '4 Frameworks + Advanced Prompting Guide',
      features: ['All 4 frameworks', 'Advanced prompting guide', 'Exclusive workshops'],
      popular: false
    },
    {
      name: 'All 5 Frameworks',
      price: 199,
      description: 'Full Mastery Suite + Bonus Updates',
      features: ['All 5 frameworks', 'Bonus advanced techniques', 'Video tutorials', 'Private community', 'Monthly Q&A sessions', '1-on-1 consultation'],
      popular: true
    }
  ];

  const testimonials = [
    {
      quote: "I've spent hundreds on courses. These frameworks gave me more in 30 minutes than all of them combined.",
      author: "Emma T.",
      role: "Content Strategist"
    },
    {
      quote: "We use these in our agency for text + image work. Clients think we've hired a pro studio.",
      author: "Jono W.",
      role: "Creative Director"
    }
  ];

  const benefits = [
    "Unlock expert prompting structures",
    "Save hours. Achieve pro-level results",
    "Build your creative edge – in any AI tool"
  ];

  const targetAudience = [
    "Solopreneurs building content or products",
    "Agencies using AI in campaigns",
    "Educators or AI consultants training teams",
    "Power users looking to 10x their output"
  ];

  const accessFeatures = [
    "Hosted on our private AI micro-site",
    "Access anywhere, anytime",
    "Includes framework updates + new examples",
    "Updated regularly with AI advancements"
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
        <div className="relative max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 text-lg">
              ✨ BECOME A MASTER PROMPT BUILDER ✨
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="bg-gradient-to-r from-purple-500 to-purple-700 bg-clip-text text-transparent">Prompt Smarter.</span>
              <span className="bg-gradient-to-r from-green-500 to-green-700 bg-clip-text text-transparent"> Create Better.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              The world's most powerful AI Prompting Frameworks – now available for Text, Image, Music, Video, and Code.
            </p>
          </div>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center justify-center gap-3 text-lg">
                <Check className="w-6 h-6 text-green-500" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border">
            <p className="text-lg text-muted-foreground mb-4">
              💡 For creators, entrepreneurs, and anyone using generative AI to work faster, create better, and stand out.
            </p>
          </div>

          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-xl"
          >
            Get Instant Access <ArrowRight className="w-6 h-6 ml-2" />
          </Button>
        </div>
      </section>

      {/* What's Inside Section */}
      <section 
        id="whats-inside" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${
          isVisible['whats-inside'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              🎯 WHAT'S INSIDE
            </h2>
            <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-muted-foreground">
              The Secret Sauce Behind Exceptional Prompts
            </h3>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Our proven frameworks are used by top AI creatives, marketers, and builders to reliably generate 
              jaw-dropping results across five major domains:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {frameworks.map((framework, index) => (
              <Card key={index} className={`text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br ${framework.color}/10 border-${framework.color.split('-')[1]}-500/20`}>
                <CardHeader>
                  <div className="text-4xl mb-2">{framework.icon}</div>
                  <CardTitle className="text-xl">{framework.name}</CardTitle>
                  <CardDescription className="font-semibold">{framework.type}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{framework.tools}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
            <CardContent className="p-8">
              <h4 className="text-xl font-semibold mb-4">Each framework gives you:</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "A structured system for building powerful prompts that result in awesome outputs",
                  "Ready-made templates & examples",
                  "Use cases across business, storytelling, branding & marketing",
                  "Access to a private members-only portal"
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Quote className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-lg italic">"Plug-and-play prompt systems for every creative format."</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Structure Matters Section */}
      <section 
        id="why-structure" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-card/30 transition-all duration-1000 ${
          isVisible['why-structure'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            🎯 WHY STRUCTURE MATTERS
          </h2>
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-semibold">
              Raw prompting ≠ consistent results.
            </h3>
            <p className="text-lg text-muted-foreground">
              Without a system, you're just experimenting. With our frameworks, you get{' '}
              <span className="font-bold text-black">predictable, pro-level outputs – every. single. time.</span>
            </p>
            <Card className="bg-green-500/10 border-green-500/20 max-w-2xl mx-auto">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-green-500 mx-auto mb-4" />
                <p className="text-lg italic mb-2">
                  "These frameworks turned my trial-and-error into a workflow. Game changer."
                </p>
                <p className="text-sm text-muted-foreground">– Recent User</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section 
        id="pricing" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${
          isVisible['pricing'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              💰 PRICING OPTIONS
            </h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-muted-foreground">
              Start with one. Bundle for mastery.
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                  plan.popular ? 'border-purple-500 shadow-purple-500/20' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      <Crown className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="text-3xl font-bold mt-4">${plan.price} AUD</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={onGetStarted}
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' 
                        : ''
                    }`}
                  >
                    Select Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg"
              onClick={onGetStarted}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-12 py-4 text-xl"
            >
              🔥 Unlock All Frameworks – $199 🔥
            </Button>
            <p className="text-sm text-muted-foreground mt-2">Best value. Most popular.</p>
          </div>
        </div>
      </section>

      {/* Built For Section */}
      <section 
        id="built-for" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-card/30 transition-all duration-1000 ${
          isVisible['built-for'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            👥 BUILT FOR:
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {targetAudience.map((audience, index) => (
              <div key={index} className="flex items-center gap-3 text-lg">
                <Check className="w-6 h-6 text-green-500" />
                <span>{audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access Model Section */}
      <section 
        id="access-model" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${
          isVisible['access-model'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            🔐 ACCESS MODEL
          </h2>
          <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-muted-foreground">
            Secure Login. Lifetime Access. Future-Proofed.
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {accessFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 text-lg">
                <Lock className="w-6 h-6 text-blue-500 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scalable Value Section */}
      <section 
        id="scalable-value" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-card/30 transition-all duration-1000 ${
          isVisible['scalable-value'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            📈 SCALABLE VALUE
          </h2>
          <div className="space-y-6">
            <div className="text-xl md:text-2xl space-y-2">
              <p><span className="font-bold">1 Framework</span> = hours saved every week.</p>
              <p><span className="font-bold">5 Frameworks</span> = your AI edge for the next decade.</p>
            </div>
            <Card className="bg-blue-500/10 border-blue-500/20 max-w-2xl mx-auto">
              <CardContent className="p-6">
                <Quote className="w-8 h-8 text-blue-500 mx-auto mb-4" />
                <p className="text-lg italic">
                  "This is what AI tool creators don't tell you – the prompt is the product. And this makes it easy."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        id="testimonials" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${
          isVisible['testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            ⭐ WHAT OUR USERS SAY
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-purple-500/20">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-purple-500 mx-auto mb-4" />
                  <p className="text-lg italic mb-4">{testimonial.quote}</p>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section 
        id="final-cta" 
        data-animate
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-card/30 transition-all duration-1000 ${
          isVisible['final-cta'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Master AI Prompting?
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Stop guessing. Start creating with precision, purpose, and power.
          </p>
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-xl"
          >
            Get Instant Access to All 5 Frameworks <ArrowRight className="w-6 h-6 ml-2" />
          </Button>
          <p className="text-sm text-muted-foreground mt-4">30-Day Money-Back Guarantee</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-muted-foreground text-sm">
        <p>&copy; 2025 AI Frameworks. All rights reserved.</p>
      </footer>
    </div>
  );
}

