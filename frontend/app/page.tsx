"use client";

import { useEffect, useState } from "react";

function timeAgo(dateString: string) {
  if (!dateString) return "Baru saja";
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "Baru saja";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit lalu`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam lalu`;
  return `${Math.floor(diffInSeconds / 86400)} hari lalu`;
}

export default function LiveBlogFeed() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState("");

  const fetchBlogs = () => {
    fetch("http://127.0.0.1:8000/blogs")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(data.data || []);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchBlogs();

    const updateTime = () => {
      const now = new Date();
      setCurrentTime(`${now.getHours()}.${now.getMinutes()}.${now.getSeconds()}`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const totalBlogs = blogs.length;
  const uniqueAuthors = new Set(blogs.map((b) => b.author_nim)).size;
  const latestBlog = blogs.length > 0 ? blogs[blogs.length - 1] : null;

  return (
    <main style={styles.page}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        [data-pulse] { animation: pulse 2s infinite; }
      `}</style>
      <div style={styles.container}>
        <div style={styles.headerCard}>
          <div style={styles.headerTitleWrap}>
            <span style={styles.headerIcon}></span>
            <h1 style={styles.headerTitle}>Tugas Infra Evan</h1>
            <p style={styles.headerSubtitle}>
              Modul Praktikum Mahasiswa
            </p>
          </div>
          <div style={styles.liveIndicator}>
            <div style={styles.liveDot}></div>
            LIVE
          </div>
        </div>

        <div style={styles.mainContent}>
          <div style={styles.statsRow}>
            <div style={styles.statCard}>
              <div>
                <p style={styles.statLabel}>Total Blogs</p>
                <h2 style={styles.statValue}>{totalBlogs}</h2>
              </div>
              <div style={{ ...styles.statIconBox }}></div>
            </div>

            <div style={styles.statCard}>
              <div>
                <p style={styles.statLabel}>Active Authors</p>
                <h2 style={{ ...styles.statValue, color: "#10b981" }}>
                  {uniqueAuthors}
                </h2>
              </div>
              <div style={{ ...styles.statIconBox }}></div>
            </div>

            <div style={styles.statCard}>
              <div>
                <p style={styles.statLabel}>Last Update</p>
                <h2 style={styles.statValue}>{currentTime}</h2>
              </div>
              <div style={{ ...styles.statIconBox }}></div>
            </div>
          </div>

          {latestBlog && (
            <div style={styles.notificationBar}>
              <div style={styles.notificationLeft}>
                <span></span>
                <span>
                  NIM <strong>{latestBlog.author_nim}</strong> memperbarui blog: "{latestBlog.judul}"
                </span>
              </div>
              <span style={styles.notificationTime}>{currentTime}</span>
            </div>
          )}

          <div style={styles.grid}>
          {blogs.map((blog, index) => (
            <div key={blog.id || index} style={styles.blogCard}>
              <div style={styles.cardHeader}>{blog.judul}</div>
              <div style={styles.cardBody}>
                <p style={styles.cardContent}>{blog.isi}</p>

                <div style={styles.cardFooter}>
                  <div style={styles.authorInfo}>
                    <div style={styles.avatar}>
                      {blog.author_nama
                        ? blog.author_nama.charAt(0).toUpperCase()
                        : "U"}
                    </div>
                    <div>
                      <p style={styles.authorName}>
                        {blog.author_nama || "Unknown"}
                      </p>
                      <p style={styles.authorNim}>
                        NIM: {blog.author_nim || "-"}
                      </p>
                    </div>
                  </div>

                  <div style={styles.classTag}>
                    {blog.author_kelas || "N/A"}
                  </div>
                </div>

                <div style={styles.timestamp}>
                  {timeAgo(blog.updated_at || blog.created_at)}
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f3ff 0%, #fef3f0 50%, #f0f9ff 100%)",
    padding: "0",
    fontFamily: "system-ui, -apple-system, sans-serif",
    display: "flex",
  },
  container: {
    display: "flex",
    width: "100%",
    height: "100vh",
  },
  headerCard: {
    background: "rgba(255, 255, 255, 0.7)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    padding: "40px 32px",
    borderRadius: "0",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "300px",
    minWidth: "300px",
    boxShadow: "8px 0 32px 0 rgba(26, 26, 46, 0.12)",
    border: "1px solid rgba(212, 175, 55, 0.2)",
    borderRight: "1px solid rgba(212, 175, 55, 0.2)",
    gap: "20px",
  },
  headerTitleWrap: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "flex-start",
    gap: "12px",
    marginBottom: "20px",
    width: "100%",
  },
  headerIcon: {
    fontSize: "48px",
  },
  headerTitle: {
    fontSize: "24px",
    fontWeight: "700",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: 0,
    lineHeight: "1.3",
  },
  headerSubtitle: {
    fontSize: "12px",
    color: "#1a1a2e",
    margin: "0",
    opacity: 0.7,
  },
  liveIndicator: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#fff",
    fontWeight: "700",
    fontSize: "12px",
    letterSpacing: "0.8px",
    background: "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
    paddingLeft: "12px",
    paddingRight: "14px",
    paddingTop: "8px",
    paddingBottom: "8px",
    borderRadius: "50px",
    textTransform: "uppercase",
    boxShadow: "0 4px 15px rgba(0, 212, 255, 0.3)",
    width: "100%",
    justifyContent: "center",
    marginTop: "auto",
  },
  liveDot: {
    width: "8px",
    height: "8px",
    backgroundColor: "#ffffff",
    borderRadius: "50%",
    animation: "pulse 2s infinite",
  },
  mainContent: {
    flex: 1,
    overflow: "auto",
    padding: "40px 32px",
  },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "28px",
  },
  statCard: {
    background: "rgba(255, 255, 255, 0.65)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    padding: "20px 24px",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    alignItems: "flex-start",
    boxShadow: "0 8px 32px 0 rgba(26, 26, 46, 0.1)",
    border: "1px solid rgba(212, 175, 55, 0.2)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },
  statLabel: {
    fontSize: "13px",
    color: "#1a1a2e",
    margin: "0 0 10px 0",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  statValue: {
    fontSize: "32px",
    fontWeight: "700",
    background: "linear-gradient(135deg, #d4af37 0%, #f5d76e 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: 0,
  },
  statIconBox: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "rgba(212, 175, 55, 0.15)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(212, 175, 55, 0.3)",
    alignSelf: "flex-end",
  },
  notificationBar: {
    background: "rgba(0, 212, 255, 0.15)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderLeft: "5px solid #00d4ff",
    padding: "16px 20px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    marginBottom: "24px",
    color: "#0099cc",
    fontSize: "13px",
    fontWeight: "500",
    border: "1px solid rgba(0, 212, 255, 0.3)",
    boxShadow: "0 8px 32px 0 rgba(0, 212, 255, 0.1)",
    gap: "8px",
  },
  notificationLeft: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  notificationTime: {
    color: "#00d4ff",
    fontSize: "12px",
    fontWeight: "600",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "24px",
  },
  blogCard: {
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: "0 8px 32px 0 rgba(26, 26, 46, 0.12)",
    display: "flex",
    flexDirection: "column" as const,
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "1px solid rgba(212, 175, 55, 0.2)",
  },
  cardHeader: {
    background: "linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 100%)",
    color: "#ffffff",
    padding: "20px 28px",
    fontSize: "18px",
    fontWeight: "700",
    minHeight: "65px",
    display: "flex",
    alignItems: "center",
  },
  cardBody: {
    padding: "28px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "24px",
    flex: 1,
    background: "rgba(255, 255, 255, 0.3)",
  },
  cardContent: {
    fontSize: "14px",
    color: "#1a1a2e",
    margin: 0,
    minHeight: "50px",
    lineHeight: "1.6",
  },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid rgba(212, 175, 55, 0.15)",
    paddingTop: "20px",
  },
  authorInfo: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    color: "#d4af37",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "700",
    fontSize: "16px",
    boxShadow: "0 4px 15px rgba(26, 26, 46, 0.3)",
  },
  authorName: {
    margin: 0,
    fontSize: "13px",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  authorNim: {
    margin: 0,
    fontSize: "12px",
    color: "#1a1a2e",
  },
  classTag: {
    background: "rgba(0, 212, 255, 0.15)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    color: "#0099cc",
    padding: "6px 14px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    border: "1px solid rgba(0, 212, 255, 0.3)",
  },
  timestamp: {
    fontSize: "11px",
    color: "#1a1a2e",
    fontWeight: "500",
  },
};