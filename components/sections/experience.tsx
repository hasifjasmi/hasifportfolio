"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building, Award } from "lucide-react";
import { experiences } from "@/data/experience";
import FadeIn from "@/components/animations/fade-in";
import SlideUp from "@/components/animations/slide-up";

export default function Experience() {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "full-time":
        return "bg-primary/10 text-primary border-primary/20";
      case "internship":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "program":
        return "bg-accent/10 text-accent border-accent/20";
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  return (
    <section id="experience" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 max-w-6xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Professional Experience
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My journey through data analysis, automation, and software
              development across various organizations
            </p>
          </div>
        </FadeIn>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="glass-effect border-border/50 hover:border-primary/20 transition-all duration-300 overflow-hidden">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left Column - Basic Info */}
                    <div className="lg:col-span-1 space-y-4">
                      <div className="space-y-2">
                        <Badge
                          variant="outline"
                          className={`w-fit ${getTypeColor(experience.type)}`}
                        >
                          {experience.type.replace("-", " ").toUpperCase()}
                        </Badge>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          {experience.period}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          {experience.location}
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Details */}
                    <div className="lg:col-span-3 space-y-6">
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">
                          {experience.title}
                        </h3>
                        <div className="flex items-center text-lg text-primary font-semibold mb-3">
                          <Building className="w-4 h-4 mr-2" />
                          {experience.company}
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {experience.description}
                        </p>
                      </div>

                      {/* Responsibilities */}
                      <div>
                        <h4 className="font-semibold mb-3 text-foreground">
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {experience.responsibilities.map(
                            (responsibility, idx) => (
                              <li
                                key={idx}
                                className="flex items-start space-x-3"
                              >
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                <span className="text-muted-foreground text-sm leading-relaxed">
                                  {responsibility}
                                </span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="font-semibold mb-3 text-foreground">
                          What I Work With
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech, idx) => (
                            <Badge
                              key={idx}
                              variant="secondary"
                              className="text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Achievements */}
                      {experience.achievements &&
                        experience.achievements.length > 0 && (
                          <div>
                            <h4 className="font-semibold mb-3 text-foreground flex items-center">
                              <Award className="w-4 h-4 mr-2 text-accent" />
                              Key Achievements
                            </h4>
                            <ul className="space-y-2">
                              {experience.achievements.map(
                                (achievement, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start space-x-3"
                                  >
                                    <Award className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                    <span className="text-muted-foreground text-sm leading-relaxed">
                                      {achievement}
                                    </span>
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
