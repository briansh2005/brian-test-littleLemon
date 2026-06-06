import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './components/MainLayout';

// Core structural components
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Testimonials from './components/Testimonials';
import About from './components/AboutPage';
import BookingPage from './components/BookingPage';

// Simple mock pages for under development paths
const OrderPage = () => <h1 className="display-title" style={{padding: 40}}>Order Online Coming Soon</h1>;
const LoginPage = () => <h1 className="display-title" style={{padding: 40}}>Login Screen Coming Soon</h1>;

// Assemble the stacked Home Page view
function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <Testimonials />
      <About />
    </>
  );
}

// Map the routes out cleanly into the MainLayout Outlet
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },             // Path: / (Shows everything)
      { path: "about", element: <About /> },              // Path: /about (Shows only About)
      { path: "menu", element: <Highlights /> },          // Path: /menu (Shows only Specials grid)
      { path: "bookingPage", element: <BookingPage /> },  // Path: /bookingPage (Shows Form)
      { path: "order", element: <OrderPage /> },          // Path: /order
      { path: "login", element: <LoginPage /> },          // Path: /login
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}