"use client";
import React from "react";
import SearchBar from "../SearchBar";
import Table from "../Table";

const mockData = [
  {
    title: "آشنایی با جاوااسکریپت",
    userName: "علی رضایی",
    category: "برنامه نویسی",
    product: "جاوااسکریپت, وب",
    date: "1404/01/20",
  },
  {
    title: "راهنمای شروع با ری‌اکت",
    userName: "مریم احمدی",
    category: "توسعه وب",
    product: "ری‌اکت, جاوااسکریپت",
    date: "1404/01/15",
  },
  {
    title: "چگونه یک بلاگ موفق بنویسیم",
    userName: "سارا محمدی",
    category: "نویسندگی",
    product: "بلاگ, محتوا",
    date: "1404/01/10",
  },
  {
    title: "آشنایی با هوش مصنوعی",
    userName: "محمد حسینی",
    category: "فناوری",
    product: "هوش مصنوعی, یادگیری ماشین",
    date: "1404/01/05",
  },
  {
    title: "راهنمای کامل CSS",
    userName: "زهرا کریمی",
    category: "طراحی وب",
    product: "CSS, طراحی",
    date: "1404/01/01",
  },
];
export default function BlogList() {
  return (
    <main className="flex flex-col w-full">
      <section className="flex flex-col gap-4 w-full overflow-x-hidden">
        <SearchBar
          onNameFilterChange={(name) => console.log(name)}
          onCategoryFilterChange={() => {}}
          title="لیست بلاگ ها"
          buttonTitle="افزودن بلاگ"
          buttonLink="/dashboard/blog/add-blog"
          date
        />
        <div className="md:w-full h-full md:flex bg-white rounded-2xl shadow-lg px-5 py-3 overflow-x-auto">
          <Table
            loading={false}
            filter={false}
            onDelete={() => {}}
            onVisit={() => {}}
            TitleWidth="w-full"
            titleClassName="w-[28%] gap-5"
            columns={[
              {
                key: "title",
                header: "عنوان",
              },
              {
                key: "userName",
                header: "نویسنده",
              },
              {
                key: "category",
                header: "دسته بندی",
              },
              {
                key: "product",
                header: "برچسب ها",
              },
              {
                key: "date",
                header: " تاریخ",
              },
            ]}
            data={mockData}
            selectable={true}
            emptyMessage="هیچ بلاگی برای نمایش وجود ندارد"
          />
        </div>
      </section>
    </main>
  );
}
