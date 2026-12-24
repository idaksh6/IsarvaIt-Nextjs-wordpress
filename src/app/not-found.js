import NotFoundClient from "./components/NotFoundClient";

export const metadata = {
  title: {
    absolute: "Page not found | Isarva Infotech",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundClient />;
}
