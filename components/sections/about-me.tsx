"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, MapPin, Mail, Phone, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeIn from "@/components/animations/fade-in";
import SlideUp from "@/components/animations/slide-up";

export default function AboutMe() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content - Second on mobile, First on desktop */}
          <div className="space-y-6 order-2 lg:order-1">
            <FadeIn direction="right">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                  Hi, I'm{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Muhammad Hasif
                  </span>
                </h1>
                <h2 className="text-xl md:text-2xl text-muted-foreground font-medium">
                  Data Analyst Protégé & Full Stack Developer
                </h2>
              </div>
            </FadeIn>

            <SlideUp delay={0.2}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                I'm a passionate Data Analyst with strong skills in data
                analysis, automation, and software development. Experienced in
                Python, SQL, Tableau, PowerBI, ReactJS, Next.js, and SwiftUI
                with a proven ability to deliver dashboards, web apps, and
                automation tools under tight deadlines.
              </p>
            </SlideUp>

            <SlideUp delay={0.3}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Currently working at Credence TM as a Data Analyst Protégé,
                where I develop interactive dashboards and transition client
                reporting from Tableau into real-time web solutions. I'm
                passionate about turning data into insights and building
                solutions that solve real-world problems.
              </p>
            </SlideUp>

            {/* Contact Info */}
            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Selangor / Wilayah Persekutuan</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>hasifj2207@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+6011 2802 0227</span>
                </div>
              </div>
            </FadeIn>

            {/* Action Buttons */}
            <FadeIn delay={0.5}>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
                <Button variant="outline" size="lg" className="gap-2">
                  <Mail className="w-4 h-4" />
                  Get In Touch
                </Button>
              </div>
            </FadeIn>

            {/* Social Links */}
            <FadeIn delay={0.6}>
              <div className="flex gap-4 pt-4">
                <a
                  href="https://linkedin.com/in/yourname"
                  className="p-2 rounded-full bg-muted hover:bg-muted/80 hover:scale-105 transition-all duration-200"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/yourname"
                  className="p-2 rounded-full bg-muted hover:bg-muted/80 hover:scale-105 transition-all duration-200"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Profile Image - First on mobile, Second on desktop */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <FadeIn direction="left" delay={0.3}>
              <div className="relative">
                <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <div className="w-72 h-72 md:w-88 md:h-88 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white text-8xl font-bold">
                    <Image
                      src="/images/profile.jpg"
                      alt="Muhammad Hasif"
                      width={280}
                      height={280}
                      className="rounded-full object-cover object-top scale-100"
                    />
                  </div>
                </div>

                {/* Simplified floating elements */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary/20 rounded-full animate-pulse" />
                <div className="absolute -bottom-6 -left-6 w-8 h-8 bg-primary/30 rounded-full animate-pulse delay-1000" />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
