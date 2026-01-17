"use client";
import React from "react";
import Image from "next/image";

interface ExecutiveCardProps {
  member: {
    name: string;
    role: string;
    image?: string;
    linkedin?: string;
  };
}

export default function ExecutiveCard({ member }: ExecutiveCardProps) {
  const imageSrc = member.image || "/images/jsosificonblue.webp";

  const nameParts = member.name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  return (
    <div className="w-full max-w-[200px]">
      {/* Image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
        <Image
          src={imageSrc}
          alt={member.name}
          fill
          className="object-cover object-top"
        />
      </div>

      {/* Content */}
      <div className="pt-3">
        <p className="text-xs text-gray-600">{member.role}</p>
        
        <h3 className="mt-2 text-base font-normal text-black leading-tight">
          {firstName}
          <br />
          {lastName}
        </h3>

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <path
                fill="#0A66C2"
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}