"use client";

import { motion } from "framer-motion";
import { Quote, Linkedin, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { recommendations } from "@/data/recommendations";
import FadeIn from "@/components/animations/fade-in";
import StaggerContainer, {
  StaggerItem,
} from "@/components/animations/stagger-container";

export default function Recommendations() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What People Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Testimonials from colleagues, managers, and clients I've had the
              pleasure of working with.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {recommendations.map((recommendation, index) => (
            <StaggerItem
              key={recommendation.id}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{
                duration: 0.6,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
                <Card className="h-full relative overflow-hidden group">
                  {/* Quote Icon */}
                  <motion.div
                    className="absolute top-4 right-4 text-primary/20"
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Quote className="w-8 h-8" />
                  </motion.div>

                  <CardHeader className="space-y-4">
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Avatar className="w-12 h-12">
                          <AvatarImage
                            src={recommendation.avatar}
                            alt={recommendation.name}
                          />
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {recommendation.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      </motion.div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold">
                            {recommendation.name}
                          </h4>
                          {recommendation.linkedinUrl && (
                            <motion.a
                              href={recommendation.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <Linkedin className="w-4 h-4" />
                            </motion.a>
                          )}
                        </div>

                        <div className="space-y-1">
                          <p className="text-sm font-medium text-muted-foreground">
                            {recommendation.position}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {recommendation.company}
                          </p>
                          <Badge variant="outline" className="text-xs">
                            {recommendation.relationship}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <motion.blockquote
                      className="text-sm leading-relaxed text-muted-foreground italic"
                      initial={{ opacity: 0.8 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      "{recommendation.content}"
                    </motion.blockquote>

                    <div className="mt-4 text-xs text-muted-foreground">
                      {new Date(recommendation.date).toLocaleDateString(
                        "en-US",
                        {
                          month: "long",
                          year: "numeric",
                        }
                      )}
                    </div>
                  </CardContent>

                  {/* Hover Effect Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Call to Action */}
        <FadeIn delay={0.6}>
          <div className="text-center mt-16">
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-muted rounded-full text-sm font-medium cursor-pointer"
              whileHover={{
                scale: 1.05,
                backgroundColor: "hsl(var(--primary))",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <span>Want to work together?</span>
              <ExternalLink className="w-4 h-4" />
            </motion.div>
          </div>
        </FadeIn>

        {/* Background decoration */}
        <motion.div
          className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        >
          <motion.div
            className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/3 rounded-full blur-3xl"
            animate={{
              x: [0, -30, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
