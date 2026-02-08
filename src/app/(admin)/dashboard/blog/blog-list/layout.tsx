import React from "react";

export default function BlogListLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="w-full overflow-y-auto overflow-x-hidden h-screen md:px-16 bg-neutral-50 ">
      <div className=" w-full flex justify-center items-center">
        <div className="w-full max-w-[1225px] px-5 lg:px-0 mt-4 flex items-center justify-center h-full pb-32">
          {children}
        </div>
      </div>
    </main>
  );
}
