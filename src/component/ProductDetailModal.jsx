const ProductDetailModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">{product.title}</h2>
          <button
            onClick={onClose}
            className="text-xl font-bold hover:text-red-500"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-72 object-cover rounded-xl mb-3"
              />

              <div className="flex gap-2">
                {product.images?.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className="w-16 h-16 object-cover rounded-lg border"
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="text-gray-600 mb-3">{product.description}</p>
              <div className="text-2xl font-bold text-green-600 mb-2">
                ₹{product.price}
              </div>
              <div className="text-sm text-gray-500 mb-2">
                Discount: {product.discountPercentage}%
              </div>
              <div className="text-sm mb-2">⭐ Rating: {product.rating}</div>
              <div className="text-sm mb-2">Stock: {product.stock}</div>
              <div className="text-sm mb-2">Brand: {product.brand}</div>
              <div className="text-sm mb-2">Category: {product.category}</div>
              <div className="text-sm mb-2">SKU: {product.sku}</div>
              <div className="text-sm mb-2">Weight: {product.weight}g</div>
              <div className="text-sm mb-2">
                Dimensions: {product.dimensions?.width} ×{" "}
                {product.dimensions?.height} × {product.dimensions?.depth}
              </div>
              <div className="text-sm mb-2">
                Warranty: {product.warrantyInformation}
              </div>
              <div className="text-sm mb-2">
                Shipping: {product.shippingInformation}
              </div>
              <div className="text-sm mb-2">
                Status:{" "}
                <span className="text-green-600 font-semibold">
                  {product.availabilityStatus}
                </span>
              </div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {product.tags?.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-gray-200 text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Reviews</h3>
            <div className="space-y-3">
              {product.reviews?.map((r, i) => (
                <div key={i} className="border p-3 rounded-lg bg-gray-50">
                  <div className="flex justify-between">
                    <span className="font-medium">{r.reviewerName}</span>
                    <span>⭐ {r.rating}</span>
                  </div>
                  <p className="text-sm text-gray-600">{r.comment}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(r.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-4 border-t flex justify-end gap-3">
          <button
            className="px-4 py-2 bg-gray-200 rounded-lg"
            onClick={onClose}
          >
            Close
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
