const Content = ({ children }) => {
  return (
    <div className="main-content flex-grow-1 vh-100 overflow-auto bg-light">
      {children}
    </div>
  );
};

export default Content;
