import { motion } from "framer-motion";
import { SignupForm } from "@/components/auth/SignupForm";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Signup() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-2xl font-semibold text-foreground">
            Clarity
          </span>
        </Link>
        <SignupForm />
      </motion.div>
    </div>
  );
}
