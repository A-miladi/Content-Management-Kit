import { ProductType } from "..";
import BestSeller from "../BestSeller";
import Cheap from "../Cheap";
import Expensive from "../Expensive";
import MostVisited from "../MostVisited";
import Newest from "../Newest";

function Content({ content }: { content: ProductType }) {
  const ProductItems = {
    MOST_VISITED: <MostVisited />,
    NEWEST: <Newest />,
    BESTSELLER: <BestSeller />,
    EXPENSIVE: <Expensive />,
    CHEAP: <Cheap />,
  };

  const CurrentContent = ProductItems[content];
  return <div className="w-full flex ">{CurrentContent}</div>;
}

export default Content;
