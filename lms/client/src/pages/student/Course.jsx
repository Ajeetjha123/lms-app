import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";

const Course = () => {
  return (
    <Card className="overflow-hidden pt-0 rounded-lg dark:bg-gray-800 bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
      <div className="relative">
        <img
          //src="nextjs_zero_to_mastery.webp"
          src="https://random-image-pepebigotes.vercel.app/api/random-image"
          alt="course"
          className="w-full h-36 object-cover rounded-t-lg"
        />
        <CardContent className="px-5 py-4 space-y-3">
          <h1 className="hover:underline font-bold text-lg truncate">
            this is next js complete course and this is next js complete course
          </h1>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Avatar className="size-8 ">
                <AvatarImage src="nextjs_zero_to_mastery.webp" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <h1 className="font-medium text-sm">New Course</h1>
            </div>
            <Badge
              className={
                "bg-blue-600 text-white px-2 py-1 text-xs rounded-full"
              }
            >
              Medium
            </Badge>
          </div>
          <div className="text-lg font-bold">
            <span>₹ 1299 </span>
          </div>
        </CardContent>
      </div>
    </Card>
  );
};

export default Course;
