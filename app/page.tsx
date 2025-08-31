import AppHeader from "@/components/app-header"
import SearchBar from "@/components/search-bar"
import ExploreSection from "@/components/explore-section"
import FooterNav from "@/components/footer-nav"

export default function HomePage() {
  return (
    <main className="bg-white text-neutral-900">
      <AppHeader />
      <SearchBar />
      <ExploreSection />

      <footer className="mx-auto max-w-xl px-4 pb-24">
        <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center">
          <p className="text-2xl font-extrabold opacity-80 text-balance">#goGreen</p>
          <div className="mt-2 text-[12px] text-neutral-600">Made for Earth • Crafted with care</div>
        </div>
      </footer>

      <FooterNav />
    </main>
  )
}
