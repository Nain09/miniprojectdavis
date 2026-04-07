import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dummy data instead of API
    const dummyProducts = [
      { id: 1, title: 'Laptop', price: 999, category: 'electronics', rating: { rate: 4.5 } },
      { id: 2, title: 'T-Shirt', price: 19, category: 'clothing', rating: { rate: 3.8 } },
      { id: 3, title: 'Book', price: 15, category: 'books', rating: { rate: 4.2 } },
      { id: 4, title: 'Chair', price: 150, category: 'home', rating: { rate: 4.0 } },
      { id: 5, title: 'Phone', price: 699, category: 'electronics', rating: { rate: 4.7 } },
      { id: 6, title: 'Jeans', price: 49, category: 'clothing', rating: { rate: 4.1 } },
      { id: 7, title: 'Novel', price: 12, category: 'books', rating: { rate: 3.9 } },
      { id: 8, title: 'Table', price: 200, category: 'home', rating: { rate: 4.3 } },
      { id: 9, title: 'Headphones', price: 199, category: 'electronics', rating: { rate: 4.4 } },
      { id: 10, title: 'Shoes', price: 89, category: 'clothing', rating: { rate: 4.0 } },
      { id: 11, title: 'Cookbook', price: 25, category: 'books', rating: { rate: 4.5 } },
      { id: 12, title: 'Lamp', price: 75, category: 'home', rating: { rate: 3.7 } },
      { id: 13, title: 'Tablet', price: 399, category: 'electronics', rating: { rate: 4.6 } },
      { id: 14, title: 'Jacket', price: 120, category: 'clothing', rating: { rate: 4.2 } },
      { id: 15, title: 'Biography', price: 18, category: 'books', rating: { rate: 4.1 } },
      { id: 16, title: 'Sofa', price: 800, category: 'home', rating: { rate: 4.8 } },
      { id: 17, title: 'Smartwatch', price: 299, category: 'electronics', rating: { rate: 4.3 } },
      { id: 18, title: 'Dress', price: 65, category: 'clothing', rating: { rate: 3.9 } },
      { id: 19, title: 'Magazine', price: 5, category: 'books', rating: { rate: 3.5 } },
      { id: 20, title: 'Bed', price: 500, category: 'home', rating: { rate: 4.4 } },
      { id: 21, title: 'Mouse', price: 25, category: 'electronics', rating: { rate: 4.0 } },
      { id: 22, title: 'Hat', price: 15, category: 'clothing', rating: { rate: 3.8 } },
      { id: 23, title: 'Comic', price: 10, category: 'books', rating: { rate: 4.2 } },
      { id: 24, title: 'Cabinet', price: 300, category: 'home', rating: { rate: 4.1 } },
      { id: 25, title: 'Keyboard', price: 79, category: 'electronics', rating: { rate: 4.5 } },
      { id: 26, title: 'Pants', price: 55, category: 'clothing', rating: { rate: 4.0 } },
      { id: 27, title: 'Textbook', price: 50, category: 'books', rating: { rate: 4.3 } },
      { id: 28, title: 'Mirror', price: 100, category: 'home', rating: { rate: 3.9 } },
      { id: 29, title: 'Speaker', price: 149, category: 'electronics', rating: { rate: 4.4 } },
      { id: 30, title: 'Sweater', price: 40, category: 'clothing', rating: { rate: 4.1 } },
      { id: 31, title: 'Poetry', price: 14, category: 'books', rating: { rate: 3.7 } },
      { id: 32, title: 'Rug', price: 120, category: 'home', rating: { rate: 4.2 } },
      { id: 33, title: 'Monitor', price: 249, category: 'electronics', rating: { rate: 4.6 } },
      { id: 34, title: 'Skirt', price: 35, category: 'clothing', rating: { rate: 3.9 } },
      { id: 35, title: 'Dictionary', price: 30, category: 'books', rating: { rate: 4.0 } },
      { id: 36, title: 'Curtains', price: 60, category: 'home', rating: { rate: 4.3 } },
      { id: 37, title: 'Router', price: 89, category: 'electronics', rating: { rate: 4.1 } },
      { id: 38, title: 'Belt', price: 20, category: 'clothing', rating: { rate: 3.8 } },
      { id: 39, title: 'Journal', price: 8, category: 'books', rating: { rate: 4.4 } },
      { id: 40, title: 'Shelf', price: 180, category: 'home', rating: { rate: 4.5 } },
      { id: 41, title: 'Webcam', price: 59, category: 'electronics', rating: { rate: 4.2 } },
      { id: 42, title: 'Gloves', price: 12, category: 'clothing', rating: { rate: 3.6 } },
      { id: 43, title: 'Atlas', price: 45, category: 'books', rating: { rate: 4.3 } },
      { id: 44, title: 'Clock', price: 35, category: 'home', rating: { rate: 4.0 } },
      { id: 45, title: 'Printer', price: 199, category: 'electronics', rating: { rate: 4.4 } },
      { id: 46, title: 'Socks', price: 8, category: 'clothing', rating: { rate: 3.5 } },
      { id: 47, title: 'Encyclopedia', price: 100, category: 'books', rating: { rate: 4.6 } },
      { id: 48, title: 'Vase', price: 25, category: 'home', rating: { rate: 4.1 } },
      { id: 49, title: 'Charger', price: 19, category: 'electronics', rating: { rate: 4.0 } },
      { id: 50, title: 'Scarf', price: 22, category: 'clothing', rating: { rate: 3.9 } },
    ];
    setProducts(dummyProducts);
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="App">Loading...</div>;
  }

  // Calculate KPIs
  const totalProducts = products.length;
  const averagePrice = (products.reduce((sum, p) => sum + p.price, 0) / totalProducts).toFixed(2);
  const averageRating = (products.reduce((sum, p) => sum + p.rating.rate, 0) / totalProducts).toFixed(2);

  // Prepare data for charts
  const categoryData = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(categoryData).map(key => ({ name: key, value: categoryData[key] }));

  const barData = Object.keys(categoryData).map(key => ({ category: key, count: categoryData[key] }));

  const lineData = products.slice(0, 20).map((product, index) => ({ id: index + 1, price: product.price }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="App">
      <h1>Dashboard Produk Dummy</h1>
      
      {/* KPIs */}
      <div className="kpis">
        <div className="kpi">
          <h3>Total Produk</h3>
          <p>{totalProducts}</p>
        </div>
        <div className="kpi">
          <h3>Rata-rata Harga</h3>
          <p>${averagePrice}</p>
        </div>
        <div className="kpi">
          <h3>Rata-rata Rating</h3>
          <p>{averageRating}/5</p>
        </div>
      </div>

      {/* Visualizations */}
      <div className="charts">
        <div className="chart">
          <h3>Tren Harga (20 Produk Pertama)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="id" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="price" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart">
          <h3>Perbandingan Produk per Kategori</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart">
          <h3>Distribusi Kategori</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <h3>Tabel Data Produk</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Judul</th>
              <th>Harga</th>
              <th>Kategori</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>${product.price}</td>
                <td>{product.category}</td>
                <td>{product.rating.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Insights */}
      <div className="insights">
        <h2>Analisis Data</h2>
        <h3>Insight Utama dari Data:</h3>
        <p>Data menunjukkan bahwa kategori elektronik memiliki produk terbanyak dengan harga rata-rata tertinggi, menunjukkan fokus pada produk teknologi. Kategori buku memiliki rating tertinggi secara keseluruhan.</p>
        
        <h3>Tren yang Ditemukan:</h3>
        <p>Harga produk bervariasi secara signifikan, dengan elektronik mendominasi produk mahal. Tren harga menunjukkan fluktuasi yang tinggi di antara produk awal.</p>
        
        <h3>Rekomendasi Berdasarkan Data:</h3>
        <p>Tingkatkan stok produk elektronik karena popularitasnya. Pertimbangkan untuk menambahkan lebih banyak produk buku dengan rating tinggi untuk meningkatkan kepuasan pelanggan. Lakukan survei untuk memahami preferensi harga.</p>
      </div>
    </div>
  );
}

export default App;
