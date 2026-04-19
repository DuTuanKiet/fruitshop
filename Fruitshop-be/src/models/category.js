const mongoose = require('mongoose')

// const categorySchema = new mongoose.Schema(
// {
//   name: {
//     type: String,
//     required: [true, 'Tên danh mục là bắt buộc'],
//     trim: true,
//     unique: true
//   },

//   type: {
//     type: String,
//     enum: ['product', 'price'],
//     required: [true, 'Loại danh mục là bắt buộc']
//   },

//   minPrice: {
//     type: Number,
//     default: null
//   },

//   maxPrice: {
//     type: Number,
//     default: null
//   }

// },
// { timestamps: true }
// )

/* VALIDATION */
// categorySchema.pre('save', function(){

//   if(this.type === 'price'){

//     if(this.minPrice == null || this.maxPrice == null){
//       return next(new Error('Danh mục giá phải có minPrice và maxPrice'))
//     }

//     if(this.minPrice < 0 || this.maxPrice < 0){
//       return next(new Error('Giá không được âm'))
//     }

//     if(this.minPrice > this.maxPrice){
//       return next(new Error('minPrice phải nhỏ hơn maxPrice'))
//     }

//   }else{

//     this.minPrice = null
//     this.maxPrice = null

//   }

//   next()

// })
// mongosee 7+ dùng hàm async/promise dùng next() thì lỗi next is not a function

const categorySchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: [true, 'Tên danh mục là bắt buộc'],
    trim: true,
    unique: true
  },

  type: {
    type: String,
    enum: ['product', 'price'],
    required: [true, 'Loại danh mục là bắt buộc']
  },

  minPrice: {
    type: Number,
    default: null
  },

  maxPrice: {
    type: Number,
    default: null
  }

},
{ timestamps: true }
)

/* ✅ VALIDATION CHUẨN MONGOOSE 7+ */
categorySchema.pre('save', async function () {

  if (this.type === 'price') {

    if (this.minPrice == null || this.maxPrice == null) {
      throw new Error('Danh mục giá phải có minPrice và maxPrice')
    }

    if (this.minPrice < 0 || this.maxPrice < 0) {
      throw new Error('Giá không được âm')
    }

    if (this.minPrice > this.maxPrice) {
      throw new Error('minPrice phải nhỏ hơn maxPrice')
    }

  } else {

    // reset nếu không phải price
    this.minPrice = null
    this.maxPrice = null

  }

})

module.exports = mongoose.model('Category', categorySchema)