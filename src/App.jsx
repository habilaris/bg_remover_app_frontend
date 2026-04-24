import Header from "./components/Header";
import Footer from "./components/Footer";
import UploadImagePage from "./pages/UploadImagePage";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 p-4">
      <Header />
      <UploadImagePage />

      <Footer />
    </div>
  );
}
