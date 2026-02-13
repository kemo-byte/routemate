// import { useSearchParams,useLocation } from "react-router-dom";
import { useLocation } from "react-router-dom";

export const ProductList = () => {
  // const [searchParams] = useSearchParams();
  const location = useLocation();
  console.log(location);
  
  // console.log(searchParams.get('keyword'),searchParams.get('instock'),searchParams.get('rating'),);
  
  return (
    <main>
      <div className="component">ProductList</div>
    </main>
  )
}
