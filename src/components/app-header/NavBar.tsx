
export default function NavBar() {
  return (
    <nav className="bg-secondary flex justify-between items-center">
        <h1 className="font-bold text-2xl py-6 "> Scenario Planner</h1>
        {/* user avatar */}
        <div className="w-12 h-12 bg-bg-avatar rounded-full text-primary font-semibold text-xl p-2 flex items-center">YK</div>
      </nav>
  )
}
