import Sidebar from "./Sidebar";

export default function MainLayout({ children, onLogout }) {
  return (
    <>
      <Sidebar onLogout={onLogout} />
      <div className="main-content" style={{ background: "#f4f6fa" }}>
        {children}
      </div>
    </>
  );
}
