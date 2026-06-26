import './notfound.style.css';

function Index() {
  return (
    <div id="errorMessage">
      <div>
        <h2>404</h2>
        <h1 className="notFoundTitle">Oops! That page can&apos;t be found.</h1>
        <p className="notFoundDesc">
          It looks like nothing was found at this location. Maybe try one of the
          links in the menu.
        </p>
      </div>
    </div>
  );
}

export default Index;
