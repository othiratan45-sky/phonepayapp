// minimal mock for react-router-dom used in tests
const React = require('react');

function BrowserRouter({ children }) {
  return React.createElement(React.Fragment, null, children);
}

function Routes({ children }) {
  return React.createElement(React.Fragment, null, children);
}

function Route({ element }) {
  return element || null;
}

function Navigate() {
  return null;
}

function useNavigate() {
  return function () {};
}

module.exports = {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
};
