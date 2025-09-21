import Sidebar from "./Sidebar";

export default function MainLayout({ children, onLogout }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar onLogout={onLogout} />
      <div style={{ flex: 1, padding: 20 }}>
        {children}
      </div>
    </div>
  );
}
