import { startsAt, endsAt } from './../../utils/date';
import { model, models, Schema } from "mongoose";
import { ISale, SaleSchema } from "./sale.model";

import { HydratedDocument } from "mongoose";
import { generateSKU } from "../../utils/generateSKU";

export type CarpetDocument = HydratedDocument<ICarpet>;

export interface ICarpet {
  __v?: number;
  title: string;
  category: string;
  price: number;
  rating?: number;
  reviewCount?: number;
  images: string[];
  description: string;
  features?: string[];
  specs?: Record<string, string>;
  slug: string;
  stock: number;
  sale?: ISale;
  sku?: string;
  onSale?: boolean;
  isLatest?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProductSchema = new Schema<ICarpet>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["prayer-mat"],
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    images: [
      {
        type: String,
        required: true,
      },
    ],

    description: {
      type: String,
      required: true,
    },
    sku: {
      type: String,
      unique: true,
      index: true,
    },

    specs: {
      type: Map,
      of: String,
    },

    stock: {
      type: Number,
      min: 0,
      required: true,
    },

    sale: {
      type: SaleSchema,
    },
  },
  {
    timestamps: true,
  }
);

ProductSchema.pre("save", async function () {
  if (!this.sku) {
    this.sku = generateSKU({
      category: this.category, 
      material: this.specs?.material
    })
  }
});

ProductSchema.virtual("onSale").get(function (this: CarpetDocument) {
  const s = this.sale;
  if (!s?.discountPercent || !s?.startsAt || !s?.endsAt) return false;
  const now = Date.now();

  return now>=s.startsAt.getTime() && now<= s.endsAt.getTime();
});

ProductSchema.virtual("finalPrice").get(function (this: CarpetDocument) {
  // ts-ignore
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSale = (this as any ).onSale as boolean;
  if (!onSale || !this.sale) return this.price;
  
  return Math.round(this.price *(1 - this.sale.discountPercent/ 100) );
});

ProductSchema.set("toJSON", { virtuals: true });
ProductSchema.set("toObject", { virtuals: true });

const Product = models.Product || model<ICarpet>("Product", ProductSchema);
export default Product;
