import Product from "../models/ProductModel.js";
import cloudinary from "../config/cloudinary.js";

// Upload image buffer to Cloudinary
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "brewbeans/products",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(fileBuffer);
  });
};

// Delete image from Cloudinary
const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Cloudinary delete error:", error.message);
  }
};

// GET: Fetch products
export const getProducts = async (req, res) => {
  try {
    const { category, admin } = req.query;

    const filter = {};

    if (admin !== "true") {
      filter.isActive = true;
    }

    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST: Add product
export const createProduct = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select a product image.",
      });
    }

    const uploadedImage = await uploadToCloudinary(req.file.buffer);

    const product = await Product.create({
      ...req.body,
      price: Number(req.body.price),
      oldPrice:
        req.body.oldPrice === "" || req.body.oldPrice == null
          ? null
          : Number(req.body.oldPrice),
      stock: Number(req.body.stock),
      image: uploadedImage.secure_url,
      imagePublicId: uploadedImage.public_id,
    });

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// PUT: Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const updateData = {
      ...req.body,
      price: Number(req.body.price),
      oldPrice:
        req.body.oldPrice === "" || req.body.oldPrice == null
          ? null
          : Number(req.body.oldPrice),
      stock: Number(req.body.stock),
    };

    // Upload a new image only if admin selected one
    if (req.file) {
      const uploadedImage = await uploadToCloudinary(req.file.buffer);

      updateData.image = uploadedImage.secure_url;
      updateData.imagePublicId = uploadedImage.public_id;

      // Remove previous Cloudinary image after new upload succeeds
      await deleteFromCloudinary(product.imagePublicId);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// DELETE: Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // Delete associated image from Cloudinary
    await deleteFromCloudinary(product.imagePublicId);

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
