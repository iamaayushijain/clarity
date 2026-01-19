import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Lightbulb,
  Search,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-serif text-xl font-semibold text-foreground">
              Clarity
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild className="hidden sm:inline-flex">
              <a href="#how-it-works">How it Works</a>
            </Button>
            <Button asChild>
              <Link to="/research">
                Start Researching
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                <Shield className="h-4 w-4" />
                Trusted by 10,000+ students
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight"
            >
              Research smarter.{" "}
              <span className="text-primary">Think critically.</span>
              <br />
              Write with confidence.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Turn any question into verified claims, counter-claims, and credible
              sources — in minutes. Make critical thinking feel easy and rewarding.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button size="lg" asChild className="h-14 px-8 text-base">
                <Link to="/research">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Start Researching
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-14 px-8 text-base"
              >
                <a href="#how-it-works">
                  How it Works
                  <ChevronRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl border border-border bg-card shadow-elevated p-6 md:p-8">
              <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                Research Workspace
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="h-4 w-32 rounded bg-muted" />
                  <div className="h-24 rounded-lg bg-muted/50 border border-border" />
                  <div className="h-10 w-full rounded-lg bg-primary/20" />
                </div>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    {["Claims", "Bibliography", "Methods"].map((tab) => (
                      <div
                        key={tab}
                        className="px-3 py-1.5 rounded-md bg-muted text-xs text-muted-foreground"
                      >
                        {tab}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <div className="h-16 rounded-lg bg-card border border-border shadow-sm" />
                    <div className="h-16 rounded-lg bg-secondary/30 border border-secondary" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              The research crisis is real
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Students today face unprecedented challenges when trying to research
              effectively
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Brain,
                title: "AI answers taken at face value",
                description:
                  "Students increasingly rely on AI-generated content without verifying accuracy or understanding limitations.",
              },
              {
                icon: Search,
                title: "Credible sources are hard to find",
                description:
                  "Academic databases are complex. Finding peer-reviewed, trustworthy sources takes hours.",
              },
              {
                icon: Lightbulb,
                title: "Critical thinking is disappearing",
                description:
                  "Without training, students struggle to evaluate bias, identify counter-arguments, or assess methodology.",
              },
            ].map((problem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 card-hover"
              >
                <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
                  <problem.icon className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {problem.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution / How it Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              How Clarity works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to transform any question into credible, verified
              research
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Ask a question",
                description:
                  "Enter any research question, claim to verify, or topic you want to explore.",
                icon: Search,
              },
              {
                step: "02",
                title: "We extract claims & counter-claims",
                description:
                  "Our system identifies the key arguments on all sides of your topic using the Toulmin model.",
                icon: Brain,
              },
              {
                step: "03",
                title: "We verify with credible sources",
                description:
                  "Each claim is matched with peer-reviewed research, with full methodology and bias assessment.",
                icon: Shield,
              },
              {
                step: "04",
                title: "You write with confidence",
                description:
                  "Get an annotated bibliography ready to cite, with clear evidence for every claim.",
                icon: CheckCircle2,
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                    {item.step}
                  </div>
                  {idx < 3 && (
                    <div className="w-0.5 h-full bg-border mt-2 min-h-[40px]" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <div className="rounded-xl border border-border bg-card p-6 card-hover">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                        <item.icon className="h-5 w-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Built for curious minds
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Whether you're writing your first research paper or your hundredth
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: GraduationCap,
                title: "Students",
                description: "High school and college students writing papers",
              },
              {
                icon: BookOpen,
                title: "Scholars",
                description: "Graduate students and PhD candidates",
              },
              {
                icon: Users,
                title: "Teachers",
                description: "Educators teaching research skills",
              },
              {
                icon: Brain,
                title: "Researchers",
                description: "Professionals conducting literature reviews",
              },
            ].map((persona, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 text-center card-hover"
              >
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <persona.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                  {persona.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {persona.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center rounded-2xl bg-primary p-10 md:p-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary-foreground mb-4">
              Ready to research with clarity?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Join thousands of students who've transformed their research process.
              No credit card required.
            </p>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="h-14 px-8 text-base"
            >
              <Link to="/research">
                Start Researching — It's Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-semibold text-foreground">
                Clarity
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                About
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Clarity. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
