"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillCategories } from "@/data/skills";
import FadeIn from "@/components/animations/fade-in";

export default function TechnicalSkills() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Technical Skills
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise across
              different domains of software development.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: categoryIndex * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-xl">{category.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-3 rounded-lg border border-border/50 hover:border-primary/20 hover:bg-muted/30 transition-colors duration-200"
                    >
                      <div className="flex items-center space-x-3">
                        {skill.icon && (
                          <span className="text-2xl">{skill.icon}</span>
                        )}
                        <span className="font-medium">{skill.name}</span>
                      </div>

                      {skill.description && (
                        <p className="text-sm text-muted-foreground ml-11 mt-1">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Overview */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold mb-8">
            Other Technologies I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Git & GitHub",
              "REST APIs",
              "GraphQL",
              "Jest",
              "Cypress",
              "Webpack",
              "Vite",
              "Figma",
              "Adobe XD",
              "Postman",
            ].map((tech) => (
              <div
                key={tech}
                className="px-4 py-2 bg-muted rounded-full text-sm font-medium hover:bg-muted/80 transition-colors duration-200"
              >
                {tech}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
