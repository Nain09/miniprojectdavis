/*
===============================================================================
                    E-COMMERCE SALES ANALYTICS DASHBOARD
===============================================================================

DESKRIPSI DASHBOARD VISUALISASI DATA:
Dashboard ini adalah aplikasi web interaktif yang menampilkan analitik penjualan 
lengkap dari sebuah toko e-commerce online selama tahun 2023. Dashboard dirancang 
untuk memudahkan pengambilan keputusan bisnis dengan visualisasi data yang intuitif 
dan mudah dipahami.

FITUR UTAMA DASHBOARD:
1. KPI Cards (Key Performance Indicators)
   - Total Revenue Tahunan: Menampilkan total penjualan seluruh tahun
   - Rata-rata Penjualan Bulanan: Menunjukkan rata-rata revenue per bulan
   - Puncak Penjualan: Nilai penjualan tertinggi yang dicapai dalam bulan tertentu
   - Total Produk: Jumlah keseluruhan produk dalam sistem

2. Visualisasi Data (Charts):
   - Line Chart: Menampilkan tren penjualan bulanan untuk melihat pola pertumbuhan
   - Bar Chart: Membandingkan penjualan 4 kategori produk di bulan puncak (Desember)
   - Pie Chart: Menunjukkan proporsi/distribusi revenue dari setiap kategori produk
   - Statistics Table: Detail lengkap performa setiap kategori dengan metrik bisnis
   - Top Products Grid: Ringkasan ringkas performa kategori dengan kartu interaktif

3. Insights & Rekomendasi:
   - Insight Utama: Menonjolkan temuan penting dari data penjualan
   - Tren yang Ditemukan: Pola, seasonality, dan pertumbuhan kategori
   - Rekomendasi Bisnis: Saran strategi berdasarkan analisis data

4. Ringkasan Data:
   - Dataset: Penjualan E-Commerce Online Store Tahun 2023
   - Periode: Januari hingga Desember (12 bulan)
   - Kategori: 4 kategori utama (Electronics, Clothing, Books, Home)
   - Total: 1,565 produk dengan total revenue Rp 668 juta

TEKNOLOGI YANG DIGUNAKAN:
- React.js (Frontend Framework)
- Recharts (Library visualisasi data interaktif)
- CSS3 (Styling dengan gradien, animasi, dan responsive design)

MANFAAT PENGGUNAAN:
- Monitoring real-time performa penjualan
- Identifikasi trend penjualan dan peluang pertumbuhan
- Perbandingan performa antar kategori produk
- Dukungan pengambilan keputusan strategis berbasis data
- Interface user-friendly untuk pengguna non-teknis

DATASET DUMMY:
Data yang ditampilkan merupakan data simulasi/dummy untuk keperluan educational
dan demonstrasi. Setiap data telah dirancang untuk mencerminkan pola penjualan
realistis dengan seasonality (puncak penjualan di Q4/akhir tahun) dan pertumbuhan
konsisten di setiap kategori produk.

===============================================================================
*/

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './App.css';

function App() {
  const [salesData, setSalesData] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);
  const [loading, setLoading] = useState(true);

  // ============ DATA INITIALIZATION ============
  // Mengisi data penjualan dummy untuk demo dashboard
  useEffect(() => {
    // Dataset: Penjualan E-Commerce Online Store (Januari - Desember 2023)
    // Semua nilai dalam Rupiah (Rp)
    const monthlySalesData = [
      { month: 'Jan', electronics: 150000000, clothing: 82000000, books: 35000000, home: 58000000, total: 325000000 },
      { month: 'Feb', electronics: 185000000, clothing: 91000000, books: 42000000, home: 63000000, total: 381000000 },
      { month: 'Mar', electronics: 220000000, clothing: 105000000, books: 51000000, home: 72000000, total: 448000000 },
      { month: 'Apr', electronics: 195000000, clothing: 112000000, books: 48000000, home: 69000000, total: 424000000 },
      { month: 'May', electronics: 250000000, clothing: 128000000, books: 65000000, home: 81000000, total: 524000000 },
      { month: 'Jun', electronics: 285000000, clothing: 142000000, books: 72000000, home: 95000000, total: 594000000 },
      { month: 'Jul', electronics: 310000000, clothing: 151000000, books: 80000000, home: 102000000, total: 643000000 },
      { month: 'Aug', electronics: 295000000, clothing: 145000000, books: 76000000, home: 98000000, total: 614000000 },
      { month: 'Sep', electronics: 260000000, clothing: 132000000, books: 68000000, home: 89000000, total: 549000000 },
      { month: 'Oct', electronics: 320000000, clothing: 165000000, books: 92000000, home: 112000000, total: 689000000 },
      { month: 'Nov', electronics: 385000000, clothing: 198000000, books: 115000000, home: 138000000, total: 836000000 },
      { month: 'Dec', electronics: 420000000, clothing: 221000000, books: 132000000, home: 155000000, total: 928000000 },
    ];

    // Data kategori produk dengan statistik performa (dalam Rupiah)
    const categoryStatsData = [
      { name: 'Electronics', products: 245, revenue: 3175000000, customers: 3250, growth: 28.5, rating: 4.6 },
      { name: 'Clothing', products: 380, revenue: 1570000000, customers: 2840, growth: 18.3, rating: 4.2 },
      { name: 'Books', products: 520, revenue: 862000000, customers: 1950, growth: 12.1, rating: 4.7 },
      { name: 'Home', products: 420, revenue: 1076000000, customers: 2120, growth: 15.9, rating: 4.4 },
    ];

    setSalesData(monthlySalesData);
    setCategoryStats(categoryStatsData);
    setLoading(false);
  }, []);

  const CHART_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'];

  if (loading) {
    return (
      <div className="App loading-screen">
        <div className="loader"></div>
        <p>Memuat Dashboard...</p>
      </div>
    );
  }

  // ============ KPI CALCULATIONS ============
  // Menghitung metrik-metrik penting untuk ditampilkan di KPI cards
  const totalRevenue = salesData.reduce((sum, month) => sum + month.total, 0);
  const avgMonthlyRevenue = salesData.length > 0 ? (totalRevenue / salesData.length).toFixed(0) : 0;
  const maxMonthRevenue = salesData.length > 0 ? Math.max(...salesData.map(m => m.total)) : 0;
  const totalProducts = categoryStats.reduce((sum, cat) => sum + cat.products, 0);

  // ============ HELPER FUNCTION - FORMAT CURRENCY ============
  // Fungsi untuk mengubah angka besar menjadi format Rupiah yang mudah dibaca (Milyar, Juta)
  const formatCurrency = (value) => {
    if (value >= 1000000000) {
      return `Rp ${(value / 1000000000).toFixed(1)} M`;
    } else if (value >= 1000000) {
      return `Rp ${(value / 1000000).toFixed(0)} Jt`;
    }
    return `Rp ${value}`;
  };

  return (
    <div className="App">
      {/* ============ HEADER SECTION ============ */}
      {/* Bagian header menampilkan judul dan subtitle dashboard */}
      <div className="header">
        <h1>🛍️ E-Commerce Sales Analytics Dashboard</h1>
        <p className="subtitle">Analitik Penjualan Toko Online - Tahun 2023</p>
      </div>

      {/* ============ KPI CARDS SECTION ============ */}
      {/* Menampilkan 4 Key Performance Indicators utama dalam bentuk kartu interaktif */}
      <div className="kpis-container">
        <div className="kpi-card">
          <div className="kpi-icon">💰</div>
          <div className="kpi-content">
            <h3>Total Revenue</h3>
            <p className="kpi-value">{formatCurrency(totalRevenue)}</p>
            <span className="kpi-label">Penjualan Tahunan 2023</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📊</div>
          <div className="kpi-content">
            <h3>Rata-rata Bulanan</h3>
            <p className="kpi-value">{formatCurrency(avgMonthlyRevenue)}</p>
            <span className="kpi-label">Rata-rata per Bulan</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📈</div>
          <div className="kpi-content">
            <h3>Puncak Penjualan</h3>
            <p className="kpi-value">{formatCurrency(maxMonthRevenue)}</p>
            <span className="kpi-label">Penjualan Tertinggi</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">🏷️</div>
          <div className="kpi-content">
            <h3>Total Produk</h3>
            <p className="kpi-value">{totalProducts.toLocaleString()}</p>
            <span className="kpi-label">Semua Kategori</span>
          </div>
        </div>
      </div>

{/* ============ MAIN CONTENT SECTION ============ */}
      {/* Menampilkan chart dan data dalam bentuk visualisasi yang informatif */}
      <div className="charts-section">
          {/* LINE CHART - TREN PENJUALAN BULANAN */}
          {/* Grafik garis menunjukkan pola pertumbuhan penjualan sepanjang tahun 2023 */}
          <div className="chart-card">
            <h3>📉 Tren Penjualan Bulanan</h3>
            <p className="chart-subtitle">Pergerakan revenue dari Januari hingga Desember 2023</p>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={salesData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" domain={[0, 1000000000]} tickCount={6} tickFormatter={(value) => formatCurrency(value)} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '2px solid #FF6B6B',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#FF6B6B" 
                  strokeWidth={3}
                  dot={{ fill: '#FF6B6B', r: 6 }}
                  activeDot={{ r: 8 }}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* BAR CHART - PERBANDINGAN KATEGORI BULAN PUNCAK */}
          {/* Grafik batang membandingkan penjualan 4 kategori produk di bulan dengan penjualan tertinggi (Desember) */}
          <div className="chart-card">
            <h3>📊 Penjualan per Kategori (Bulan Terakhir)</h3>
            <p className="chart-subtitle">Breakdown penjualan Desember 2023 berdasarkan kategori produk</p>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={salesData.length > 0 ? [salesData[salesData.length - 1]] : []} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" domain={[0, 400000000]} tickCount={5} tickFormatter={(value) => formatCurrency(value)} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '2px solid #4ECDC4',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend />
                <Bar dataKey="electronics" fill="#FF6B6B" radius={[8, 8, 0, 0]} />
                <Bar dataKey="clothing" fill="#4ECDC4" radius={[8, 8, 0, 0]} />
                <Bar dataKey="books" fill="#45B7D1" radius={[8, 8, 0, 0]} />
                <Bar dataKey="home" fill="#FFA07A" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* PIE CHART - DISTRIBUSI REVENUE TAHUNAN */}
          {/* Diagram lingkaran menunjukkan proporsi penjualan setiap kategori dari total revenue */}
          <div className="chart-card">
            <h3>🥧 Distribusi Revenue Tahunan</h3>
            <p className="chart-subtitle">Proporsi penjualan setiap kategori dari total revenue 2023</p>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={categoryStats}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, payload }) => {
                    const percentage = ((payload.revenue / totalRevenue) * 100).toFixed(1);
                    return `${name}: ${percentage}%`;
                  }}
                  outerRadius={110}
                  fill="#8884d8"
                  dataKey="revenue"
                >
                  {categoryStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '2px solid #45B7D1',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* STATISTICS TABLE - DETAIL PERFORMA KATEGORI */}
          {/* Tabel detail menampilkan KPI lengkap untuk setiap kategori produk */}
          <div className="chart-card full-width">
            <h3>📋 Statistik Kategori Produk</h3>
            <p className="chart-subtitle">Detail ringkasan performa setiap kategori produk</p>
            <div className="table-wrapper">
              <table className="stats-table">
                <thead>
                  <tr>
                    <th>📦 Kategori</th>
                    <th>🏷️ Jumlah Produk</th>
                    <th>💰 Revenue</th>
                    <th>👥 Pelanggan</th>
                    <th>📈 Growth</th>
                    <th>⭐ Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryStats.map((category, index) => (
                    <tr key={index} className="table-row">
                      <td>
                        <span 
                          className="category-badge" 
                          style={{ borderLeft: `4px solid ${CHART_COLORS[index]}` }}
                        >
                          {category.name}
                        </span>
                      </td>
                      <td className="text-center">{category.products}</td>
                      <td className="text-right">{formatCurrency(category.revenue)}</td>
                      <td className="text-center">{category.customers.toLocaleString()}</td>
                      <td>
                        <span className="growth-badge positive">
                          ↑ {category.growth}%
                        </span>
                      </td>
                      <td className="text-center">
                        <span className="rating-badge">⭐ {category.rating}/5</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* TOP PRODUCTS GRID - RINGKASAN KATEGORI */}
          {/* Kartu-kartu ringkas menampilkan highlight data penjualan setiap kategori */}
          <div className="chart-card full-width">
            <h3>🏆 Ringkasan Penjualan per Kategori</h3>
            <p className="chart-subtitle">Highlight data penjualan produk unggulan setiap kategori</p>
            <div className="top-products-grid">
              {categoryStats.map((category, index) => (
                <div key={index} className="top-product-card" style={{ borderTop: `3px solid ${CHART_COLORS[index]}` }}>
                  <h4>{category.name}</h4>
                  <div className="product-stat">
                    <span className="label">Revenue:</span>
                    <span className="value">{formatCurrency(category.revenue)}</span>
                  </div>
                  <div className="product-stat">
                    <span className="label">Produk:</span>
                    <span className="value">{category.products}</span>
                  </div>
                  <div className="product-stat">
                    <span className="label">Pelanggan:</span>
                    <span className="value">{category.customers}</span>
                  </div>
                  <div className="product-stat">
                    <span className="label">Rating:</span>
                    <span className="value">⭐ {category.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      {/* ============ INSIGHTS & ANALYSIS SECTION ============ */}
      {/* Bagian analisis menampilkan insight, tren, dan rekomendasi bisnis */}
      <div className="insights-section">
        <h2>💡 Analisis & Insight Bisnis</h2>
        
        <div className="insight-cards">
          {/* MAIN INSIGHTS - Temuan utama dari data */}
          <div className="insight-card insight-primary">
            <h3>📊 Insight Utama</h3>
            <ul>
              <li><strong>Electronics Dominan:</strong> Kontribusi 47% (Rp 3,175 M) dari total penjualan</li>
              <li><strong>Growth 186%:</strong> Januari ke Desember menunjukkan pertumbuhan signifikan</li>
              <li><strong>Q4 Peak:</strong> Desember mencapai rekor tertinggi penjualan</li>
            </ul>
          </div>

          {/* TRENDS - Pola dan tren yang ditemukan */}
          <div className="insight-card insight-secondary">
            <h3>📈 Tren Utama</h3>
            <ul>
              <li><strong>Growth Rate:</strong> Electronics 28.5%, Clothing 18.3%, Home 15.9%, Books 12.1%</li>
              <li><strong>Seasonal Pattern:</strong> Peningkatan signifikan di Q4 (akhir tahun)</li>
              <li><strong>Customer Rating:</strong> Books 4.7/5, Electronics 4.6/5, Home 4.4/5, Clothing 4.2/5</li>
            </ul>
          </div>

          {/* RECOMMENDATIONS - Saran strategi berdasarkan data */}
          <div className="insight-card insight-success">
            <h3>✅ Rekomendasi</h3>
            <ul>
              <li><strong>Stock Q4:</strong> Naikkan inventory Electronics & Clothing 40-50% mulai September</li>
              <li><strong>Marketing:</strong> Campaign besar-besaran 2 bulan sebelum Q4</li>
              <li><strong>Bundling:</strong> Buat paket Electronics + Home + Clothing</li>
              <li><strong>Books Focus:</strong> Diversifikasi kategori dengan rating tertinggi</li>
            </ul>
          </div>
        </div>

        {/* DATA SUMMARY - Ringkasan lengkap data yang digunakan */}
        <div className="data-summary">
          <h3>📌 Ringkasan Data & Konteks Analisis</h3>
          <p>
            <strong>Dataset Dianalisis:</strong> Penjualan E-Commerce Online Store Tahun 2023<br/>
            <strong>Periode Data:</strong> Januari sampai Desember (12 bulan penuh)<br/>
            <strong>Kategori Produk:</strong> 4 kategori utama → Electronics, Clothing, Books, Home<br/>
            <strong>Total Produk Aktif:</strong> {totalProducts.toLocaleString()} produk<br/>
            <strong>Total Revenue Tahunan:</strong> {formatCurrency(totalRevenue)}<br/>
            <strong>Rata-rata Monthly Revenue:</strong> {formatCurrency(avgMonthlyRevenue)}<br/>
            <strong>Tipe Data:</strong> Dummy/Simulasi untuk keperluan educational dan demonstrasi<br/>
            <strong>Catatan:</strong> Semua nilai dalam Rupiah Indonesia (Rp). Data telah dirancang untuk mencerminkan pola bisnis e-commerce yang realistis.
          </p>
        </div>
      </div>

      {/* ============ FOOTER ============ */}
      {/* Footer menampilkan copyright dan informasi dashboard */}
      <footer className="footer">
        <p>© 2024 E-Commerce Analytics Dashboard | Data Dummy untuk Educational Purpose</p>
      </footer>
    </div>
  );
}

export default App;
