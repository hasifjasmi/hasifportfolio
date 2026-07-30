"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Trophy,
  GraduationCap,
  ExternalLink,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { achievements } from "@/data/achievements";
import FadeIn from "@/components/animations/fade-in";
import StaggerContainer, {
  StaggerItem,
} from "@/components/animations/stagger-container";

const categoryIcons = {
  award: Trophy,
  certification: Award,
  milestone: Trophy,
  education: GraduationCap,
  other: BookOpen,
};

const categoryColors = {
  award: "bg-yellow-500/10 text-yellow-600 border-yellow-200",
  certification: "bg-blue-500/10 text-blue-600 border-blue-200",
  milestone: "bg-green-500/10 text-green-600 border-green-200",
  education: "bg-purple-500/10 text-purple-600 border-purple-200",
  other: "bg-gray-500/10 text-gray-600 border-gray-200",
};

export default function Achievements() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Achievements & Milestones
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional accomplishments, certifications, and educational
              milestones that showcase my commitment to continuous learning and
              excellence.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const IconComponent = categoryIcons[achievement.category];
            const categoryStyle = categoryColors[achievement.category];

            return (
              <StaggerItem
                key={achievement.id}
                variants={{
                  hidden: { opacity: 0, y: 50, rotateX: -15 },
                  visible: { opacity: 1, y: 0, rotateX: 0 },
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.21, 0.47, 0.32, 0.98],
                  delay: index * 0.1,
                }}
              >
                <motion.div
                  whileHover={{ y: -5, rotateY: 5 }}
                  transition={{ duration: 0.3 }}
                  style={{ perspective: "1000px" }}
                >
                  <Card className="h-full group cursor-pointer overflow-hidden">
                    <CardHeader className="space-y-4">
                      <div className="flex items-start justify-between">
                        <motion.div
                          className={`p-3 rounded-lg border ${categoryStyle}`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <IconComponent className="w-6 h-6" />
                        </motion.div>
                        <Badge variant="outline" className="text-xs">
                          {new Date(achievement.date).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </Badge>
                      </div>

                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {achievement.title}
                        </CardTitle>
                        {achievement.issuer && (
                          <CardDescription className="font-medium">
                            {achievement.issuer}
                          </CardDescription>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {achievement.description}
                      </p>

                      {achievement.link && (
                        <motion.a
                          href={achievement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span>View Certificate</span>
                          <ExternalLink className="w-3 h-3" />
                        </motion.a>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Achievement Statistics */}
        <FadeIn delay={0.8}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">
                Years Experience
              </div>
            </motion.div>
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold text-primary">10+</div>
              <div className="text-sm text-muted-foreground">
                Projects Completed
              </div>
            </motion.div>
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold text-primary">3</div>
              <div className="text-sm text-muted-foreground">
                Certifications
              </div>
            </motion.div>
            <motion.div
              className="space-y-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold text-primary">1</div>
              <div className="text-sm text-muted-foreground">Awards Won</div>
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
