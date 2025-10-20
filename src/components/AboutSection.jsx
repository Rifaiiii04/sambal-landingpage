import React, { useEffect } from "react";
import { warungImages } from "../data/warungImages";

const AboutSection = () => {
  useEffect(() => {
    // Gallery Slider Functionality
    const slider = document.getElementById("gallery-slider");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const dots = document.querySelectorAll("[data-slide]");

    let currentSlide = 0;
    const totalSlides = warungImages.length;

    const updateSlider = () => {
      if (slider) {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
      }

      // Update dots
      dots.forEach((dot, index) => {
        if (index === currentSlide) {
          dot.className =
            "w-3 h-3 bg-red-600 rounded-full transition-all duration-300";
        } else {
          dot.className =
            "w-3 h-3 bg-gray-300 rounded-full hover:bg-gray-400 transition-all duration-300";
        }
      });
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlider();
    };

    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      updateSlider();
    };

    const goToSlide = (slideIndex) => {
      currentSlide = slideIndex;
      updateSlider();
    };

    // Event listeners
    if (nextBtn) nextBtn.addEventListener("click", nextSlide);
    if (prevBtn) prevBtn.addEventListener("click", prevSlide);

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => goToSlide(index));
    });

    // Auto-play slider
    const autoPlay = setInterval(nextSlide, 5000);

    // Cleanup
    return () => {
      clearInterval(autoPlay);
      if (nextBtn) nextBtn.removeEventListener("click", nextSlide);
      if (prevBtn) prevBtn.removeEventListener("click", prevSlide);
      dots.forEach((dot, index) => {
        dot.removeEventListener("click", () => goToSlide(index));
      });
    };
  }, []);

  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
      title: "Konsep Prasmanan",
      description:
        "Pelanggan dapat memilih sendiri menu yang diinginkan dengan mengambil nampan besi dan memilih dari berbagai hidangan yang tersedia.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Bahan Segar Harian",
      description:
        "Semua bahan baku dipersiapkan setiap hari untuk memastikan kesegaran dan kualitas terbaik untuk pelanggan.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      title: "Lokasi Strategis",
      description:
        "Berada di pinggir jalan Kertabumi Karawang dengan akses mudah dan parkir yang memadai.",
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
          />
        </svg>
      ),
      title: "Harga Terjangkau",
      description:
        "Menu dengan harga yang sangat terjangkau mulai dari Rp1.000 hingga Rp23.000 untuk semua kalangan.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Tentang{" "}
            <span className="text-red-600">Kedai Angkringan Prasmanan</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nikmati pengalaman kuliner autentik dengan konsep prasmanan yang
            memungkinkan Anda memilih sendiri menu favorit
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Description */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Konsep Prasmanan
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Kedai Angkringan Prasmanan – Kertabumi Karawang merupakan tempat
                makan yang berada di pinggir jalan dengan konsep utamanya adalah
                prasmanan. Pelanggan mengambil nampan besi (tray) lalu memilih
                sendiri menu yang tersedia, mulai dari sate-satean bagian ayam
                (jeroan, kepala, dll.), ikan (lele, nila), cumi, hingga tempe
                dan tahu dengan dua variasi utama, yaitu bakar dan goreng.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Selain menu prasmanan, ada juga beberapa pilihan yang bisa
                langsung dipesan kepada pelayan, misalnya pencok, receuh, tumis,
                ikan asin, menu cobek, dan aneka minuman. Hal ini membuat
                Angkringan Prasmanan lebih fleksibel karena pengunjung bisa
                memilih makan cepat dengan ambil sendiri, atau memesan hidangan
                tertentu sesuai selera.
              </p>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Pencapaian Kami
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    4.8
                  </div>
                  <div className="text-gray-600">Rating Pelanggan</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    12.5k+
                  </div>
                  <div className="text-gray-600">Pelanggan Puas</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    50+
                  </div>
                  <div className="text-gray-600">Menu Variasi</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">5+</div>
                  <div className="text-gray-600">Tahun Berpengalaman</div>
                </div>
              </div>
            </div>

            {/* Image Slider */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Galeri Warung
              </h3>
              <div className="relative overflow-hidden rounded-xl">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  id="gallery-slider"
                >
                  {warungImages.map((image) => (
                    <div key={image.id} className="w-full flex-shrink-0">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-64 object-cover rounded-xl"
                      />
                    </div>
                  ))}
                </div>

                {/* Navigation Arrows */}
                <button
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-300"
                  id="prev-btn"
                >
                  <svg
                    className="w-6 h-6 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-300"
                  id="next-btn"
                >
                  <svg
                    className="w-6 h-6 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center space-x-2 mt-6">
                {warungImages.map((image, index) => (
                  <button
                    key={image.id}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === 0
                        ? "bg-red-600"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    data-slide={index}
                  ></button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="text-red-600 mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Location Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Lokasi & Gambar Warung
              </h3>

              {/* Images and Maps Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Warung Image */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Gambar Warung
                  </h4>
                  <img
                    src={warungImages[0].src}
                    alt={warungImages[0].alt}
                    className="w-full h-64 object-cover rounded-xl shadow-md"
                  />
                </div>

                {/* Google Maps */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Peta Lokasi
                  </h4>
                  <div className="w-full h-64 rounded-xl overflow-hidden shadow-md">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.302753569293727!2d107.29263550790809!3d-6.302753569293727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTgnMDkuOSJTIDEwN8KwMTcnMzMuNSJF!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Lokasi Kedai Angkringan Prasmanan"
                    ></iframe>
                  </div>
                </div>
              </div>

              {/* Location Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Alamat</h4>
                    <p className="text-gray-600 text-sm">
                      Kertabumi, Karawang, Jawa Barat
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Koordinat GPS
                    </h4>
                    <p className="text-gray-600 text-sm font-mono">
                      -6.302753569293727, 107.29263550790809
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Jam Operasional
                    </h4>
                    <p className="text-gray-600 text-sm">
                      18:00 - 02:00 WIB (Setiap Hari)
                    </p>
                  </div>
                </div>

                {/* Google Maps Link */}
                <div className="pt-4">
                  <a
                    href="https://maps.app.goo.gl/dsMGHiGEYufU42Km6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium w-full justify-center"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    <span>Buka di Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
