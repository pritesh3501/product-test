import { useEffect, useState } from "react";
import { fetchProductCategory, fetchProductList } from "./store/product.slice";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "./component/ProductCard";
import Pagination from "./component/Pagination";
import ProductDetailModal from "./component/ProductDetailModal";
import Topbar from "./component/Topbar";

const App = () => {
  const dispatch = useDispatch();
  const { productData, productCategory } = useSelector(
    (state) => state.product,
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState(1000);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [data, setData] = useState({
    skip: 0,
    limit: 24,
    q: "",
    category: "",
  });

  const getProductList = (pageData) => {
    dispatch(fetchProductList(pageData));
  };

  useEffect(() => {
    getProductList(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  useEffect(() => {
    dispatch(fetchProductCategory());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData((prev) => {
        return { ...prev, q: search, skip: 0 };
      });
    }, 700);
    return () => clearTimeout(timer);
  }, [search]);

  const { products, total } = productData || {};
  const { skip, limit } = data;
  const totalPages = Math.ceil(total / limit);
  const displayProductLits = products?.filter((o) => o.price <= price);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Topbar
        search={search}
        setSearch={setSearch}
        price={price}
        setPrice={setPrice}
        categories={productCategory}
        selectedCategory={selectedCategory}
        setSelectedCategory={(val) => {
          setData((prev) => {
            return { ...prev, skip: 0, category: val };
          });
          setSelectedCategory(val);
        }}
      />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayProductLits?.map((product, index) => (
          <ProductCard
            key={index}
            data={product}
            setSelectedProduct={setSelectedProduct}
          />
        ))}
      </div>
      {!selectedProduct && displayProductLits?.length > 0 && (
        <Pagination
          currentPage={skip / limit + 1}
          totalPages={totalPages || 0}
          onPageChange={(page) => {
            setData((prev) => {
              return { ...prev, skip: (page - 1) * limit };
            });
          }}
        />
      )}
    </div>
  );
};

export default App;
