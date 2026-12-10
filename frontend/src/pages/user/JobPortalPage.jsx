import React, { useRef, useState } from "react";
import {
  FiSearch,
  FiMapPin,
  FiBriefcase,
  FiClock,
  FiUpload,
  FiPlus,
  FiX,
  FiCoffee,
  FiUsers,
  FiFileText,
  FiArrowRight,
} from "react-icons/fi";

const initialJobs = [
  {
    id: 1,
    title: "Restaurant Manager",
    restaurant: "Brew & Bite Cafe",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    salary: "Rs. 60,000 - 80,000",
    category: "Management",
    description:
      "Manage daily restaurant operations, staff schedules, customer service, and inventory.",
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Barista",
    restaurant: "Coffee Culture",
    location: "Rawalpindi, Pakistan",
    type: "Full-time",
    salary: "Rs. 35,000 - 45,000",
    category: "Kitchen",
    description:
      "Prepare quality coffee beverages, serve customers, and maintain a clean coffee station.",
    posted: "1 day ago",
  },
  {
    id: 3,
    title: "Head Chef",
    restaurant: "The Food Corner",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    salary: "Rs. 70,000 - 100,000",
    category: "Kitchen",
    description:
      "Lead the kitchen team, manage food quality, and plan daily food preparation.",
    posted: "3 days ago",
  },
  {
    id: 4,
    title: "Waiter / Waitress",
    restaurant: "Urban Dine",
    location: "Islamabad, Pakistan",
    type: "Part-time",
    salary: "Rs. 25,000 - 35,000",
    category: "Service",
    description:
      "Welcome guests, take orders, serve food, and help create an excellent dining experience.",
    posted: "4 days ago",
  },
  {
    id: 5,
    title: "Kitchen Assistant",
    restaurant: "Brew & Bite Cafe",
    location: "Rawalpindi, Pakistan",
    type: "Full-time",
    salary: "Rs. 30,000 - 40,000",
    category: "Kitchen",
    description:
      "Support chefs with food preparation, kitchen organization, and hygiene standards.",
    posted: "5 days ago",
  },
  {
    id: 6,
    title: "Cashier",
    restaurant: "Daily Bites",
    location: "Islamabad, Pakistan",
    type: "Part-time",
    salary: "Rs. 28,000 - 38,000",
    category: "Service",
    description:
      "Handle customer payments, process orders, and maintain accurate cash records.",
    posted: "1 week ago",
  },
];

const categories = ["All Jobs", "Management", "Kitchen", "Service"];

const JobPortalPage = () => {
  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Jobs");
  const [selectedJob, setSelectedJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [applicant, setApplicant] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [showApply, setShowApply] = useState(false);
  const [showPostJob, setShowPostJob] = useState(false);
  const [success, setSuccess] = useState("");
  const fileRef = useRef(null);

  const [newJob, setNewJob] = useState({
    title: "",
    restaurant: "",
    location: "",
    type: "Full-time",
    salary: "",
    category: "Kitchen",
    description: "",
  });

  const filteredJobs = jobs.filter((job) => {
    const text = `${job.title} ${job.restaurant} ${job.location}`.toLowerCase();

    return (
      text.includes(search.toLowerCase()) &&
      (category === "All Jobs" || job.category === category)
    );
  });

  const handlePostJob = (e) => {
    e.preventDefault();

    setJobs((previous) => [
      {
        ...newJob,
        id: Date.now(),
        posted: "Just now",
      },
      ...previous,
    ]);

    setSearch("");
    setCategory("All Jobs");
    setNewJob({
      title: "",
      restaurant: "",
      location: "",
      type: "Full-time",
      salary: "",
      category: "Kitchen",
      description: "",
    });

    setShowPostJob(false);
    setSuccess("Your job has been posted successfully!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleApply = (e) => {
    e.preventDefault();

    if (!resume) {
      setSuccess("Please upload your resume first.");
      return;
    }

    setSuccess(
      `Application prepared for ${selectedJob.title}. This is a static demo; your application has not been sent to a restaurant.`,
    );

    setShowApply(false);
    setResume(null);
    setApplicant({ name: "", email: "", phone: "" });
  };

  const openApply = (job) => {
    setSelectedJob(job);
    setResume(null);
    setSuccess("");
    setShowApply(true);
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] text-gray-800">
      {/* Hero */}

      <section className="relative overflow-hidden bg-[#3b2118] px-4 py-14 text-center text-white sm:py-16">
        {/* Background Effects */}
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange-400/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-orange-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-200/20 bg-white/10 px-4 py-2 text-sm text-orange-100">
            <FiCoffee />
            Restaurant Careers
          </div>

          {/* Heading */}
          <h1 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Find Your Next
            <span className="block text-orange-300">Opportunity</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-orange-100/80 sm:text-base">
            Discover restaurant jobs, connect with employers, and take the next
            step in your hospitality career.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="#jobs"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Explore Jobs <FiArrowRight />
            </a>

            <button
              onClick={() => {
                setSuccess("");
                setShowPostJob(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10"
            >
              <FiPlus /> Post a Job
            </button>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <FiBriefcase className="mx-auto mb-2 text-xl text-orange-300" />
              <p className="text-xl font-bold">{jobs.length}+</p>
              <p className="mt-1 text-xs text-orange-100/70">Listed Jobs</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <FiUsers className="mx-auto mb-2 text-xl text-orange-300" />
              <p className="text-xl font-bold">Career</p>
              <p className="mt-1 text-xs text-orange-100/70">Opportunities</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <FiFileText className="mx-auto mb-2 text-xl text-orange-300" />
              <p className="text-xl font-bold">Easy</p>
              <p className="mt-1 text-xs text-orange-100/70">Resume Upload</p>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section id="jobs" className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold uppercase tracking-widest text-orange-700">
              Career Opportunities
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#3b2118] sm:text-4xl">
              Explore Restaurant Jobs
            </h2>
            <p className="mt-3 text-gray-500">
              Find a role that matches your skills and interests.
            </p>
          </div>

          <button
            onClick={() => {
              setSuccess("");
              setShowPostJob(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3b2118] px-5 py-3 font-semibold text-white transition hover:bg-orange-900"
          >
            <FiPlus /> Post a Job
          </button>
        </div>

        {success && !showApply && !showPostJob && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
            {success}
          </div>
        )}

        {/* Search */}
        <div className="mb-7 flex flex-col gap-3 rounded-2xl border border-orange-100 bg-white p-3 shadow-sm sm:flex-row">
          <div className="flex flex-1 items-center gap-3 px-3">
            <FiSearch className="shrink-0 text-xl text-orange-700" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search job title, restaurant, or location..."
              className="w-full bg-transparent py-3 outline-none"
            />
          </div>
          <button
            onClick={() => {
              setSearch("");
              setCategory("All Jobs");
            }}
            className="rounded-xl border border-orange-200 px-5 py-3 text-sm font-semibold text-orange-900 hover:bg-orange-50"
          >
            Clear Filters
          </button>
        </div>

        {/* Categories */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                category === item
                  ? "bg-orange-700 text-white shadow-md"
                  : "border border-orange-100 bg-white text-gray-600 hover:border-orange-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-bold text-gray-800">
              {filteredJobs.length}
            </span>{" "}
            jobs
          </p>
          <span className="text-sm text-gray-400">Latest opportunities</span>
        </div>

        {/* Job Cards */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="group flex flex-col rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-800">
                    <FiCoffee />
                  </div>
                  <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                    {job.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#3b2118] transition group-hover:text-orange-700">
                  {job.title}
                </h3>

                <p className="mt-2 font-medium text-gray-600">
                  {job.restaurant}
                </p>

                <p className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <FiMapPin className="shrink-0 text-orange-700" />
                  {job.location}
                </p>

                <p className="mt-4 line-clamp-3 min-h-18 text-sm leading-6 text-gray-500">
                  {job.description}
                </p>

                <div className="mt-5 border-t border-orange-100 pt-4">
                  <p className="font-bold text-orange-800">
                    {job.salary}
                    <span className="font-normal text-gray-400"> / month</span>
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <FiClock /> {job.posted}
                    </span>
                    <span>{job.category}</span>
                  </div>
                </div>

                <button
                  onClick={() => openApply(job)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#3b2118] px-4 py-3 font-semibold text-white transition hover:bg-orange-800"
                >
                  Apply Now <FiArrowRight />
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-orange-200 bg-white px-5 py-16 text-center">
            <FiSearch className="mx-auto text-4xl text-orange-300" />
            <h3 className="mt-4 text-xl font-bold">No jobs found</h3>
            <p className="mt-2 text-gray-500">
              Try another keyword or select a different category.
            </p>
          </div>
        )}
      </section>

      {/* Employer CTA */}
      <section className="px-5 pb-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-orange-100 p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="font-semibold uppercase tracking-widest text-orange-800">
              For Restaurant Owners
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#3b2118]">
              Looking for the right people?
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-gray-600">
              Share your vacancy and help talented people find their next
              opportunity in the restaurant industry.
            </p>
          </div>

          <button
            onClick={() => {
              setSuccess("");
              setShowPostJob(true);
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-orange-700 px-6 py-4 font-semibold text-white transition hover:bg-orange-800"
          >
            Post Your Vacancy <FiArrowRight />
          </button>
        </div>
      </section>

      {/* Apply Modal */}
      {showApply && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-orange-700">
                  Job Application
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#3b2118]">
                  {selectedJob.title}
                </h2>
                <p className="mt-1 text-gray-500">{selectedJob.restaurant}</p>
              </div>
              <button
                onClick={() => setShowApply(false)}
                aria-label="Close application form"
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <FiX size={22} />
              </button>
            </div>

            <form onSubmit={handleApply} className="space-y-4">
              <input
                required
                placeholder="Full name"
                value={applicant.name}
                onChange={(e) =>
                  setApplicant({ ...applicant, name: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-orange-500"
              />

              <input
                required
                type="email"
                placeholder="Email address"
                value={applicant.email}
                onChange={(e) =>
                  setApplicant({ ...applicant, email: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-orange-500"
              />

              <input
                required
                type="tel"
                placeholder="Phone number"
                value={applicant.phone}
                onChange={(e) =>
                  setApplicant({ ...applicant, phone: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-orange-500"
              />

              <div>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResume(e.target.files?.[0] || null)}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex w-full flex-col items-center rounded-xl border-2 border-dashed border-orange-200 bg-orange-50 p-6 text-center transition hover:bg-orange-100"
                >
                  <FiUpload className="text-3xl text-orange-700" />
                  <span className="mt-2 font-semibold text-gray-800">
                    Upload your resume
                  </span>
                  <span className="mt-1 text-xs text-gray-500">
                    PDF, DOC, or DOCX
                  </span>
                  {resume && (
                    <span className="mt-3 break-all text-sm text-green-700">
                      {resume.name}
                    </span>
                  )}
                </button>
              </div>

              {success && showApply && (
                <p className="text-sm text-red-600">{success}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-orange-700 px-4 py-3 font-semibold text-white transition hover:bg-orange-800"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Post Job Modal */}
      {showPostJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-orange-700">
                  Employer Portal
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#3b2118]">
                  Post a Job
                </h2>
              </div>
              <button
                onClick={() => setShowPostJob(false)}
                aria-label="Close job form"
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <FiX size={22} />
              </button>
            </div>

            <form onSubmit={handlePostJob} className="space-y-4">
              <input
                required
                placeholder="Job title"
                value={newJob.title}
                onChange={(e) =>
                  setNewJob({ ...newJob, title: e.target.value })
                }
                className="w-full rounded-xl border p-3 outline-none focus:border-orange-500"
              />

              <input
                required
                placeholder="Restaurant name"
                value={newJob.restaurant}
                onChange={(e) =>
                  setNewJob({ ...newJob, restaurant: e.target.value })
                }
                className="w-full rounded-xl border p-3 outline-none focus:border-orange-500"
              />

              <input
                required
                placeholder="City / Location"
                value={newJob.location}
                onChange={(e) =>
                  setNewJob({ ...newJob, location: e.target.value })
                }
                className="w-full rounded-xl border p-3 outline-none focus:border-orange-500"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select
                  value={newJob.category}
                  onChange={(e) =>
                    setNewJob({ ...newJob, category: e.target.value })
                  }
                  className="w-full rounded-xl border bg-white p-3"
                >
                  <option value="Management">Management</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Service">Service</option>
                </select>

                <select
                  value={newJob.type}
                  onChange={(e) =>
                    setNewJob({ ...newJob, type: e.target.value })
                  }
                  className="w-full rounded-xl border bg-white p-3"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <input
                required
                placeholder="Monthly salary (e.g. Rs. 40,000)"
                value={newJob.salary}
                onChange={(e) =>
                  setNewJob({ ...newJob, salary: e.target.value })
                }
                className="w-full rounded-xl border p-3 outline-none focus:border-orange-500"
              />

              <textarea
                required
                rows={4}
                placeholder="Job description and requirements"
                value={newJob.description}
                onChange={(e) =>
                  setNewJob({ ...newJob, description: e.target.value })
                }
                className="w-full resize-y rounded-xl border p-3 outline-none focus:border-orange-500"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#3b2118] px-4 py-3 font-semibold text-white transition hover:bg-orange-800"
              >
                Publish Job
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobPortalPage;
