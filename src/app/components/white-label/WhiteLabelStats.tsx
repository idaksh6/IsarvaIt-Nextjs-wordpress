"use client";

import React from "react";
import { motion } from "framer-motion";
import { COMPANY, yearsInBusinessLabel } from "../../lib/company";

const stats = [
  { value: yearsInBusinessLabel(), label: "Years of Experience" },
  { value: COMPANY.stats.clientsLabel, label: "World Wide Clients" },
  { value: COMPANY.stats.projectsLabel, label: "Successful Projects" },
  { value: "100+", label: "Industries Served" },
  { value: COMPANY.stats.employeesLabel, label: "Skilled Professionals" },
];

const features = [
  "Transparent & Affordable Pricing",
  "Dedicated Long-term Support (AMC)",
  "Strong WordPress Expertise",
  "Assured Compliance & Confidentiality",
];

const WhiteLabelStats = () => {
  return (
    <section className="py-10 lg:py-16 bg-gradient-to-b from-slate-50 to-[#F8FAFC] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-blue-500 text-white text-xs font-black capitalize tracking-widest mb-6"
          >
            By The Numbers
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-900 mb-8 font-display text-3xl lg:text-5xl font-black leading-[1.25] lg:leading-[1.25] tracking-tighter capitalize"
          >
            Why Partner with <span className="text-blue-600">Isarva?</span>
          </motion.h2>
        </div>

        {/* Row 1: Stats */}
        <div className="mb-10">
          <div className="flex flex-wrap justify-center gap-4 lg:gap-4 xl:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="w-[calc(50%-0.5rem)] md:w-[calc(33.333%-0.67rem)] lg:w-[calc(20%-0.8rem)] xl:w-[calc(20%-1.6rem)] bg-white p-4 md:p-6 lg:p-4 xl:p-8 rounded-[32px] md:rounded-[40px] border border-slate-100 text-center flex flex-col items-center justify-center min-h-[140px] md:min-h-[160px] lg:min-h-[180px] xl:min-h-[200px] shadow-xl shadow-blue-500/20 group hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 hover:-translate-y-2 transition-all duration-500"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-black text-blue-600 mb-2 lg:mb-4 font-display group-hover:scale-110 transition-transform duration-500">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-[14px] md:text-xs font-black text-slate-400  tracking-wider sm:tracking-[0.2em] leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Row 2: Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              className="group flex items-center md:items-center  gap-6 bg-white p-6 rounded-3xl border border-slate-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-500">
                <div className="w-3 h-3 rounded-full bg-blue-600 group-hover:bg-white transition-colors" />
              </div>
              <span className="text-slate-800 font-black text-sm tracking-tight leading-tight">{feature}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhiteLabelStats;
