import type { StackGroup } from "./types";

export const stackGroups: StackGroup[] = [
  {
    key: "frontend",
    label: { en: "Frontend", th: "Frontend" },
    items: [
      { name: "React", level: "production" },
      { name: "Next.js", level: "production" },
      { name: "Vue.js", level: "production" },
      { name: "Angular 16", level: "production" },
      { name: "TypeScript", level: "production" },
      { name: "JavaScript", level: "production" },
      { name: "Tailwind CSS", level: "production" },
      { name: "Bootstrap", level: "scratch" },
      { name: "HTML5", level: "production" },
      { name: "CSS3", level: "production" },
    ],
  },
  {
    key: "backend",
    label: { en: "Backend", th: "Backend" },
    items: [
      { name: "Node.js", level: "production" },
      { name: "Express.js", level: "production" },
      { name: "NestJS", level: "scratch" },
      { name: ".NET 6 / 8", level: "production" },
      { name: "REST APIs", level: "scratch" },
      { name: "Rust (Axum)", level: "learning" },
    ],
  },
  {
    key: "database",
    label: { en: "Database", th: "Database" },
    items: [
      { name: "PostgreSQL", level: "production" },
      { name: "MongoDB", level: "production" },
      { name: "SQL", level: "pressure" },
      { name: "NoSQL", level: "scratch" },
      { name: "Data modeling", level: "scratch" },
      { name: "Redis", level: "learning" },
    ],
  },
  {
    key: "gis",
    label: { en: "GIS", th: "GIS" },
    items: [
      { name: "Leaflet.js", level: "production" },
      { name: "Markercluster", level: "production" },
      { name: "Cesium (3D)", level: "scratch" },
      { name: "Mapbox", level: "scratch" },
      { name: "GeoJSON", level: "production" },
    ],
  },
  {
    key: "devops",
    label: { en: "DevOps", th: "DevOps" },
    items: [
      { name: "Docker", level: "production" },
      { name: "Docker Compose", level: "production" },
      { name: "Git", level: "production" },
      { name: "GitHub Actions", level: "scratch" },
      { name: "UAT deployment", level: "pressure" },
    ],
  },
  {
    key: "tools",
    label: { en: "Tools & Automation", th: "เครื่องมือ & Automation" },
    items: [
      { name: "Postman", level: "production" },
      { name: "Swagger / OpenAPI", level: "production" },
      { name: "Document generation", level: "production" },
      { name: "n8n workflows", level: "learning" },
    ],
  },
];
