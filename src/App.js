import routes from "./Routes";
import { useRoutes } from "react-router-dom";

function App() {
  let router = useRoutes(routes);

  return (
    <>
      <div className="w-full bg-white dark:bg-gray-900 py-[0.1px] transition-colors duration-300">
        <div className="w-[87.5%] m-auto">{router}</div>
      </div>
    </>
  );
}

export default App;
