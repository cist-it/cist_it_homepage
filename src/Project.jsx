import * as React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { getAllProjects } from "./Project/loadProjects.js";
import PageHeader from "./PageHeader.jsx";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

const PER_PAGE = 6;
const AVAILABLE_TAGS = [
  "Webアプリ",
  "稜輝祭",
  "Unity",
  "ハッカソン",
  "学内システム",
];

const projects = getAllProjects();

function getYearFromDate(dateStr) {
  if (!dateStr) return "";
  const match = String(dateStr).match(/^(\d{4})/);
  return match ? match[1] : "";
}

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("ellipsis-left");
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }
  if (end < totalPages - 1) pages.push("ellipsis-right");
  pages.push(totalPages);

  return pages;
}

export default function Project() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [titleQuery, setTitleQuery] = React.useState("");
  const [selectedMember, setSelectedMember] = React.useState("");
  const [selectedLanguage, setSelectedLanguage] = React.useState("");
  const [selectedYear, setSelectedYear] = React.useState("");
  const [selectedTag, setSelectedTag] = React.useState("");

  const rawPage = Number(searchParams.get("page") || "1");
  const currentPage =
    Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  const memberOptions = React.useMemo(() => {
    const set = new Set();
    projects.forEach((p) => (p.members ?? []).forEach((m) => set.add(m)));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "ja"));
  }, []);

  const languageOptions = React.useMemo(() => {
    const set = new Set();
    projects.forEach((p) => (p.languages ?? []).forEach((l) => set.add(l)));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "en"));
  }, []);

  const yearOptions = React.useMemo(() => {
    const set = new Set();
    projects.forEach((p) => {
      const y = getYearFromDate(p.date);
      if (y) set.add(y);
    });
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, []);

  const tagOptions = AVAILABLE_TAGS;

  const filteredProjects = React.useMemo(() => {
    const q = titleQuery.trim().toLowerCase();

    return [...projects]
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .filter((project) => {
        if (q && !String(project.title ?? "").toLowerCase().includes(q)) {
          return false;
        }
        if (selectedMember && !(project.members ?? []).includes(selectedMember)) {
          return false;
        }
        if (
          selectedLanguage &&
          !(project.languages ?? []).includes(selectedLanguage)
        ) {
          return false;
        }
        if (selectedYear && getYearFromDate(project.date) !== selectedYear) {
          return false;
        }
        if (selectedTag && !(project.tags ?? []).includes(selectedTag)) {
          return false;
        }
        return true;
      });
  }, [titleQuery, selectedMember, selectedLanguage, selectedYear, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const goToPage = (pageNum) => {
    const clamped = Math.min(Math.max(1, pageNum), totalPages);
    setSearchParams(clamped === 1 ? {} : { page: String(clamped) });
  };

  const updateFilter = (setter) => (value) => {
    setter(value);
    setSearchParams({});
  };

  const resetFilters = () => {
    setTitleQuery("");
    setSelectedMember("");
    setSelectedLanguage("");
    setSelectedYear("");
    setSelectedTag("");
    setSearchParams({});
  };

  const hasActiveFilter = Boolean(
    titleQuery.trim() ||
      selectedMember ||
      selectedLanguage ||
      selectedYear ||
      selectedTag
  );

  const paginatedProjects = React.useMemo(() => {
    const start = (safePage - 1) * PER_PAGE;
    return filteredProjects.slice(start, start + PER_PAGE);
  }, [filteredProjects, safePage]);

  const pageNumbers = React.useMemo(
    () => buildPageNumbers(safePage, totalPages),
    [safePage, totalPages]
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <PageHeader
        eyebrow="Projects"
        title="プロジェクト一覧"
        description=""
      />

      <section
        aria-label="プロジェクトの検索と絞り込み"
        className="mb-8 p-4 sm:p-6 border rounded-xl bg-white shadow-sm"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <label
              htmlFor="project-search-title"
              className="block text-xs font-semibold text-gray-600 mb-1.5"
            >
              タイトル検索（部分一致）
            </label>
            <InputGroup className="bg-white">
              <InputGroupAddon>
                <Search className="size-4 text-muted-foreground" />
              </InputGroupAddon>
              <InputGroupInput
                id="project-search-title"
                type="text"
                autoComplete="off"
                value={titleQuery}
                onChange={(e) => updateFilter(setTitleQuery)(e.target.value)}
                placeholder=""
                className="bg-transparent"
              />
              {titleQuery && (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon-xs"
                    aria-label="検索キーワードをクリア"
                    onClick={() => updateFilter(setTitleQuery)("")}
                  >
                    <X className="size-3.5" />
                  </InputGroupButton>
                </InputGroupAddon>
              )}
            </InputGroup>
          </div>

          <div>
            <label
              htmlFor="project-filter-member"
              className="block text-xs font-semibold text-gray-600 mb-1.5"
            >
              参加メンバー
            </label>
            <NativeSelect
              id="project-filter-member"
              value={selectedMember}
              onChange={(e) => updateFilter(setSelectedMember)(e.target.value)}
              className="w-full"
            >
              <NativeSelectOption value="">すべて</NativeSelectOption>
              {memberOptions.map((member) => (
                <NativeSelectOption key={member} value={member}>
                  {member}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <div>
            <label
              htmlFor="project-filter-language"
              className="block text-xs font-semibold text-gray-600 mb-1.5"
            >
              使用言語
            </label>
            <NativeSelect
              id="project-filter-language"
              value={selectedLanguage}
              onChange={(e) =>
                updateFilter(setSelectedLanguage)(e.target.value)
              }
              className="w-full"
            >
              <NativeSelectOption value="">すべて</NativeSelectOption>
              {languageOptions.map((lang) => (
                <NativeSelectOption key={lang} value={lang}>
                  {lang}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <div>
            <label
              htmlFor="project-filter-year"
              className="block text-xs font-semibold text-gray-600 mb-1.5"
            >
              年
            </label>
            <NativeSelect
              id="project-filter-year"
              value={selectedYear}
              onChange={(e) => updateFilter(setSelectedYear)(e.target.value)}
              className="w-full"
            >
              <NativeSelectOption value="">すべての年</NativeSelectOption>
              {yearOptions.map((year) => (
                <NativeSelectOption key={year} value={year}>
                  {year}年
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <div className="sm:col-span-2 lg:col-span-5">
            <span className="block text-xs font-semibold text-gray-600 mb-1.5">
              タグ
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => updateFilter(setSelectedTag)("")}
                className={`px-2.5 py-1 rounded-full text-xs font-medium border transition ${
                  selectedTag === ""
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                }`}
              >
                すべて
              </button>
              {tagOptions.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() =>
                      updateFilter(setSelectedTag)(active ? "" : tag)
                    }
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition ${
                      active
                        ? "bg-gray-900 text-white border-gray-900"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600">
          <p>
            <span className="font-semibold text-gray-900">
              {filteredProjects.length}
            </span>
            件のプロジェクトが見つかりました
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-gray-700 underline hover:text-gray-950"
            >
              条件をリセット
            </button>
          )}
        </div>
      </section>

      {paginatedProjects.length === 0 ? (
        <div className="text-center py-14 px-4 border rounded-xl bg-white text-gray-500">
          <p className="text-sm font-medium text-gray-700">
            条件に一致するプロジェクトが見つかりませんでした。
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between p-5 border rounded-xl bg-white shadow-sm hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-gray-500 mb-2">
                  <time dateTime={project.date}>{project.date}</time>
                </div>

                <h2 className="text-lg font-bold text-gray-900">
                  {project.title}
                </h2>

                <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                  {project.description}
                </p>

                <dl className="mt-4 space-y-2 text-xs">
                  <div>
                    <dt className="font-semibold text-gray-500 inline">
                      参加メンバー：
                    </dt>
                    <dd className="inline text-gray-800">
                      {(project.members ?? []).join("、 ")}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-semibold text-gray-500 block mb-1">
                      使用言語
                    </dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {(project.languages ?? []).map((lang) => (
                        <span
                          key={lang}
                          className="px-2 py-0.5 rounded bg-gray-100 text-gray-800 font-medium"
                        >
                          {lang}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(project.tags ?? []).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/projects/${project.id}`}
                  className="text-xs font-semibold text-gray-900 shrink-0 hover:underline"
                >
                  詳細へ →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {filteredProjects.length > 0 && totalPages > 1 && (
        <div className="mt-10">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href={safePage > 1 ? `?page=${safePage - 1}` : "#"}
                  onClick={(e) => {
                    e.preventDefault();
                    if (safePage > 1) goToPage(safePage - 1);
                  }}
                  aria-disabled={safePage <= 1}
                  className={
                    safePage <= 1 ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>

              {pageNumbers.map((item, idx) => {
                if (typeof item !== "number") {
                  return (
                    <PaginationItem key={`${item}-${idx}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  );
                }

                return (
                  <PaginationItem key={item}>
                    <PaginationLink
                      href={item === 1 ? "/projects" : `?page=${item}`}
                      isActive={item === safePage}
                      onClick={(e) => {
                        e.preventDefault();
                        goToPage(item);
                      }}
                    >
                      {item}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext
                  href={safePage < totalPages ? `?page=${safePage + 1}` : "#"}
                  onClick={(e) => {
                    e.preventDefault();
                    if (safePage < totalPages) goToPage(safePage + 1);
                  }}
                  aria-disabled={safePage >= totalPages}
                  className={
                    safePage >= totalPages
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </main>
  );
}