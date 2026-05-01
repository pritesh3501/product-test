const ProductCard = ({ data, setSelectedProduct }) => {
  const { thumbnail, title, description, price } = data;
  return (
    <div
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4"
      onClick={() => {
        setSelectedProduct(data);
      }}
    >
      <img
        src={thumbnail}
        alt={title}
        loading="lazy"
        className="h-48 w-full object-cover rounded-xl mb-4"
      />
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <p className="text-gray-500 text-sm mb-2">{description}</p>
      <div className="flex items-center justify-between mt-3">
        <span className="text-xl font-bold text-green-600">₹{price}</span>
        <button className="bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600 transition">
          Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
