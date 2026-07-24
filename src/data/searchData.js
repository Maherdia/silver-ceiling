import services from "./products";
import navigation from "./navigation";

const serviceItems = Object.values(services)
  .flat()
  .map((item) => ({
    title: item.title,
    category: "Service",
    link: `/services#${item.id}`,
    keywords: [
      item.title.toLowerCase(),
      item.description?.toLowerCase() ?? "",
    ],
  }));

const pageItems = navigation.map((item) => ({
  title: item.label,
  category: "Page",
  link: item.path,
  keywords: [item.label.toLowerCase()],
}));

export default [...pageItems, ...serviceItems];